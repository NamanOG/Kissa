// The connector's background worker. It talks only to the Kissa app on this PC
// (http://127.0.0.1, see manifest) and only after being paired with a code Kissa shows.
// No accounts, no cookies, no history, no audio, no cloud.

const PORTS = [47321, 47322, 47323]
// Named in every request body (not a header, so no CORS preflight), so Kissa can say when
// an add-on loaded by hand is behind. Store installs update themselves.
const VERSION = chrome.runtime.getManifest().version
/** How long the popup trusts the last report as "now playing". */
const NOW_FRESH_MS = 15000
/** Per tab: the latest state from a music.youtube.com tab. */
const tabs = new Map()

async function settings() {
  return chrome.storage.local.get({ token: '', port: 0 })
}

async function findKissa(preferred) {
  const order = preferred ? [preferred, ...PORTS.filter((p) => p !== preferred)] : PORTS
  // With the pairing's token, so Kissa knows this add-on is still installed.
  const { token } = await settings()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  for (const port of order) {
    try {
      // A POST, so Chrome includes this extension's Origin and Kissa can verify it.
      const res = await fetch(`http://127.0.0.1:${port}/v1/hello`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ addon: VERSION }),
        signal: AbortSignal.timeout(800)
      })
      if (res.ok && (await res.json()).app === 'kissa') return port
    } catch {
      // Not this port.
    }
  }
  return 0
}

async function send(body) {
  const { token, port } = await settings()
  if (!token) return { ok: false, reason: 'not-paired' }
  const tryPort = async (p) =>
    fetch(`http://127.0.0.1:${p}/v1/state`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...body, addon: VERSION }),
      signal: AbortSignal.timeout(1500)
    })
  try {
    let res = port ? await tryPort(port).catch(() => null) : null
    if (!res) {
      const found = await findKissa(port)
      if (!found) return { ok: false, reason: 'no-kissa' }
      await chrome.storage.local.set({ port: found })
      res = await tryPort(found)
    }
    if (res.status === 401) {
      // Kissa no longer knows this browser (Forget in Kissa, or 60 silent days).
      await chrome.storage.local.set({ token: '' })
      return { ok: false, reason: 'forgotten' }
    }
    // Kissa 5.3+ answers with controls to carry out and whether it wants a report every second.
    if (res.status === 200) {
      const answer = await res.json().catch(() => null)
      return {
        ok: true,
        live: Boolean(answer && answer.live === true),
        commands: answer && Array.isArray(answer.commands) ? answer.commands.slice(0, 8) : []
      }
    }
    return { ok: res.ok || res.status === 422 }
  } catch {
    return { ok: false, reason: 'no-kissa' }
  }
}

/** One report for Kissa: a playing tab wins, otherwise the most recent one. */
function current() {
  let best = null
  for (const [tabId, entry] of tabs) {
    if (!best) best = { tabId, ...entry }
    else if (entry.state.playing && !best.state.playing) best = { tabId, ...entry }
    else if (entry.state.playing === best.state.playing && entry.at > best.at) best = { tabId, ...entry }
  }
  return best
}

async function publish() {
  const chosen = current()
  const result = await send(chosen ? chosen.state : { v: 1, gone: true })
  await chrome.storage.local.set({ lastResult: result.ok ? 'ok' : result.reason, lastAt: Date.now() })
  // Session storage survives the worker sleeping, so the popup can show the song at once.
  const s = chosen && result.ok ? chosen.state : null
  await chrome.storage.session
    .set({
      now: s && !s.ad
        ? { title: s.title, artist: s.artist, album: s.album, art: s.artworkUrl || '', playing: Boolean(s.playing), at: Date.now() }
        : null
    })
    .catch(() => {})
  // Controls go to the tab Kissa is following, and nowhere else.
  if (chosen && result.commands && result.commands.length) {
    chrome.tabs.sendMessage(chosen.tabId, { kind: 'commands', commands: result.commands }).catch(() => {})
  }
  return { live: Boolean(result.live) }
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (message && message.kind === 'pair') {
    void pair(String(message.code || '')).then(reply)
    return true
  }
  if (message && message.kind === 'status') {
    void settings().then(async ({ token, port }) => {
      const { lastResult, lastAt } = await chrome.storage.local.get({ lastResult: '', lastAt: 0 })
      // Asked live, so the popup never repeats an old answer (a report from before pairing used
      // to leave "Not paired yet." under a paired add-on).
      const reachable = token ? (await findKissa(port)) !== 0 : false
      const { now } = await chrome.storage.session.get({ now: null }).catch(() => ({ now: null }))
      const fresh = token && lastResult === 'ok' && now && Date.now() - now.at < NOW_FRESH_MS ? now : null
      reply({ paired: Boolean(token), reachable, lastResult, lastAt, now: fresh, version: VERSION })
    })
    return true
  }
  if (message && message.kind === 'forget') {
    void Promise.all([
      chrome.storage.local.set({ token: '', lastResult: '', lastAt: 0 }),
      chrome.storage.session.set({ now: null }).catch(() => {})
    ]).then(() => reply({ paired: false }))
    return true
  }
  // Only the content script on music.youtube.com sends these.
  const tabId = sender.tab && sender.tab.id
  if (tabId === undefined || !sender.url || !sender.url.startsWith('https://music.youtube.com/')) return
  if (message && message.kind === 'state' && message.state) tabs.set(tabId, { state: message.state, at: Date.now() })
  else if (message && message.kind === 'gone') tabs.delete(tabId)
  else return
  void publish().then(reply, () => reply({ live: false }))
  return true
})

// Once a browser session: a quiet hello, so a paired add-on that is still installed never looks
// gone in Kissa on days without YouTube Music.
chrome.runtime.onStartup.addListener(() => {
  void settings().then(({ token, port }) => (token ? findKissa(port) : 0))
})

chrome.tabs.onRemoved.addListener((tabId) => {
  if (tabs.delete(tabId)) void publish()
})

async function pair(code) {
  if (!/^\d{6}$/.test(code)) return { ok: false, reason: 'Enter the six digits Kissa shows.' }
  const { port } = await settings()
  const found = await findKissa(port)
  if (!found) return { ok: false, reason: 'Kissa is not open. Open Kissa, then Settings \u203a General \u203a YouTube Music \u203a Show pairing code.' }
  try {
    const res = await fetch(`http://127.0.0.1:${found}/v1/pair`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
      signal: AbortSignal.timeout(2000)
    })
    if (!res.ok)
      return {
        ok: false,
        reason: res.status === 409 ? 'The code ran out. In Kissa, press "Show pairing code" again.' : 'That code did not match. Check the six digits in Kissa.'
      }
    const { token } = await res.json()
    await chrome.storage.local.set({ token, port: found, lastResult: '', lastAt: 0 })
    // A music.youtube.com tab already open reaches Kissa at once, not at its next report.
    if (tabs.size) void publish()
    return { ok: true }
  } catch {
    return { ok: false, reason: 'Kissa did not answer. Try again in a moment.' }
  }
}
