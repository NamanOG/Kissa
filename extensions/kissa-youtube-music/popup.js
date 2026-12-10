// The add-on's popup: one clear state at a time, asked live from the background worker.
const $ = (id) => document.getElementById(id)
const form = $('pair-form')
const input = $('code')
const message = $('message')

$('version').textContent = 'Version ' + chrome.runtime.getManifest().version

function say(text, error) {
  message.textContent = text || ''
  message.classList.toggle('err', Boolean(error))
}

function show(section) {
  $('pair').hidden = section !== 'pair'
  $('paired').hidden = section !== 'paired'
  $('forget').hidden = section !== 'paired'
}

async function refresh() {
  const status = await chrome.runtime.sendMessage({ kind: 'status' })
  if (!status.paired) {
    show('pair')
    // Kissa forgot this browser (Forget add-on in Kissa, or a long silence): say so once.
    if (status.lastResult === 'forgotten') $('pair-lead').textContent = 'Kissa forgot this browser. Pair it again with a new code.'
    if (!input.value) input.focus()
    return
  }
  show('paired')
  const now = status.now
  const dot = $('paired-dot')
  dot.className = 'dot'
  $('now').hidden = true
  $('open-ytm').hidden = true
  if (!status.reachable) {
    dot.classList.add('warn')
    $('paired-title').textContent = 'Kissa is not open'
    $('paired-lead').textContent = 'Paired with Kissa. Open Kissa on this PC and YouTube Music lands on the turntable.'
  } else if (now) {
    dot.classList.add('on')
    $('paired-title').textContent = now.playing ? 'On the turntable' : 'Paused on the turntable'
    $('paired-lead').textContent = 'Kissa is following YouTube Music.'
    $('now').hidden = false
    $('now-title').textContent = now.title
    $('now-artist').textContent = [now.artist, now.album].filter(Boolean).join(' · ')
    const art = $('now-art')
    if (now.art) art.src = now.art
    else art.removeAttribute('src')
  } else {
    dot.classList.add('on')
    $('paired-title').textContent = 'Paired with Kissa'
    $('paired-lead').textContent = 'Play something on music.youtube.com and it lands on the turntable. Already playing? Refresh that tab once.'
    $('open-ytm').hidden = false
  }
}

/** Draws the typed digits into the six cells, and marks the one the next digit goes in. */
function drawCells() {
  const cells = $('cells')
  const v = input.value
  Array.from(cells.children).forEach((cell, i) => {
    cell.textContent = v[i] || ''
    cell.classList.toggle('filled', i < v.length)
    cell.classList.toggle('next', i === v.length)
  })
  cells.classList.toggle('full', v.length === 6)
}

input.addEventListener('input', () => {
  input.value = input.value.replace(/\D/g, '').slice(0, 6)
  drawCells()
  $('pair-button').disabled = input.value.length !== 6
  say('')
})

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (input.value.length !== 6) return
  $('pair-button').disabled = true
  say('Pairing…')
  const result = await chrome.runtime.sendMessage({ kind: 'pair', code: input.value })
  if (result.ok) {
    say('')
    input.value = ''
    drawCells()
    void refresh()
  } else {
    say(result.reason, true)
    $('pair-button').disabled = false
    input.select()
  }
})

$('forget').addEventListener('click', async () => {
  await chrome.runtime.sendMessage({ kind: 'forget' })
  say('Unpaired. In Kissa, Forget add-on removes it there too.')
  void refresh()
})

$('open-ytm').addEventListener('click', () => {
  void chrome.tabs.create({ url: 'https://music.youtube.com/' })
  window.close()
})

void refresh()
// While the popup stays open, keep the song and state current.
setInterval(() => void refresh(), 3000)
