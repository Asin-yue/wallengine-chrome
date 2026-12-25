# Privacy Policy — WallEngine — Live Wallpapers (Chrome)

**Last updated:** 2026-12-24

WallEngine — Live Wallpapers does **not** collect, transmit, sell, or share any personal data, browsing history, search queries, telemetry, or analytics.

## Strict Zero-History & Local Processing
- **No browsing history (`history` / `topSites`):** The extension never reads your browsing history or top sites. Pinned shortcuts on the New Tab page contain **only** entries you manually create or explicitly pick from currently open tabs.
- **Wallpaper library & customization settings:** All imported wallpaper files (`.zip`, `.rar`, `.7z`, `.tar`, folders, video, Web projects, `.pkg`/`.tex` scenes), thumbnails, New Tab widget positions/transparency, pinned shortcuts, and menu appearance presets/colors are stored strictly locally in your browser via `IndexedDB` and `chrome.storage.local`. Nothing is ever uploaded to any external server.
- **Default search bar (`search` permission):** Queries entered in the New Tab search widget are passed directly to Chrome's configured default search engine via the native `chrome.search` API and are never logged or intercepted.
- **Open & pinned tabs (`tabs` permission):** Used locally only to list open tabs inside the "+ Pin site" modal, display/switch to Chrome pinned tabs when that optional toggle is enabled, switch to a playing media tab on cover click, and show fallback info for audible tabs. Tab metadata never leaves your device.
- **Browser-tab Mini-Player (optional host permissions):** Only if you explicitly grant optional host permissions for music/media sites (YouTube, YouTube Music, Spotify Web, Yandex Music, SoundCloud, VK, Twitch), content scripts read current track metadata (title, artist, album, cover art, playback position) and forward play/pause/skip/seek actions you initiate. Track artwork is fetched and converted to a local Data URL strictly inside your browser for display when permitted.
- **Audio visualizer (optional):** If you choose the Microphone / Stereo Mix audio visualizer mode, audio samples from your chosen recording device are analyzed locally via the Web Audio API (`AnalyserNode`) and are never recorded or transmitted.
- **Search engine overlay & promo/ad blocking (host permissions & `declarativeNetRequest`):** On supported search engines (Yandex, Google, Bing, DuckDuckGo), the extension renders your locally selected wallpaper behind search results, hides promotional/ad blocks via local DOM/CSS rules, and blocks known ad-network domains locally using Chrome's static `declarativeNetRequest` ruleset (`rules-adblock.json`). No search queries or browsing data ever leave your device.

## Contact
If you have questions about this Privacy Policy, please reach out via the support email or support link on the Chrome Web Store listing page.
