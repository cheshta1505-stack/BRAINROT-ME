# BRAINROT ME — Multi-Game Platform Website

Official website for **BRAINROT ME**, an independent gaming platform publishing experimental multiplayer games. Currently live with its first release: **MOCHIMORA** (`https://mochimora.onrender.com/`).

## Pages
- `game.html` — Homepage (served as `/` via `vercel.json`)
- `games.html` — Games catalog with status filters (`All`, `Available`, `Coming Soon`)
- `mochimora.html` — Dedicated MOCHIMORA page (overview, 10 worlds, modes, mechanics, controls, real screenshots, compatibility, downloads)
- `downloads.html` — Central downloads hub driven by `games-config.js`
- `about.html` — Studio/platform overview
- `contact.html` — Direct email (`brainrotme79@gmail.com`)

## Adding a Future Game
Open **`games-config.js`** and append a new game object to `window.BRAINROT_GAMES`. It automatically appears on:
- Homepage (when `featured: true`)
- Games Catalog (`games.html`)
- Central Downloads Hub (`downloads.html`, when `downloads` has entries)

## Adding APK / EXE Download Links
Open **`games-config.js`** and paste your verified public HTTPS URLs into the `url` field for each download under `mochimora.downloads`:
- `android-apk` (`MOCHIMORA-Android-debug.apk`)
- `windows-installer` (`MOCHIMORA-Setup-1.0.2.exe`)
- `windows-portable` (`MOCHIMORA-Portable-1.0.2.exe`)

While `url` is `""`, buttons safely show **Downloads coming soon** instead of broken links.

## Contact
[brainrotme79@gmail.com](mailto:brainrotme79@gmail.com)
