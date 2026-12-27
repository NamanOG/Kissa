# Privacy

Kissa is a desktop application that runs on your own PC. It has no accounts and no advertising, and what you listen to is never sent to the developer. Microsoft Store installs send anonymous usage counts, such as how often Night is opened, unless you turn them off. You can also choose to send a crash report. Both are described below.

## What stays on your PC

- Your settings, your record shelf (listening history), lyric timing adjustments, a cache of lyrics already found, animated covers already found (up to 300 MB) with a list of albums that have none, and your Focus Room sessions (intentions, steps, notes and times) are stored locally in your Windows user profile.
- Chosen lyric matches and imported LRC text are remembered locally for that recording. Imported files are not uploaded. Use **Lyrics options > Use automatic lyrics** to remove a saved choice for the current recording.
- Star atlas (Reserve) keeps, for each song heard through with synced lyrics, its title, artist, album, the times you heard it and the shape of its constellation. The lyric text itself is not stored. With Reserve, the playing song's synced lyrics are looked up the same way the Lyrics page does (see below); without it, the atlas only uses lyrics Kissa already found. **Star atlas > Clear the atlas** removes it all.
- Kissa reads what is currently playing from the Windows System Media Transport Controls (title, artist, album, artwork, playback position). That information is used to draw the turntable and is not uploaded anywhere.

## What Kissa requests from other services

To show lyrics and cover artwork, Kissa looks them up from public services. These requests contain the **title, artist and album of the track that is playing**, and nothing that identifies you beyond what any web request reveals (your IP address).

| Service | Why | What is sent |
| :--- | :--- | :--- |
| [LRCLIB](https://lrclib.net) | Synced lyrics and alternate matches | Track title and artist, with album and duration where known; a search you enter and the ID of a match you choose |
| iTunes Search API (Apple) | Cover artwork and track matching | A search term built from title and artist |
| Apple Music album pages | Reserve, owned or on trial: whether the album that is playing has an animated cover, so Kissa can offer it. Without Reserve, or with **Animated covers** turned off in Settings, nothing is looked up | A search term built from artist and album or title (through the iTunes Search API above, in the US store and, if the album is not there, in the store of your PC's country), then the album's public page and small copies of its cover, to check it is the right album. No account, sign-in or cookies |
| Apple's video server | Reserve: the animated cover itself. Covers stay still until you press **Animate cover** beside one, and no video is downloaded before that. After that press, covers on the same screen play by themselves until you press **Stop animation** | A request for the album's video file, and for a smaller copy that plays while it downloads and is not saved. The file is kept on your PC, 300 MB in all at most; **Clear** in Settings, under Performance, removes the saved videos; the list of albums already looked up stays on your PC |
| kissa.glyphcode.studio | Reserve, owned or on trial: a small file that says whether animated covers are available at the moment, read when Kissa starts and about every three hours. Not read with **Animated covers** turned off in Settings | A plain request for that file, with nothing about you or your music in it |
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
- **Your name and signature:** a name you enter for your records or your turntable, and a signature you draw or type, are saved only on your PC, and in a backup file if you make one.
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

## Anonymous usage counts (Store installs, on unless you turn it off)

Kissa installed from the Microsoft Store tells Microsoft's Store analytics when certain things happen, so the developer can see what gets used and what does not. The developer sees only totals, such as how many times Night was opened that day.

**What is counted**, most of it at most once a day:

- that Kissa started, and that it was used that day, that week and that month
- which features you open, turn on or stay with for ten minutes, the kind of app the music comes from (such as Spotify or a web browser), and which Reserve rooms you choose
- once a week, which settings you keep on or have turned off (such as Discord sharing, starting with Windows, or Spanish), and which features have ever been used on your PC
- whether music played for 10 minutes, 30 minutes, an hour or three hours that day
- roughly how long Kissa has been on your PC: the first day, the second, the first week, the first month, or longer, and whether a new install is used again the next day, in its second week and in its second month
- whether you own Reserve, are trying it, or neither, and the steps to buying it, such as opening its page, starting the trial or closing the purchase window
- a few problems, such as lyrics not found, no player detected, or that Kissa crashed or froze last time (only that it happened, not the report below), and whether the first guide was finished

**What is never in a count:** songs, artists, albums, searches, file names, your name, your email, a Reserve key, or an ID for you or your PC. Every count is a fixed word from a list built into Kissa. So that each counts only once, Kissa keeps a note on your PC of when it last counted; the note is never sent.

Microsoft's own software carries the counts and adds technical details, such as the Kissa version, country or region and type of device. Microsoft handles them under its own [privacy statement](https://privacy.microsoft.com/privacystatement).

To stop it, turn off **Settings > About > Share anonymous usage counts**. It stops at once, and counts still waiting on your PC, and that note, are thrown away. Copies of Kissa that did not come through the Store send none.

## Crash reports (only if you press Send)

If Kissa crashes or freezes, it keeps a short log of error codes and up to two crash files on your PC, and uploads none of it by itself. The next time you open Kissa it may ask, once for that crash, whether to send a report. The report holds the Kissa, Windows and Electron versions, your processor type, memory size and graphics card, and the error codes. It has no songs, name, files or crash files, and you can read the exact text before you send it. It goes to the developer by email through the Kissa website and Resend, an email delivery service. The website uses your IP address, scrambled and only in memory for an hour, to stop floods of reports.

## Links you open yourself

The share feature can open a track in Spotify, Apple Music, TIDAL or YouTube. Those links open in your browser only when you choose them.

Focus session cards are rendered on your PC and saved or copied only when you choose. They include the room, focus minutes, step counts and the record on the turntable at the finish. They leave out your intention, step text, notes and reflection. Kissa does not post these cards anywhere.

## The website

The Kissa website sets no cookies for visitors. Its private admin page, used only by the developer, sets one sign-in cookie. It counts page visits with Vercel Web Analytics, which is cookieless and records pages viewed, referrer, browser, operating system, device type and country, without identifying individual visitors. Its typefaces come from the website itself, and the app carries its own fonts, so no font server is contacted.

## Changes and contact

If Kissa's behaviour changes, this file changes with it; the history is public in this repository. Questions: open an issue at <https://github.com/NamanOG/Kissa/issues>.

