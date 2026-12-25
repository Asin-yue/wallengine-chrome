(() => {
  const I18N = {
    ru: {
      navFeatures: 'Возможности',
      navGallery: 'Скриншоты',
      navInstall: 'Установка',
      navFeedback: 'Баги и идеи',
      ctaFirefoxShort: 'Firefox Add-ons',
      heroBadge: 'Бесплатно · Open Source (MIT) · Chrome Web Store & Firefox',
      heroTitle: 'Живые обои в стиле Wallpaper Engine прямо в браузере',
      heroSub: '6 встроенных WebGL-сцен из коробки + Web/Video и .pkg обои с шейдерами. Режимы меню Капсула и Призма (Alt+W), без доступа к истории посещений.',
      ctaFirefox: 'Установить для Firefox (1 клик)',
      ctaYandex: 'Яндекс Браузер (+ анти-Промо)',
      ctaChrome: 'Установить для Chrome / Edge',
      ctaTg: '✈️ Telegram-сообщество (RU / EN): релизы, баги и обои',
      featuresTitle: 'Что внутри WallEngine',
      featuresSub: 'Всё хранится локально на вашем ПК — никаких серверов и слежки.',
      f1Title: 'WebGL2 Scene (WebWallGL)',
      f1Desc: 'Оригинальные .pkg / .tex сцены из Wallpaper Engine с HLSL-шейдерами, частицами, живыми часами и настройкой FPS/MSAA.',
      f2Title: '6 встроенных WebGL-сцен + Video',
      f2Desc: 'Aurora, Cyberpunk Horizon, Event Horizon, Sakura Night Drift, Liquid Silk и Matrix из коробки — плюс импорт .mp4/.webm/.mkv и Web-обоев.',
      f3Title: 'Импорт отовсюду',
      f3Desc: 'Перетаскивайте папки из Steam Workshop (431960) или любые архивы (.zip, .rar, .7z, .tar). Вся база хранится в IndexedDB.',
      f4Title: 'Умные виджеты и музыка',
      f4Desc: 'Перетаскиваемая строка поиска, закладки без чтения истории, 128-полосный эквалайзер и мини-плеер для YouTube, Spotify, Яндекс Музыки и VK.',
      f5Title: 'Живой фон в поисковиках',
      f5Desc: 'Адаптивные обои на Google, Яндекс / Ya.ru, Bing и DuckDuckGo. В сборке для Яндекс Браузера — встроенный фильтр рекламы и «Промо».',
      f6Title: 'Капсула, Призма и 5 тем',
      f6Desc: '3 режима меню (нижний док Капсула, палитра Призма Alt+W, Классика), векторные SVG-иконки, 5 тем стекла, авто-акцент и JSON-бэкап.',
      galleryTitle: 'Скриншоты интерфейса',
      gallerySub: 'Нажмите на любой кадр, чтобы открыть в полном размере.',
      installTitle: 'Как установить за 30 секунд',
      installSub: 'Выберите ваш браузер:',
      tabYandex: 'Яндекс Браузер',
      ffStep1: 'Откройте официальную страницу в Firefox Add-ons.',
      ffStep2: 'Нажмите кнопку «Добавить в Firefox» и подтвердите установку.',
      ffStep3: 'Откройте новую вкладку — снизу появится док «Капсула», а командная палитра «Призма» открывается по Alt+W.',
      openAmo: 'Открыть Firefox Add-ons',
      yaStep1: 'Откройте официальную страницу WallEngine в Chrome Web Store (Яндекс Браузер поддерживает его напрямую).',
      yaStep2: 'Нажмите кнопку «Установить» и подтвердите добавление расширения.',
      yaStep3: 'Откройте новую вкладку или нажмите на иконку расширения — снизу появится док «Капсула», а анти-Промо заработает автоматически.',
      openYandexCws: 'Установить для Яндекс Браузера (Chrome Web Store)',
      chStep1: 'Откройте официальную страницу WallEngine в Chrome Web Store.',
      chStep2: 'Нажмите «Установить» (работает в Chrome, Яндекс Браузере, Edge и Opera).',
      chStep3: 'Откройте новую вкладку или нажмите на иконку расширения — снизу появится док «Капсула», а палитра «Призма» открывается по Alt+W.',
      openCws: 'Открыть Chrome Web Store',
      fbTitle: 'Сообщество, идеи и баги',
      fbSub: 'Пишите напрямую в Telegram-чат без регистрации на GitHub (на русском или английском).',
      fbTgBtn: 'Telegram-чат (RU / EN)',
      fbBugBtn: 'Сообщить о баге',
      fbIdeaBtn: 'Предложить идею',
      fbRateCwsBtn: 'Оценить в Chrome Web Store',
      fbRateBtn: 'Оценить в Firefox Add-ons',
      fbCopyTpl: '📋 Скопировать шаблон',
      fbCopied: '✓ Шаблон скопирован',
      fbNote: 'В Telegram есть отдельные ветки для багов, идей и красивых обоев. А кнопка «Сообщить о баге» откроет готовую форму на GitHub с данными вашего браузера.'
    },
    en: {
      navFeatures: 'Features',
      navGallery: 'Screenshots',
      navInstall: 'Install',
      navFeedback: 'Feedback',
      ctaFirefoxShort: 'Firefox Add-ons',
      heroBadge: 'Free · Open Source (MIT) · Chrome Web Store & Firefox',
      heroTitle: 'Wallpaper Engine style live wallpapers inside your browser',
      heroSub: '6 built-in WebGL scenes out of the box plus Video & .pkg shader wallpapers. Capsule & Prism (Alt+W) menus with zero browsing history access.',
      ctaFirefox: 'Install for Firefox (1-Click)',
      ctaYandex: 'Yandex Browser (+ Anti-Promo)',
      ctaChrome: 'Install for Chrome / Edge',
      ctaTg: '✈️ Telegram Community (RU / EN): releases, bugs & setups',
      featuresTitle: 'Inside WallEngine',
      featuresSub: 'Everything stays locally on your PC — no servers, no tracking.',
      f1Title: 'WebGL2 Scene (WebWallGL)',
      f1Desc: 'Native .pkg / .tex scenes from Wallpaper Engine with HLSL shaders, particles, live clocks, and FPS/MSAA controls.',
      f2Title: '6 Built-in WebGL Scenes + Video',
      f2Desc: 'Aurora, Cyberpunk Horizon, Event Horizon, Sakura Night Drift, Liquid Silk & Matrix out of the box — plus .mp4/.webm/.mkv and Web wallpapers.',
      f3Title: 'Import Anything',
      f3Desc: 'Drag and drop Steam Workshop (431960) folders or archives (.zip, .rar, .7z, .tar). Assets are stored locally in IndexedDB.',
      f4Title: 'Smart Widgets & Media',
      f4Desc: 'Draggable search bar, privacy-first shortcuts without history access, 128-band audio visualizer, and live mini player for YouTube, Spotify, SoundCloud, VK & Twitch.',
      f5Title: 'Live Search Wallpapers',
      f5Desc: 'Adaptive wallpaper backgrounds on Google, Yandex/Ya.ru, Bing, and DuckDuckGo with clean dark-glass result cards.',
      f6Title: 'Capsule, Prism & 5 Themes',
      f6Desc: '3 menu layouts (Capsule dock, Prism Command Palette Alt+W, Classic), vector SVG icons, 5 glass themes, auto-accent, and JSON backup.',
      galleryTitle: 'Screenshots',
      gallerySub: 'Click any screenshot to view full size.',
      installTitle: 'Install in 30 seconds',
      installSub: 'Choose your browser:',
      tabYandex: 'Yandex Browser',
      ffStep1: 'Open the official listing on Firefox Add-ons.',
      ffStep2: 'Click "Add to Firefox" and confirm the prompt.',
      ffStep3: 'Open a New Tab — use the floating Capsule dock at the bottom or press Alt+W for Prism Command Palette.',
      openAmo: 'Open Firefox Add-ons',
      yaStep1: 'Open the official WallEngine page on the Chrome Web Store (Yandex Browser installs it directly).',
      yaStep2: 'Click "Add to Chrome" and confirm the prompt.',
      yaStep3: 'Open a New Tab or click the toolbar icon — Capsule dock and anti-promo filtering work out of the box.',
      openYandexCws: 'Install for Yandex Browser (Chrome Web Store)',
      chStep1: 'Open the official WallEngine listing on the Chrome Web Store.',
      chStep2: 'Click "Add to Chrome" (also works in Yandex Browser, Edge, and Opera).',
      chStep3: 'Open a New Tab or click the toolbar icon — use the floating Capsule dock or press Alt+W for Prism Command Palette.',
      openCws: 'Open Chrome Web Store',
      fbTitle: 'Community, Ideas & Bugs',
      fbSub: 'Join our Telegram chat without any GitHub sign-up, or submit a pre-filled bug report on GitHub.',
      fbTgBtn: 'Telegram Chat (RU / EN)',
      fbBugBtn: 'Report a Bug',
      fbIdeaBtn: 'Feature Request',
      fbRateCwsBtn: 'Rate on Chrome Web Store',
      fbRateBtn: 'Rate on Firefox Add-ons',
      fbCopyTpl: '📋 Copy Bug Template',
      fbCopied: '✓ Template Copied',
      fbNote: 'Our Telegram group has dedicated topics for Bugs, Ideas, and Wallpapers. Clicking "Report a Bug" opens a pre-filled GitHub form.'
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
