# Auto Ad Skipper — YouTube & Spotify

A lightweight Chromium browser extension that automatically clicks YouTube's
"Skip Ad" button and mutes ads on the Spotify Web Player, so you don't have
to do it yourself.

Works in any Chromium-based browser: **Chrome, Edge, Brave, Opera, Vivaldi.**

## Features

- 🎬 **YouTube** — instantly clicks the skip button the moment it appears.
  For unskippable ads, mutes the audio and tries to fast-forward through them.
- 🎧 **Spotify Web Player** — mutes audio automatically while an ad is
  detected. (Free-tier Spotify doesn't allow true skipping, so muting is the
  ceiling here — see [Limitations](#limitations).)
- 🔀 Toggle YouTube and Spotify independently from the toolbar popup.
- 🪶 No tracking, no analytics, no network requests. Everything runs locally.

## Installation

This isn't on the Chrome Web Store (see [Why isn't this in the store?](#why-isnt-this-in-the-store)),
so install it manually:

1. Download or clone this repo.
2. Go to `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
3. Turn on **Developer mode** (toggle, usually top-right).
4. Click **Load unpacked** and select this folder.
5. Open YouTube or [open.spotify.com](https://open.spotify.com) — it runs automatically.

Click the extension icon in your toolbar to toggle YouTube/Spotify handling
on or off. Reload an open tab after toggling for it to take effect.

## How it works

- `youtube.js` watches the page for YouTube's skip-ad button and clicks it
  the instant it's clickable. For ads with no skip button, it mutes the
  video and nudges the playhead forward if seeking is allowed.
- `spotify.js` watches the now-playing widget for the "Advertisement" label
  Spotify shows during ad breaks, and mutes the audio element for the
  duration.
- Both use a `MutationObserver` plus a polling fallback, since ad UI can
  appear without triggering a clean DOM event.

## Limitations

- **Native mobile apps are out of scope.** This only works in a browser tab.
  The YouTube and Spotify phone apps don't allow this kind of script
  injection without modifying the app itself (rooting / repackaged APKs),
  which isn't something this project does — that route risks account bans
  and unsafe, untrusted app builds.
- **Spotify ads are muted, not skipped.** Spotify's free tier blocks actual
  skipping during ads; this extension can only silence them.
- **Selectors can break.** YouTube and Spotify change their page structure
  periodically. If skipping/muting stops working, it likely needs a small
  selector update — PRs welcome.
- **Terms of Service.** Both platforms' ToS generally prohibit ad-skipping
  tools, even though this is a common category of extension. Use at your
  own discretion.

## Why isn't this in the store?

Chrome/Edge add-on stores restrict extensions whose primary purpose is
circumventing ads on named services, so a listing like this can get
rejected or removed during review. Manual ("unpacked") installation sidesteps
that review entirely and is fully supported by the browser — it just
requires Developer mode.

## Contributing

Selector updates and bug fixes are welcome. Open a PR or file an issue with:
- the site (YouTube or Spotify)
- what broke (skip button not found / ad not muted, etc.)
- if possible, the current selector that replaced the broken one

## License

MIT — see [LICENSE](LICENSE).
