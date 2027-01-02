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
      coverAlt: 'MOCHIMORA homepage showing 10 worlds, 100 cross stages, live 3D Maker preview, and five unified Maker colors',
      shortDescription:
        'A cooperative experimental physics adventure across 10 worlds and 100 cross-shaped stages with spacious central hubs, adaptive LOW/MEDIUM/HIGH graphics, and 2–5 player multiplayer.',
      fullDescription:
        'Explore floating realms as a customizable Maker robot. Every one of MOCHIMORA’s 100 stages uses a spacious four-direction cross-shaped layout with a central 10-slot monument hub and four long connected arms (North, South, East, West) featuring 32m+ obstacle spacing. Draw shapes with Hold Q to materialize physical structures, carry ten resources with Hold Z, track down distant golden keys to unlock caged resources, and raise each monument solo or in 2–5 player PLAY TOGETHER and RACE rooms.',
      modes: ['Single Player', 'Multiplayer (2–5 Players)', 'PLAY TOGETHER', 'RACE'],
      platforms: [
        { name: 'Web Browser', detail: 'Desktop & mobile browsers (HTTPS + WSS multiplayer, LOW/MEDIUM/HIGH graphics)' },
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
          notes: 'Landscape Capacitor wrapper (com.mochimora.game). Allow Install unknown apps when prompted. Public download link is being prepared.',
          url: '', // <-- INSERT PUBLIC ANDROID APK URL HERE (v1.0.2 mirror release currently has no attached assets)
        },
        {
          id: 'windows-installer',
          platform: 'Windows',
          label: 'DOWNLOAD WINDOWS INSTALLER',
          type: 'EXE Installer (x64 NSIS)',
          version: 'v1.0.2',
          size: '87.36 MB',
          filename: 'MOCHIMORA-Setup-1.0.2.exe',
          notes: 'Adds Desktop & Start Menu shortcuts. Dedicated game window with F11 fullscreen toggle. Public download link is being prepared.',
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
          notes: 'No installation required — run directly from any folder. Press F11 to toggle fullscreen. Public download link is being prepared.',
          url: '', // <-- INSERT PUBLIC WINDOWS PORTABLE URL HERE
        },
      ],
      screenshots: [
        {
          src: './assets/homepage.png',
          title: 'Homepage & Live 3D Maker Preview',
          caption: 'Updated homepage showcasing 10 worlds, 100 cross stages, live 3D Maker preview, and five unified Maker colors.',
        },
        {
          src: './assets/forest-gameplay.png',
          title: 'Cross-Shaped Central Hub (Forest World)',
          caption: 'Forest World Stage 1 featuring the spacious central hub, 10-slot golden monument ring, compass archways, and four long cardinal arms.',
        },
        {
          src: './assets/graphics-settings.png',
          title: 'Adaptive Graphics Quality (Low / Medium / High)',
          caption: 'Pause & Settings menu with Low (Fast), Medium (Balanced), and High (Best) presets plus dynamic resolution scaling.',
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
