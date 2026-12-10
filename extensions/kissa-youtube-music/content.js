// Runs only on https://music.youtube.com (see manifest). Reads the player's own media
// metadata and the <video> element's playback state, nothing else on the page, and hands
// them to the extension's background worker. Ads are flagged so Kissa never shares them.
// It also carries out the few controls Kissa sends back (play, pause, next, previous, seek)
// by pressing YouTube Music's own player buttons.
;(() => {
  const POLL_MS = 1000
  // Kissa 5.3 and later ask for a report every second while they follow the tab, so the
  // turntable's arm and the controls keep up. Older Kissa versions get one every five.
  const QUIET_HEARTBEAT_MS = 5000
  const LIVE_HEARTBEAT_MS = 1000
  let live = false
  let lastKey = ''
  let lastSentAt = 0
  let lastPosition = 0
  let lastPositionAt = 0

  function isAd() {
    const player = document.getElementById('movie_player')
    return Boolean(
      (player && player.classList.contains('ad-showing')) ||
        document.querySelector('.ytp-ad-player-overlay, .ytp-ad-text, ytmusic-player-bar[is-ad]')
    )
  }

  function biggestArtwork(metadata) {
    const art = Array.from((metadata && metadata.artwork) || [])
    // Sizes can be missing ("" or "any"); those go last, so a small thumbnail never wins by accident.
    art.sort((a, b) => (parseInt(b.sizes, 10) || 0) - (parseInt(a.sizes, 10) || 0))
    return art.length ? art[0].src : undefined
  }

  function read() {
    const video = document.querySelector('video')
    const metadata = navigator.mediaSession && navigator.mediaSession.metadata
    if (!video || !metadata || !metadata.title) return null
    const duration = Number.isFinite(video.duration) ? video.duration : 0
    return {
      v: 1,
      ad: isAd(),
      title: metadata.title,
      artist: metadata.artist || '',
      album: metadata.album || '',
      artworkUrl: biggestArtwork(metadata),
      playing: !video.paused && !video.ended,
      position: video.currentTime || 0,
      duration
    }
  }

  function press(selector) {
    const button = document.querySelector(selector)
    if (!button) return false
    button.click()
    return true
  }

  /** One control from Kissa. Unknown or malformed controls are ignored. */
  function run(command) {
    if (!command || typeof command.kind !== 'string' || isAd()) return
    const video = document.querySelector('video')
    const toggle = () => press('ytmusic-player-bar #play-pause-button') || (video && (video.paused ? video.play() : video.pause()))
    switch (command.kind) {
      case 'playPause':
        toggle()
        break
      case 'play':
        if (video && video.paused) toggle()
        break
      case 'pause':
        if (video && !video.paused) toggle()
        break
      case 'next':
        press('ytmusic-player-bar .next-button')
        break
      case 'prev':
        press('ytmusic-player-bar .previous-button')
        break
      case 'seek':
        if (video && typeof command.position === 'number' && Number.isFinite(command.position) && command.position >= 0) {
          const end = Number.isFinite(video.duration) ? video.duration : command.position
          video.currentTime = Math.min(command.position, end)
        }
        break
    }
    // Report the result at once rather than at the next heartbeat.
    setTimeout(() => tick(true), 200)
  }

  let timer = 0
  /** After the add-on is updated or reloaded, this page's old copy is cut off: stop quietly. */
  function orphaned() {
    let alive = false
    try {
      alive = Boolean(chrome.runtime && chrome.runtime.id)
    } catch {
      alive = false
    }
    if (!alive && timer) {
      clearInterval(timer)
      timer = 0
    }
    return !alive
  }

  function post(message) {
    if (orphaned()) return
    try {
      chrome.runtime
        .sendMessage(message)
        .then((answer) => {
          if (answer && typeof answer.live === 'boolean') live = answer.live
        })
        .catch(() => {})
    } catch {
      // The extension was reloaded or removed; this page's script is orphaned.
    }
  }

  function tick(force) {
    const state = read()
    const now = Date.now()
    if (!state) {
      if (lastKey !== 'none') {
        lastKey = 'none'
        post({ kind: 'gone' })
      }
      return
    }
    const key = [state.ad, state.title, state.artist, state.album, state.playing, Math.round(state.duration)].join('|')
    // A seek: the position moved further than time alone explains.
    const expected = lastPosition + (state.playing ? (now - lastPositionAt) / 1000 : 0)
    const seeked = Math.abs(state.position - expected) > 3
    lastPosition = state.position
    lastPositionAt = now
    const heartbeat = live && state.playing ? LIVE_HEARTBEAT_MS : QUIET_HEARTBEAT_MS
    // A little tolerance, so the one-second poll never skips a live beat.
    if (force === true || key !== lastKey || seeked || now - lastSentAt >= heartbeat - 100) {
      lastKey = key
      lastSentAt = now
      post({ kind: 'state', state })
    }
  }

  chrome.runtime.onMessage.addListener((message, sender) => {
    // Only this extension's own worker can reach here; still, accept nothing but a list of controls.
    if (sender.id !== chrome.runtime.id || !message || message.kind !== 'commands' || !Array.isArray(message.commands)) return
    for (const command of message.commands.slice(0, 8)) run(command)
  })

  timer = setInterval(tick, POLL_MS)
  addEventListener('pagehide', () => post({ kind: 'gone' }))
  tick()
})()
