# Kissa for YouTube Music in Google Chrome

Kissa plays YouTube Music on its turntable: the real song, album, cover and time, and
Kissa's play, pause, next and seek steer your YouTube Music tab. Windows cannot tell
YouTube Music apart from other browser tabs, so this needs one small, free add-on.

On **Microsoft Edge**, get it from Edge Add-ons once Kissa shows that button (that version
updates itself). Until then the steps below work in Edge too: open `edge://extensions`, turn on
**Developer mode** (in the left column), then **Load unpacked**.

Chrome's own store is not used yet, so in Chrome you add the add-on by hand. It takes
about two minutes, and you only do it once.

## 1. Download the add-on

1. Download [kissa-youtube-music-1.1.3.zip](https://github.com/NamanOG/Kissa/raw/main/extensions/kissa-youtube-music/download/kissa-youtube-music-1.1.3.zip). It is a small file, under 50 KB.
2. Open your Downloads folder, right-click the zip and choose **Extract All**.
3. In the window that opens, click **Extract**. A new folder called `kissa-youtube-music-1.1.3` appears.
4. Move that folder somewhere it can stay, for example `Documents\Kissa add-on`.
   **Do not delete it later:** Chrome runs the add-on from this folder.

## 2. Add it to Chrome

1. In Chrome, type `chrome://extensions` in the address bar and press Enter.
2. Turn on **Developer mode** (top right corner).
3. Press **Load unpacked** (top left).
4. Choose the folder from step 1 (the one that contains `manifest.json`) and press
   **Select Folder**.
5. "Kissa for YouTube Music" appears in the list. You can turn **Developer mode** off again.
6. Pin it: click the puzzle piece in Chrome's toolbar and pin "Kissa for YouTube Music".

Chrome may show a note about developer-mode extensions when it starts. That is normal for
add-ons added by hand; close it.

## 3. Pair it with Kissa

1. In Kissa, open **Settings**, then **General**, then **YouTube Music**, and press
   **Show pairing code**. Six digits appear for two minutes.
2. Click the Kissa icon in Chrome's toolbar, type the six digits and press **Pair**.
3. Kissa shows **Connected** once a song plays. You only pair once per browser.

## 4. Play

Play something on [music.youtube.com](https://music.youtube.com). The record lands on
Kissa's platter, with its cover, lyrics and time. Pause, skip and seek from Kissa, its
keyboard keys or your phone remote, and the YouTube Music tab follows.

## What it can see

- It runs only on `music.youtube.com`, and reads only what the player shows: the song,
  artist, album, cover, play or pause, and the time. Ads are never sent.
- It talks only to Kissa on your own PC (`127.0.0.1`), and only after pairing.
- No account, cookies, history, audio or cloud. Ordinary YouTube and other sites are
  never read.

## Updating

An add-on added by hand does not update itself (one from Edge Add-ons does). Kissa tells you
when a newer one is ready: Settings, General, YouTube Music shows "Add-on 1.x.x is ready".

1. Download the new zip from the [download folder](https://github.com/NamanOG/Kissa/tree/main/extensions/kissa-youtube-music/download).
   Right-click it, choose **Extract All**, pick the same folder you used before, and click **Extract**.
   When Windows asks, choose **Replace the files in the destination**.
2. Open `chrome://extensions` (or `edge://extensions`) and press the round **Reload** arrow
   on "Kissa for YouTube Music".
3. Refresh any open YouTube Music tab, so it picks up the new version.

Your pairing stays, so there is no new code to type.

## Removing it

Open `chrome://extensions` and press **Remove** on "Kissa for YouTube Music", then delete
its folder. In Kissa, **Forget add-on** removes the pairing.

## If something does not work

| You see | Try |
| :--- | :--- |
| "Manifest file is missing or unreadable" | You chose the outer folder. Choose the one that contains `manifest.json`. |
| "Kissa is not reachable" in the add-on | Open Kissa, go to Settings, General, YouTube Music and press Show pairing code. |
| "That code did not match" | Check the six digits; after five wrong tries, show a new code. |
| Paired, but nothing on the platter | Make sure the song plays in a `music.youtube.com` tab, not `youtube.com`. |
| The add-on disappeared | Its folder was moved or deleted. Put it back, or load it again from step 2. |
