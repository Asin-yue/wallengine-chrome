# WallEngine — Live Wallpapers (Chrome MV3) v1.4.1

**Русский** | [English](#wallengine--live-wallpapers-chrome-mv3-v141-en)

Живые обои в стиле **Wallpaper Engine** (`Web`, `Video`, базовый `2D Scene`) на странице новой вкладки Google Chrome и в поисковиках — полностью офлайн, без сторонних программ и без доступа к истории браузера.

---

## Скриншоты / Screenshots

![WallEngine New Tab](./screenshots/01-newtab-hero-en.png)
![Aurora Colors & Mini-Player](./screenshots/02-aurora-colors-and-player-hover.png)
![Menu Themes & Color Customizer](./screenshots/03-menu-themes-customizer-en.png)
![Light Theme & Wallpaper Library](./screenshots/04-menu-light-library-en.png)
![Russian UI & Frosted Glass Drawer](./screenshots/05-interface-ru-glass.png)

---

## Возможности

- **Web-обои (`HTML / CSS / JS / WebGL`):**
  - Изолированная песочница (`sandbox.html`) с поддержкой Wallpaper Engine Web API:
    - динамические настройки из `project.json` (`bool`, `slider`, `color`, `combo`, `text`, `file`);
    - встроенный тестовый трек + живой **мини-плеер** для вкладок (YouTube, YouTube Music, Spotify Web, Яндекс Музыка, SoundCloud, VK, Twitch) по опциональному разрешению;
    - аудиовизуализатор `wallpaperRegisterAudioListener` на 128 полос (`Выкл` / `Тест-волна` / `Микрофон / Stereo Mix`).
- **Video-обои (`.mp4`, `.webm`, `.mkv`, `.mov`, `.m4v`, `.ogv`):**
  - Масштабирование `cover` / `contain`, громкость, скорость и автопауза при скрытии вкладки.
- **Базовый 2D `Scene` (`.pkg` / `.tex`):**
  - Встроенный JS-распаковщик `.pkg` и декодер `.tex` для 2D-слоёв, параллакса и частиц (DirectX/HLSL-шейдеры и `SceneScript` в браузере не поддерживаются; такие обои отмечаются бейджем `SCENE ⚠`).
- **Импорт любых файлов и архивов:**
  - Drag & Drop или выбор файла/папки: `.zip`, `.rar`, `.7z`, `.tar`, `.tar.gz`/`.tgz`, `.bz2`, `.xz`, видеофайлы, `.pkg`, отдельные `.html` и папки (включая `...\steamapps\workshop\content\431960`). Всё хранится локально в `IndexedDB`.
- **Виджеты на новой вкладке:**
  - Стеклянная перетаскиваемая строка поиска (работает через ваш поисковик Chrome по умолчанию).
  - Панель **закреплённых сайтов** строго без истории браузера (ручное добавление, закрепление из открытых вкладок, опциональное отображение `pinned tabs`).
  - Перетаскиваемый **мини-плеер** с обложкой, перемоткой по шкале и кнопками `⏮ / ⏯ / ⏭`.
- **Выдвижное меню и темы оформления:**
  - 10 сворачиваемых секций, 5 тем (*Стекло*, *Минимализм*, *Неон*, *Светлая*, *Карточки*), настройка цветов, прозрачности, blur и скругления, плюс авто-подстройка акцента под обои.
- **Обои в поисковиках:**
  - Адаптивный фон на Google, Яндекс, Bing и DuckDuckGo с читаемой подложкой.

## Установка в Google Chrome (без Chrome Web Store)

> В десктопном Google Chrome сторонние расширения ставятся через режим разработчика в виде распакованной папки:

1. Скачайте готовый архив `wallengine-chrome-1.4.1.zip` со страницы [**Releases**](../../releases) (или скачайте репозиторий: `Code → Download ZIP`).
2. **Распакуйте** архив в постоянную папку на диске (например, `C:\Extensions\WallEngine-Chrome`) — **не удаляйте** эту папку после установки.
3. Откройте в Chrome страницу `chrome://extensions/`.
4. В правом верхнем углу включите **«Режим разработчика»** (`Developer mode`).
5. Нажмите **«Загрузить распакованное расширение»** (`Load unpacked`) и выберите папку с файлом `manifest.json`.
6. Откройте новую вкладку (`Ctrl+T`) и нажмите кнопку **«Обои»** (`Alt+W`) в правом нижнем углу.

## Приватность и сторонние библиотеки

- Подробности обработки данных описаны в [PRIVACY.md](./PRIVACY.md): расширение не собирает историю, поисковые запросы и телеметрию, ничего не отправляет на внешние серверы.
- В `vendor/` используются неизменённые клиентские библиотеки:
  - **JSZip v3.10.1** (MIT / GPLv3) — быстрая распаковка `.zip`.
  - **libarchive.js v2.0.2** (MIT / BSD libarchive WebAssembly) — локальная распаковка `.rar`, `.7z`, `.tar`, `.gz`, `.bz2`, `.xz` внутри Web Worker.

---

## Донат

https://yoomoney.ru/fundraise/1M3CM8D5KT5.261211

# WallEngine — Live Wallpapers (Chrome MV3) v1.4.1 (EN)

[Русский](#wallengine--live-wallpapers-chrome-mv3-v141) | **English**

Bring **Wallpaper Engine** style live wallpapers (`Web`, `Video`, basic `2D Scene`) to your Google Chrome New Tab page and search engines — 100% offline, with no external binaries and zero browsing history access.

## Features

- **Web Wallpapers (`HTML / CSS / JS / WebGL`):**
  - Isolated sandbox runner (`sandbox.html`) with Wallpaper Engine Web API compatibility:
    - dynamic settings parsed from `project.json` (`bool`, `slider`, `color`, `combo`, `text`, `file`);
    - built-in demo test track + optional **browser-tab mini-player** (YouTube, YouTube Music, Spotify Web, Yandex Music, SoundCloud, VK, Twitch);
    - 128-band `wallpaperRegisterAudioListener` visualizer (`Off` / `Synthetic Wave` / `Microphone / Stereo Mix`).
- **Video Wallpapers (`.mp4`, `.webm`, `.mkv`, `.mov`, `.m4v`, `.ogv`):**
  - `cover` / `contain` scaling, volume, playback rate, and automatic pause on hidden tabs.
- **Basic 2D `Scene` (`.pkg` / `.tex`):**
  - Built-in JS `.pkg` unpacker and `.tex` decoder for 2D layers, parallax, and particles (proprietary DirectX/HLSL shaders and `SceneScript` are not emulated in browsers; marked with `SCENE ⚠`).
- **All-Format File & Archive Import:**
  - Drag & drop or pick archives, files, or folders: `.zip`, `.rar`, `.7z`, `.tar`, `.tar.gz`/`.tgz`, `.bz2`, `.xz`, standalone videos, `.pkg`, `.html`, and Steam Workshop directories (`...\steamapps\workshop\content\431960`). All assets stay strictly local in `IndexedDB`.
- **New Tab Widgets:**
  - Draggable frosted search bar powered by your default Chrome search engine (`chrome.search`).
  - Zero-history **Pinned Sites** panel (manual URL/title, 1-click pin from open tabs, optional Chrome `pinned tabs` mirror).
  - Draggable **Mini-Player** with album art, timeline scrub bar, and `⏮ / ⏯ / ⏭` controls.
- **Collapsible Drawer & Themes:**
  - 10 animated accordion sections, 5 built-in themes (*Glass*, *Minimal*, *Neon*, *Light*, *Floating Cards*), live color pickers, opacity, blur, corner radius, and wallpaper-adaptive accent colors.
- **Search Engine Backdrop:**
  - Translucent live wallpaper layer behind Google, Yandex, Bing, and DuckDuckGo search pages.

## Installation in Google Chrome (Developer Mode)

1. Download **`wallengine-chrome-1.4.1.zip`** from [**Releases**](../../releases) (or use `Code → Download ZIP`).
2. **Extract** the archive to a permanent folder on your drive (for example, `C:\Extensions\WallEngine-Chrome`) — **do not delete** this folder afterwards.
3. Open `chrome://extensions/` in Chrome.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
6. Open a New Tab (`Ctrl+T`) and click **Wallpapers** (`Alt+W`) in the bottom-right corner.

## Privacy & Third-Party Libraries

- See [PRIVACY.md](./PRIVACY.md): no browsing history, search queries, telemetry, or external uploads.
- Bundled unmodified client-side libraries under `vendor/`:
  - **JSZip v3.10.1** (MIT / GPLv3) for `.zip` extraction.
  - **libarchive.js v2.0.2** (MIT / BSD libarchive WebAssembly) for `.rar`, `.7z`, `.tar`, `.gz`, `.bz2`, `.xz` extraction inside a local Web Worker.

## Donate

https://yoomoney.ru/fundraise/1M3CM8D5KT5.261211

## License

[MIT](./LICENSE)
