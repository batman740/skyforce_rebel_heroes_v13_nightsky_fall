# SKYFORCE: REBEL HEROES

Complete source code export for **SKYFORCE: REBEL HEROES (90 Stages · 6 Acts · Endless War · 2P Local Duel)**.

## Project Overview

- **Game Entry Point**: `index.html` (contains all layout, CSS styling, physics engine integration, 24-hero gameplay systems, 90 campaign stages, Endless War, 2P Local Duel, audio synthesizer, procedural artwork renderer, HUD, and mobile optimizations).
- **Root ES Modules**:
  - `difficulty.js` — Difficulty presets and multipliers
  - `damage-balancing.js` — Enemy & boss damage balancing formulas
  - `save-system.js` — LocalStorage persistence & save management
  - `cosmetic-system.js` — Compatibility re-export of `cosmetics.js`
  - `cosmetics.js` — Universal cosmetic registry, rarity definitions, unlock/equip state
  - `hero-skins.js` — 24 heroes × 5 rarity outfits (120 hero skins)
  - `weapon-skins.js` — Weapon skins collection & procedural canvas artwork
  - `enemy-skins.js` — Enemy & boss cosmetic variations
  - `lobby-customization.js` — Lobby backgrounds, themes, lighting & cached canvas renderer
  - `lucky-spin.js` — Lucky Spin wheel, weighted probabilities, history & reveal logic
  - `crates.js` — Weapon crate system (Standard, Premium, Legendary, Mythic)
  - `inventory.js` — Inventory browser, filtering, search, sorting & profile showcase
  - `rewards.js` — Reward reveal modal, particle bursts & duplicate compensation
- **Config & Tooling**:
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `metadata.json`
- **Unused Template Stubs** (kept verbatim from workspace):
  - `src/App.tsx`, `src/index.css`, `src/main.tsx`

## Assets & Audio

This project contains **zero local image, font, or audio files**:
- All hero portraits, weapons, crates, wheel art, enemies, bosses, and backgrounds are generated procedurally on HTML5 `<canvas>` (with offscreen `toDataURL()` thumbnail caching).
- All sound effects and ambient cues are synthesized procedurally via the Web Audio API.

### External CDN Dependencies
An internet connection is required when opening the game directly unless you self-host these two resources:
1. **Matter.js 0.19.0**: `https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js`
2. **Google Fonts**: `Barlow Condensed`, `JetBrains Mono`, `Outfit` (`https://fonts.googleapis.com`)

## Running Locally

Because `index.html` imports root `.js` files using native ES modules (`type="module"`), **serve the folder over HTTP** rather than double-clicking `index.html` (`file://` blocks ES module imports due to CORS).

### Option 1 — Vite (recommended)
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.

### Option 2 — Python static server
```bash
python3 -m http.server 3000
```
Then open `http://localhost:3000`.

### Option 3 — Node.js static server
```bash
npx serve -l 3000 .
```
Then open `http://localhost:3000`.

### Option 4 — VS Code Live Server
Open the extracted folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

## Production Build Note

`npm run build` runs `vite build`. Because `index.html` loads its sibling ES modules directly as relative runtime modules alongside the pre-existing `package.json` template configuration, serving the project directory directly (Option 1 dev mode, Option 2, Option 3, or Option 4) runs the complete game with every module intact.

## Integrity & Reference Check

- Total project files in this archive: **22** (including this `README.md`)
- Excluded generated directories: `node_modules/`, `dist/`, `.git/`
- Internal module references verified: **28 / 28 OK** (0 missing files)

## Play Store / Offline Packaging

1. **Bundle the physics engine** (one-time, needs internet): `./get-matter.sh` → saves `vendor/matter.min.js`. `index.html` loads it locally first and only falls back to the CDN if missing. Fonts now use system fallbacks (no Google Fonts).
2. **PWA assets included**: `manifest.webmanifest`, `sw.js` (offline cache), `icon-192.png`, `icon-512.png`.
3. **Android wrapper**: `npm i @capacitor/core @capacitor/cli @capacitor/android`, `npx cap init`, set `webDir` to this folder (or copy it to `www/`), `npx cap add android`, `npx cap open android`, build a signed **.aab** in Android Studio targeting the API level Play currently requires.
4. Hero names, abilities and outfit text were rewritten to original names. Internal hero ids are unchanged so existing saves still work.
5. Before submitting: add a privacy policy URL, content rating, Data Safety form, screenshots and a store icon (512x512).

## Gameplay update
- 4 to 12 enemies per stage (boss stages: boss + 4), placed on tower roofs, ground and in the air. 6 heroes per stage on Normal (up to 9).
- Next hero loads automatically right after a hero lands or leaves the screen (no waiting for it to stop rolling).
- Launch feel: longer aim guide, muzzle burst + screen shake, speed trail, hit-stop on impact, bigger burst on weak-point hits.
- Mobile: larger touch grab area, no accidental zoom/scroll/selection, bigger HUD buttons, landscape lock attempt.

## Audio + physics update
- New sounds: impact thud, block crack/shatter, enemy hit (weak-point chime), kill jingle, combo notes that climb in pitch, enemy laser, whoosh on launch, reload click, sling-stretch pitch.
- Music now has kick, snare, hi-hat and a pad under the bass and lead (combat and menu).
- Physics: explosions and kills knock nearby enemies and blocks around, hero hits shove neighbours, and ricochet bonus (+18% damage per bounce, up to 4) before hitting an enemy.

## Branding
- Splash/loading screen: company logo + name, then game logo with loading bar. Studio: **NIGHTSKY FALL**. To rename it, edit the text inside `.sp-co-name` in `index.html` (splash screen) and regenerate `store-assets/company-logo.png`.
- `store-assets/`: `play-icon-512.png`, `feature-graphic-1024x500.png`, `game-logo.png`, `company-logo.png` for the Play Console listing.
- `capacitor-assets/`: copy this folder to `<android project>/assets/`, then run `npm i -D @capacitor/assets` and `npx capacitor-assets generate --android` to create the native launcher icon and splash screen. Add `"backgroundColor": "#04060d"` to `capacitor.config.json` to avoid a white flash at startup.
- `update-android.ps1`: run from the ghj folder to copy this build into ghj.www, bump versionCode and run cap sync. The splash screen shows BUILD v7 so you can confirm the phone runs the new files.
- v8: redesigned logo (smooth wings + shield), Anton display font bundled in fonts/, new native splash (logo kept small so phones cannot crop it); update-android.ps1 now also regenerates the Android icon and splash.
- v9: phones get a full-screen game view (no bars), landscape panels use two columns, Anton is the heading font.

## v13 (Nightsky Fall)
- Studio renamed to **NIGHTSKY FALL** (new moon + falling-star logo on the splash screen, menu credit line and `store-assets/company-logo.png`).
- Graphics always start on **High** on every device (no automatic Low/Med and no silent resolution drop). If a phone lags, a one-time hint suggests Settings > Graphics Quality; only the player changes it.
- `vendor/matter.min.js` is now bundled, so the game runs fully offline (no CDN needed).
- Bug fixes: duplicate `burst()` method overriding the new particle burst; battle no longer keeps running behind Boss/New-Threat/Turn-Handoff popups (enemies could shoot and the duel turn clock kept ticking); duel end no longer shows a stray hand-off popup over the result; win/lose can no longer fire twice in the same frame; Ultimate/Emote ignored while a popup is open.
