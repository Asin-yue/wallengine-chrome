(() => {
  const I18N = {
    ru: {
      navFeatures: 'Возможности',
      navGallery: 'Скриншоты',
      navInstall: 'Установка',
      navFeedback: 'Баги и идеи',
      ctaFirefoxShort: 'Firefox Add-ons',
      heroBadge: 'Бесплатно · Open Source (MIT) · Офлайн',
      heroTitle: 'Живые обои в стиле Wallpaper Engine прямо в браузере',
      heroSub: 'Без тяжёлого фонового софта и без доступа к истории посещений. Запускайте WebGL2-сцены с шейдерами, видео и интерактивные веб-обои на стартовой странице, новой вкладке и в поисковиках.',
      ctaFirefox: 'Установить для Firefox (1 клик)',
      ctaYandex: 'Яндекс Браузер (+ анти-Промо)',
      ctaChrome: 'Chrome / Edge / Opera',
      ctaTg: 'Telegram-канал с обоями и релизами',
      featuresTitle: 'Что внутри WallEngine',
      featuresSub: 'Всё хранится локально на вашем ПК — никаких серверов и слежки.',
      f1Title: 'WebGL2 Scene (WebWallGL)',
      f1Desc: 'Оригинальные .pkg / .tex сцены из Wallpaper Engine с HLSL-шейдерами, частицами, живыми часами и настройкой FPS/MSAA.',
      f2Title: 'Web и Video движки',
      f2Desc: 'Интерактивные HTML/CSS/JS/WebGL обои с настройками project.json и видео (.mp4, .webm, .mkv, .mov) с автопаузой.',
      f3Title: 'Импорт отовсюду',
      f3Desc: 'Перетаскивайте папки из Steam Workshop (431960) или любые архивы (.zip, .rar, .7z, .tar). Вся база хранится в IndexedDB.',
      f4Title: 'Умные виджеты и музыка',
      f4Desc: 'Перетаскиваемая строка поиска, закладки без чтения истории, 128-полосный эквалайзер и мини-плеер для YouTube, Spotify, Яндекс Музыки и VK.',
      f5Title: 'Живой фон в поисковиках',
      f5Desc: 'Адаптивные обои на Google, Яндекс / Ya.ru, Bing и DuckDuckGo. В сборке для Яндекс Браузера — встроенный фильтр рекламы и «Промо».',
      f6Title: '5 тем и гибкая настройка',
      f6Desc: 'Стеклянное меню, настройка цветов, blur, авто-акцент под обои, плейлист автосмены и экспорт профиля настроек в JSON.',
      galleryTitle: 'Скриншоты интерфейса',
      gallerySub: 'Нажмите на любой кадр, чтобы открыть в полном размере.',
      installTitle: 'Как установить за 30 секунд',
      installSub: 'Выберите ваш браузер:',
      tabYandex: 'Яндекс Браузер',
      ffStep1: 'Откройте официальную страницу в Firefox Add-ons.',
      ffStep2: 'Нажмите кнопку «Добавить в Firefox» и подтвердите установку.',
      ffStep3: 'Откройте новую вкладку — меню настроек вызывается кнопкой «Обои» (или Alt+W) в правом нижнем углу.',
      openAmo: 'Открыть Firefox Add-ons',
      yaStep1: 'Скачайте ZIP-архив из последнего релиза GitHub и распакуйте в постоянную папку.',
      yaStep2: 'Перейдите на browser://extensions/ и включите «Режим разработчика».',
      yaStep3: 'Нажмите «Загрузить распакованное расширение» и выберите распакованную папку.',
      openYandexGh: 'Скачать для Яндекс Браузера (GitHub)',
      chStep1: 'Скачайте архив Chrome/Opera из Releases на GitHub и распакуйте в постоянную папку.',
      chStep2: 'Откройте chrome://extensions/ (или opera://extensions) и включите «Режим разработчика».',
      chStep3: 'Нажмите «Загрузить распакованное расширение» и укажите папку с manifest.json.',
      openChromeGh: 'Скачать для Chrome / Chromium (GitHub)',
      fbTitle: 'Нашли баг или есть идея?',
      fbSub: 'Все обращения собираются на GitHub — можно писать и на русском, и на английском.',
      fbBugBtn: 'Сообщить о баге',
      fbIdeaBtn: 'Предложить идею',
      fbDiscBtn: 'Обсуждения / Discussions',
      fbCopyTpl: '📋 Скопировать шаблон',
      fbCopied: '✓ Шаблон скопирован',
      fbNote: 'Кнопка «Сообщить о баге» откроет готовую форму на GitHub и сразу подставит ваш браузер. Скриншоты можно просто перетащить в текст.'
    },
    en: {
      navFeatures: 'Features',
      navGallery: 'Screenshots',
      navInstall: 'Install',
      navFeedback: 'Feedback',
      ctaFirefoxShort: 'Firefox Add-ons',
      heroBadge: 'Free · Open Source (MIT) · Works Offline',
      heroTitle: 'Wallpaper Engine style live wallpapers inside your browser',
      heroSub: 'No heavy background desktop apps and no browsing history access. Run WebGL2 shader scenes, videos, and interactive web wallpapers on your startup page, New Tab, and search engines.',
      ctaFirefox: 'Install for Firefox (1-Click)',
      ctaYandex: 'Yandex Browser (+ Anti-Promo)',
      ctaChrome: 'Chrome / Edge / Opera',
      ctaTg: 'Telegram channel with wallpapers & releases',
      featuresTitle: 'Inside WallEngine',
      featuresSub: 'Everything stays locally on your PC — no servers, no tracking.',
      f1Title: 'WebGL2 Scene (WebWallGL)',
      f1Desc: 'Native .pkg / .tex scenes from Wallpaper Engine with HLSL shaders, particles, live clocks, and FPS/MSAA controls.',
      f2Title: 'Web & Video Engines',
      f2Desc: 'Interactive HTML/CSS/JS/WebGL wallpapers with project.json controls plus hardware-decoded Video (.mp4, .webm, .mkv, .mov).',
      f3Title: 'Import Anything',
      f3Desc: 'Drag and drop Steam Workshop (431960) folders or archives (.zip, .rar, .7z, .tar). Assets are stored locally in IndexedDB.',
      f4Title: 'Smart Widgets & Media',
      f4Desc: 'Draggable search bar, privacy-first shortcuts without history access, 128-band audio visualizer, and live mini player for YouTube, Spotify, SoundCloud, VK & Twitch.',
      f5Title: 'Live Search Wallpapers',
      f5Desc: 'Adaptive wallpaper backgrounds on Google, Yandex/Ya.ru, Bing, and DuckDuckGo with clean dark-glass result cards.',
      f6Title: '5 Themes & Deep Customization',
      f6Desc: 'Frosted glass drawer, custom colors, blur controls, wallpaper auto-accent, playlist rotation, and JSON profile backup.',
      galleryTitle: 'Screenshots',
      gallerySub: 'Click any screenshot to view full size.',
      installTitle: 'Install in 30 seconds',
      installSub: 'Choose your browser:',
      tabYandex: 'Yandex Browser',
      ffStep1: 'Open the official listing on Firefox Add-ons.',
      ffStep2: 'Click "Add to Firefox" and confirm the prompt.',
      ffStep3: 'Open a New Tab — press the "Wallpapers" button (or Alt+W) in the bottom-right corner to customize.',
      openAmo: 'Open Firefox Add-ons',
      yaStep1: 'Download the ZIP archive from GitHub Releases and extract it into a permanent folder.',
      yaStep2: 'Open browser://extensions/ and turn on Developer mode.',
      yaStep3: 'Click "Load unpacked" and select the extracted folder.',
      openYandexGh: 'Download for Yandex Browser (GitHub)',
      chStep1: 'Download the Chrome/Opera ZIP from GitHub Releases and extract it into a permanent folder.',
      chStep2: 'Open chrome://extensions/ (or opera://extensions) and enable Developer mode.',
      chStep3: 'Click "Load unpacked" and select the folder containing manifest.json.',
      openChromeGh: 'Download for Chrome / Chromium (GitHub)',
      fbTitle: 'Found a bug or have an idea?',
      fbSub: 'All reports are collected on GitHub — feel free to write in English or Russian.',
      fbBugBtn: 'Report a Bug',
      fbIdeaBtn: 'Feature Request',
      fbDiscBtn: 'GitHub Discussions',
      fbCopyTpl: '📋 Copy Bug Template',
      fbCopied: '✓ Template Copied',
      fbNote: 'Clicking "Report a Bug" opens a pre-filled GitHub template with your browser details. Drag & drop screenshots directly into the form.'
    }
  };

  let lang = /^ru/i.test(navigator.language || '') ? 'ru' : 'en';
  const langBtn = document.getElementById('lang-toggle');

  function applyLang() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    if (langBtn) langBtn.textContent = lang === 'ru' ? 'EN' : 'RU';
  }

  langBtn?.addEventListener('click', () => {
    lang = lang === 'ru' ? 'en' : 'ru';
    applyLang();
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${target}`));
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.shot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-shot');
      if (!src || !lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function detectBrowserOption() {
    const ua = navigator.userAgent || '';
    if (/YaBrowser/i.test(ua)) return 'Yandex Browser (Яндекс Браузер)';
    if (/OPR\//i.test(ua)) return 'Opera';
    if (/Edg\//i.test(ua)) return 'Microsoft Edge';
    if (/Firefox\//i.test(ua)) return 'Mozilla Firefox';
    if (/Chrome\//i.test(ua)) return 'Google Chrome';
    return 'Other / Другой';
  }

  function buildBugEnvironmentText() {
    const browserLabel = detectBrowserOption();
    const res = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
    return [
      `Browser: ${browserLabel}`,
      `Screen: ${res}`,
      `UA: ${(navigator.userAgent || '').slice(0, 140)}`,
      `Reported via: WallEngine Landing (${lang.toUpperCase()})`
    ].join('\n');
  }

  function setupFeedbackActions() {
    const bugLink = document.getElementById('gh-bug-link');
    const copyBtn = document.getElementById('copy-bug-template');
    if (bugLink) {
      const params = new URLSearchParams({
        template: 'bug_report.yml',
        browser: detectBrowserOption(),
        environment: buildBugEnvironmentText()
      });
      bugLink.href = `https://github.com/Asin-yue/wallengine-chrome/issues/new?${params.toString()}`;
    }
    copyBtn?.addEventListener('click', async () => {
      const tpl = lang === 'ru'
        ? `Браузер: ${detectBrowserOption()}\nВерсия WallEngine: \nДвижок обоев (Scene / Web / Video / Поиск): \nЧто пошло не так:\n`
        : `Browser: ${detectBrowserOption()}\nWallEngine Version: \nWallpaper Type (Scene / Web / Video / Search): \nWhat happened:\n`;
      try {
        await navigator.clipboard.writeText(tpl);
        copyBtn.textContent = I18N[lang].fbCopied;
        setTimeout(() => {
          copyBtn.textContent = I18N[lang].fbCopyTpl;
        }, 2000);
      } catch (_) {}
    });
  }

  applyLang();
  setupFeedbackActions();
})();
