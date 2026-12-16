# Privacy

Kissa is a desktop application that runs on your own PC. It has no accounts, no analytics, no advertising and no telemetry. Nothing about you or your listening is sent to the developer.

## What stays on your PC

- Your settings, your record shelf (listening history), lyric timing adjustments, a cache of lyrics already found, and your Focus Room sessions (intentions, steps, notes and times) are stored locally in your Windows user profile.
- Chosen lyric matches and imported LRC text are remembered locally for that recording. Imported files are not uploaded. Use **Lyrics options > Use automatic lyrics** to remove a saved choice for the current recording.
- Star atlas (Reserve) keeps, for each song heard through with synced lyrics, its title, artist, album, the times you heard it and the shape of its constellation. The lyric text itself is not stored. With Reserve, the playing song's synced lyrics are looked up the same way the Lyrics page does (see below); without it, the atlas only uses lyrics Kissa already found. **Star atlas > Clear the atlas** removes it all.
- Kissa reads what is currently playing from the Windows System Media Transport Controls (title, artist, album, artwork, playback position). That information is used to draw the turntable and is not uploaded anywhere.

## What Kissa requests from other services

To show lyrics and cover artwork, Kissa looks them up from public services. These requests contain the **title, artist and album of the track that is playing**, and nothing that identifies you beyond what any web request reveals (your IP address).

| Service | Why | What is sent |
| :--- | :--- | :--- |
| [LRCLIB](https://lrclib.net) | Synced lyrics and alternate matches | Track title and artist, with album and duration where known; a search you enter and the ID of a match you choose |
| iTunes Search API (Apple) | Cover artwork and track matching | A search term built from title and artist |
| Deezer API | Cover artwork, as a fallback | A search term built from title and artist |
| GitHub | Older GitHub downloads only: checking for and downloading updates. Microsoft Store installs update through the Store | A request for the latest Kissa release |

Each of those services handles requests under its own privacy policy.

## Sharing on Discord (off unless you turn it on)

Kissa can show the track you are playing on your Discord profile. It is off by default, and Kissa asks before turning it on. When it is on, Kissa talks only to the Discord app running on your own PC, which publishes the activity to your profile: the track title, artist, album, a public cover image Kissa matched to the album, the time played, and a link to Kissa's Store page. Your friends and people in servers you share can see it, under Discord's own privacy policy. Apple Music is shared when this is on; Spotify is shared only if you also turn on **Also share Spotify**. While a focus session runs, the profile instead shows the room, the session's timer and how many of your steps are done, never what you are working on or the steps themselves; turn off **Show focus sessions** to keep sessions off Discord. Turning sharing off clears the activity at once.

## Kissa for YouTube Music (browser add-on, optional)

Windows does not say which website a browser tab is playing, so Kissa can only follow YouTube Music through its own small browser add-on for Chrome and Microsoft Edge, "Kissa for YouTube Music".

- It runs only on `https://music.youtube.com`. It reads the title, artist, album and cover address the player itself publishes, and whether the song is playing, its position and its length. It skips ads. It reads nothing else on the page and nothing on any other site.
- It sends that only to the Kissa app on the same PC (`http://127.0.0.1`, ports 47321–47323), and only after you pair it with a six-digit code Kissa shows. It never contacts the developer or any other server, and has no analytics.
- It uses the six-digit pairing code only to request a pairing token from Kissa on your PC. It stores that token, the local connection port, and the latest connection result and its timestamp in your browser. These stay on your PC and are not analytics. "Unpair" in the add-on, or **Forget add-on** in Kissa, removes the pairing.
- It does not access your Google or YouTube account, cookies, browsing history or audio.
- Kissa shows the YouTube Music track on Discord only if you turned on Discord sharing and **Also share YouTube Music**. Otherwise the information stays in Kissa on your PC.

## Supporting Kissa

The website's support page lists a UPI ID and QR code and a Buy Me a Coffee link. Payments go directly through your UPI app or Buy Me a Coffee under their own privacy policies; Kissa and its website never see your payment details.

## Kissa Reserve (optional purchase)

Kissa Reserve is an optional one-time add-on sold through the Microsoft Store. Microsoft handles the purchase, your payment details and your license under its own privacy policy, and gives the developer its usual sales reports. Kissa asks the Store only for the price and whether you own Reserve, and never sees your payment details.

- **Your photo:** if you choose a photo as a room, Kissa keeps a resized copy in its data folder on your PC. It is never uploaded, and you can remove it in Reserve.
- **Your name:** a name you enter for your records stays on your PC.
- **The trial:** whether you have used the trial, and when it ends, is stored on your PC.

### Reserve paid by UPI (India)

In India you can also pay for Reserve by UPI on the website's Reserve page, directly to the developer. Microsoft is not part of that payment.

- **What the order form collects:** the email address your key goes to, your name, your city (and state, if you give it), the payment's 12-digit UTR, and a screenshot of the payment from your UPI app as proof of payment. They are kept in private storage that only the website and the developer can read, and are used only to check your payment and send your key.
- **How long it is kept:** when your key is sent, the order is closed and the developer keeps a record of the sale in the same private storage: your email, name, city, UTR, amount, date and the payment screenshot, for refunds, support and his accounts. If a payment is marked as not received, its screenshot is deleted at once. An order nobody handles deletes itself after 60 days. The UTR is kept so it cannot be used twice.
- **Your key** contains the email address it was made for. Kissa checks it on your PC, offline, and sends it nowhere.
- **Emails:** the order confirmation and your key are emailed to you through Resend, an email delivery service, under its own privacy policy.
- Your payment itself is handled by your UPI app and bank under their own privacy policies.

## Scrobbling and Kissa On Air (off unless you turn them on)

- **Last.fm and ListenBrainz:** if you connect your own account, Kissa sends each track you play (title, artist, album and the time you played it) to that service so it appears in your listening history there. Last.fm signs you in on its own website; ListenBrainz uses a user token you paste in. Disconnecting stops it. Each service handles your data under its own privacy policy.
- **Kissa On Air:** a page for OBS that shows your record. It runs only on your own PC (`http://127.0.0.1`, ports 47340-47342), answers only requests from this PC, and is off until you switch it on.
- **Phone remote:** works only on your own Wi-Fi, after you scan a QR code and enter a six-digit code. Nothing goes through the internet.

## Links you open yourself

The share feature can open a track in Spotify, Apple Music, TIDAL or YouTube. Those links open in your browser only when you choose them.

Focus session cards are rendered on your PC and saved or copied only when you choose. They include the room, focus minutes, step counts and the record on the turntable at the finish. They leave out your intention, step text, notes and reflection. Kissa does not post these cards anywhere.

## The website

The Kissa website sets no cookies for visitors. Its private admin page, used only by the developer, sets one sign-in cookie. It counts page visits with Vercel Web Analytics, which is cookieless and records pages viewed, referrer, browser, operating system, device type and country, without identifying individual visitors. It loads its typefaces from Google Fonts (the app itself carries its own fonts and contacts no font server).

## Changes and contact

If Kissa's behaviour changes, this file changes with it; the history is public in this repository. Questions: open an issue at <https://github.com/NamanOG/Kissa/issues>.

