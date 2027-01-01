# BRAINROT ME — Multi-Game Platform Website

Official website for **BRAINROT ME**, an independent gaming platform publishing experimental multiplayer worlds. Currently live with its first release: **MOCHIMORA** (`https://mochimora.onrender.com/`).

Built with clean static HTML, CSS, and vanilla JavaScript — zero build step required — designed around the studio palette: midnight purple (`#171525`), lavender (`#A78BFA`), and white (`#FFFFFF`).

## Website Structure

```text
.
├── game.html              # Homepage (served at / via vercel.json)
├── games.html             # Games catalog with All / Available / Coming Soon filters
├── mochimora.html         # Dedicated MOCHIMORA page (10 worlds, modes, mechanics, controls, screenshots, downloads)
├── downloads.html         # Central downloads hub driven by games-config.js
├── about.html             # Studio and platform overview
├── contact.html           # Direct contact page (brainrotme79@gmail.com) with copy button
├── gamestyle.css          # Responsive design system (desktop, tablet, mobile)
├── app.js                 # Shared mobile navigation, dynamic renderers, filters, lightbox, email helper
├── games-config.js        # Single source of truth for studio info, games, and download links
├── vercel.json            # Static routing (cleanUrls, / -> /game rewrite) and security headers
├── .gitignore             # Git ignore rules
├── README.md              # Documentation
└── assets/
    ├── favicon.svg
    ├── forest-gameplay.png
    ├── homepage.png
    ├── how-to-play.png
    ├── mochimora-logo.svg
    └── store-try-before-buy.png
```

## How to Add a Future Game

Open **`games-config.js`** and append a new object to `window.BRAINROT_GAMES`. No HTML edits are required for it to appear automatically across the site:

- **Homepage (`game.html`)**: Featured Games section (when `featured: true`) and Coming Soon section (when `status: 'coming_soon'`)
- **Games Catalog (`games.html`)**: Automatically filterable under `All`, `Available`, or `Coming Soon`
- **Downloads Hub (`downloads.html`)**: Automatically listed when `downloads` contains one or more entries

Example structure (replace placeholder values with your real game details and assets):

```js
{
  id: 'game-slug',
  name: 'Game Title',
  status: 'coming_soon', // 'available' | 'coming_soon'
  featured: false,
  pageUrl: './your-game.html',
  playUrl: '', // Verified https:// URL once playable online
  emblem: './assets/your-game-logo.svg',
  cover: './assets/your-game-cover.png',
  coverAlt: 'Description of your game cover image',
  shortDescription: 'Concise summary for catalog cards.',
  version: 'v0.1.0',
  downloads: [], // Optional download entries using the schema below
}
```

Adjust `window.BRAINROT_COMING_SOON_SLOTS` in `games-config.js` to control how many empty reserved future-release slots display when titles are unannounced.

## Download-Link Configuration

Three MOCHIMORA download options are pre-configured in **`games-config.js`** under `mochimora.downloads`:

1. `android-apk` — `MOCHIMORA-Android-debug.apk` (Android APK)
2. `windows-installer` — `MOCHIMORA-Setup-1.0.2.exe` (Windows x64 NSIS Installer)
3. `windows-portable` — `MOCHIMORA-Portable-1.0.2.exe` (Windows x64 Portable EXE)

To activate any download:

1. Upload the file to a public HTTPS host (such as a GitHub Release asset on `BRAINROT-ME` or another CDN/storage URL).
2. Paste the verified public `https://` URL into that entry's `url` field in `games-config.js`.
3. Commit and push to `main` — Vercel automatically redeploys with live download buttons.

While `url` is `""` (empty) or not an `https://` URL, buttons safely stay disabled and display **Downloads coming soon** rather than broken links.

## Deployment (Vercel)

This site is configured for zero-build static hosting on Vercel:

- **Repository**: `cheshta1505-stack/BRAINROT-ME`
- **Production Branch**: `main`
- **Vercel Project Name**: `brainrot-me`
- **Framework Preset**: Other (static HTML/CSS/JS)
- **Root Directory**: `.` (repository root)
- **Build Command**: *(empty / none)*
- **Output Directory**: `.` (repository root)

`vercel.json` handles:

- `cleanUrls: true` (`/games`, `/mochimora`, `/downloads`, `/about`, `/contact`)
- Root rewrite from `/` to `/game` (serves `game.html` with `cleanUrls: true`)
- Security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`)

### Local Preview

Serve the directory with any static HTTP server (for example, `npx serve .` or `python -m http.server 8080`) and open `http://localhost:8080/game.html`.

## Contact

[brainrotme79@gmail.com](mailto:brainrotme79@gmail.com)
