# BRAINROT ME — Multi-Game Platform Website

Official website for **BRAINROT ME**, an independent gaming platform publishing experimental multiplayer worlds. Currently live at **[https://brainrot-me-eight.vercel.app/](https://brainrot-me-eight.vercel.app/)** with its first release: **MOCHIMORA** (**[https://mochimora.onrender.com/](https://mochimora.onrender.com/)**).

Built with clean static HTML, CSS, and vanilla JavaScript — zero build step required — designed around the studio palette: midnight purple (`#171525`), lavender (`#A78BFA`), and white (`#FFFFFF`), with no green accents.

## Website Structure

```text
.
├── game.html              # Homepage (served at / via vercel.json)
├── games.html             # Games catalog with All / Available / Coming Soon filters
├── mochimora.html         # Dedicated MOCHIMORA page (cross-shaped maps, 10 worlds, graphics, modes, controls, screenshots, downloads)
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
    ├── forest-gameplay.png      # Cross-shaped Forest World Stage 1 hub & arms
    ├── graphics-settings.png    # Pause menu Low / Medium / High graphics selector
    ├── homepage.png             # Latest MOCHIMORA homepage with 100 cross stages
    ├── how-to-play.png          # 6-step illustrated How to Play guide
    ├── mochimora-logo.svg
    └── store-try-before-buy.png # Maker Boutique Try Before Buying preview
```

## Current MOCHIMORA Highlights Reflected on the Site

- **Cross-shaped map redesign across all 100 stages:** Spacious central hub (`46–52m` wide) with 10-slot monument ring, compass archways, and four long connected pathways (`NORTH`, `SOUTH`, `EAST`, `WEST`).
- **Obstacle spacing:** Minimum `24.0m` (`20` player steps) rule; audited global minimum `32.0m` (`26.7` steps) with zero overlaps across all `100` stages.
- **Adaptive graphics & performance:** `LOW`, `MEDIUM`, and `HIGH` presets in Pause → Settings, instanced particles/vegetation, shared geometries, hidden-tab pause, dynamic resolution, and `82.1%` fewer Forest 1 `LOW` draw calls (`2,062 → 369`).
- **Multiplayer:** `PLAY TOGETHER` (co-op) and `RACE` modes for `2–5` players using 4-character invite codes across all `10` worlds.
- **Cosmetics & Emotes:** `13` costumes (`Classic Maker` + `12` purchasable), `5` free unified base colors with bound abilities (`F`), `4` special finishes, `5` trails, `4` nameplates, `Try Before Buying` previews, and `19` synced emotes.

## How to Add a Future Game

Open **`games-config.js`** and append a new object to `window.BRAINROT_GAMES`. No HTML edits are required for it to appear automatically across the site:

- **Homepage (`game.html`)**: Featured Games section (when `featured: true`) and Coming Soon section (when `status: 'coming_soon'`)
- **Games Catalog (`games.html`)**: Automatically filterable under `All`, `Available`, or `Coming Soon`
- **Downloads Hub (`downloads.html`)**: Automatically listed when `downloads` contains one or more entries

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
  downloads: [],
}
```

Adjust `window.BRAINROT_COMING_SOON_SLOTS` in `games-config.js` to control how many empty reserved future-release slots display when titles are unannounced.

## Download-Link Configuration

Three MOCHIMORA download options are pre-configured in **`games-config.js`** under `mochimora.downloads`:

1. `android-apk` — `MOCHIMORA-Android-debug.apk` (Android APK, 4.55 MB)
2. `windows-installer` — `MOCHIMORA-Setup-1.0.2.exe` (Windows x64 NSIS Installer, 87.36 MB)
3. `windows-portable` — `MOCHIMORA-Portable-1.0.2.exe` (Windows x64 Portable EXE, 80.76 MB)

> **Current status:** The public `BRAINROT-ME` `v1.0.2` GitHub release tag exists, but no binary assets are uploaded to it yet (the originals remain safely preserved on the private `Mochimora` repository). Until verified public HTTPS links are uploaded and pasted into `games-config.js`, buttons stay safely disabled and display **Downloads coming soon**.

## Deployment (Vercel)

- **Repository**: `cheshta1505-stack/BRAINROT-ME`
- **Production Branch**: `main`
- **Live URL**: `https://brainrot-me-eight.vercel.app/`
- **Framework Preset**: Other (static HTML/CSS/JS, zero build step)
- **Root / Output Directory**: `.`

`vercel.json` handles `cleanUrls: true`, `/` → `/game` rewrite, and security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

## Local Preview

Serve the directory with any static HTTP server (e.g., `npx serve .` or `python -m http.server 8080`) and open `http://localhost:8080/game.html`.

## Contact

[brainrotme79@gmail.com](mailto:brainrotme79@gmail.com)
