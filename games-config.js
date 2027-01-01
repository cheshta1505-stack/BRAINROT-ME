/**
 * BRAINROT ME — Central Game & Download Configuration
 * ---------------------------------------------------------------------------
 * HOW TO ADD A NEW GAME:
 *   Add a new object to window.BRAINROT_GAMES below. It will automatically
 *   appear on the Homepage (if featured: true), Games Page, and Downloads Hub.
 *
 * HOW TO ADD APK / EXE DOWNLOAD LINKS:
 *   Paste your verified public HTTPS URL into the matching download's `url`
 *   field below. While `url` is empty (""), the website safely displays
 *   "Downloads coming soon" instead of a broken link.
 */
(function () {
  window.BRAINROT_STUDIO = {
    name: 'BRAINROT ME',
    email: 'brainrotme79@gmail.com',
    tagline: 'An independent gaming platform building experimental, playful multiplayer worlds.',
    year: new Date().getFullYear(),
  };

  window.BRAINROT_GAMES = [
    {
      id: 'mochimora',
      name: 'MOCHIMORA',
      status: 'available', // 'available' | 'coming_soon'
      featured: true,
      pageUrl: './mochimora.html',
      playUrl: 'https://mochimora.onrender.com/',
      emblem: './assets/mochimora-logo.svg',
      cover: './assets/homepage.png',
      coverAlt: 'MOCHIMORA homepage with live 3D Maker preview and five unified Maker colors',
      shortDescription:
        'A cooperative experimental physics adventure in the Unfinished Universe across 10 worlds and 100 unique stages.',
      fullDescription:
        'Explore floating islands as a customizable Maker robot. Draw paths with your movement to materialize temporary physics structures, carry ten unique resources per stage with Hold Z, locate distant golden keys to unlock caged resources, and raise each stage monument solo or with 2–5 players online.',
      modes: ['Single Player', 'Multiplayer (2–5 Players)', 'PLAY TOGETHER', 'RACE'],
      platforms: [
        { name: 'Web Browser', detail: 'Desktop & mobile browsers (HTTPS + WSS multiplayer)' },
        { name: 'Android', detail: 'Packaged landscape app (com.mochimora.game, APK)' },
        { name: 'Windows', detail: 'x64 desktop installer & portable executable (F11 fullscreen)' },
      ],
      version: 'v1.0.2',
      downloads: [
        {
          id: 'android-apk',
          platform: 'Android',
          label: 'DOWNLOAD ANDROID APK',
          type: 'APK (Debug Build)',
          version: 'v1.0.2',
          size: '4.55 MB',
          filename: 'MOCHIMORA-Android-debug.apk',
          notes: 'Landscape Capacitor wrapper (com.mochimora.game). Allow Install unknown apps when prompted.',
          url: '', // <-- INSERT PUBLIC ANDROID APK URL HERE
        },
        {
          id: 'windows-installer',
          platform: 'Windows',
          label: 'DOWNLOAD WINDOWS INSTALLER',
          type: 'EXE Installer (x64 NSIS)',
          version: 'v1.0.2',
          size: '87.36 MB',
          filename: 'MOCHIMORA-Setup-1.0.2.exe',
          notes: 'Adds Desktop & Start Menu shortcuts. Dedicated game window with F11 fullscreen toggle.',
          url: '', // <-- INSERT PUBLIC WINDOWS INSTALLER URL HERE
        },
        {
          id: 'windows-portable',
          platform: 'Windows',
          label: 'DOWNLOAD WINDOWS PORTABLE',
          type: 'EXE Portable (x64)',
          version: 'v1.0.2',
          size: '80.76 MB',
          filename: 'MOCHIMORA-Portable-1.0.2.exe',
          notes: 'No installation required — run directly from any folder. Press F11 to toggle fullscreen.',
          url: '', // <-- INSERT PUBLIC WINDOWS PORTABLE URL HERE
        },
      ],
      screenshots: [
        {
          src: './assets/homepage.png',
          title: 'Homepage & Live Maker Preview',
          caption: 'Live 3D Maker preview and five unified Maker colors directly on the homepage.',
        },
        {
          src: './assets/forest-gameplay.png',
          title: 'Forest World Gameplay',
          caption: 'Forest World Stage 1 featuring clean HUD, GUIDE button, and Mint Teal Maker.',
        },
        {
          src: './assets/store-try-before-buy.png',
          title: 'Maker Boutique — Try Before Buying',
          caption: 'Non-destructive 3D preview of Monarch Sovereign before spending Diamonds.',
        },
        {
          src: './assets/how-to-play.png',
          title: 'Illustrated How to Play Guide',
          caption: 'Built-in 6-step guide covering all five motion-becomes-matter structures.',
        },
      ],
    },
  ];

  // Number of honest empty "Coming Soon" slots shown when no future game titles are announced yet.
  // No fake names, descriptions, screenshots, or release dates are invented.
  window.BRAINROT_COMING_SOON_SLOTS = 2;
})();
