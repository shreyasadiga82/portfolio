# Portfolio V2 — Baseline Metrics

Captured before any refactoring on branch `feat/portfolio-v2` (from `main`).

## Build Output (`npm run build`)

- `dist/index.html`: **0.96 kB** (gzip: **0.54 kB**)
- `dist/assets/index-6hCm9unx.css`: **2.26 kB** (gzip: **1.08 kB**)
- `dist/assets/index-CAponTqM.js`: **470.67 kB** (gzip: **143.67 kB**)
- Build time: `903ms` (453 modules transformed)

## Lint Output (`npm run lint`)

- `oxlint`: 0 errors, 17 warnings (mostly unused variables/imports across components and `only-export-components` on context providers).

## Mobile Lighthouse Baseline (`http://localhost:4173`)

Command: `npx lighthouse http://localhost:4173 --form-factor=mobile --only-categories=performance,accessibility,seo,best-practices`

- **Performance:** 99
  - FCP: `1.6 s`
  - LCP: `1.6 s`
  - TBT: `60 ms`
  - CLS: `0`
  - Speed Index: `1.6 s`
  - Issues flagged: `image-delivery-insight`, `unsized-images`, `total-byte-weight`, `render-blocking-insight`, `unused-javascript`, `mainthread-work-breakdown`.
- **Accessibility:** 88
  - Failing audits: `color-contrast` (low contrast `#8a8a7a` on `#e8e4df`), `label` (form inputs without `htmlFor`/`id`).
- **Best Practices:** 100
- **SEO:** 83
  - Failing audits: `meta-description` (missing), `robots-txt` (missing/invalid).

## Large Static Assets in `public/`

- `public/download.png`: 1,167,151 bytes (~1.11 MB)
- `public/shreyas_hero.png`: 680,770 bytes (SHA256 `EBC5EBE7...`, identical to `shreyas_portrait.png`)
- `public/shreyas_portrait.png`: 680,770 bytes (SHA256 `EBC5EBE7...`)

## Easter Egg Inventory (Verified in Codebase)

1. **Custom Cursor** (`src/components/CustomCursor.jsx`) — difference-blend cursor dot that scales on interactive elements (`a`, `button`).
2. **Mouse Personality** (`src/components/MousePersonality.jsx`) — floating cursor badge reacting to pointer velocity.
3. **Website Watches You** (`src/components/WebsiteWatchesYou.jsx`) — periodic toast observations based on `sectionsViewed`.
4. **Rain Mode** (`src/components/RainMode.jsx`) — "Focus Mode" lime rain canvas after 30s of idle time.
5. **Secret Keyboard Commands** (`src/components/SecretKeyboardCommands.jsx`) — `Ctrl+Shift+G` (Developer Notes) and `Ctrl+Shift+P` (Upcoming Features).
6. **Fake Bug** (`src/components/FakeBug.jsx`) — random "ERROR 503: Portfolio Corrupted" screen when active, with `[Y]` repair flow revealing a secret bonus panel.
7. **Time-Based Secrets** (`src/components/TimeBasedSecrets.jsx`) — midnight (`00:00`) horror mode, `04:04`/`16:04` 404 banner, Jan 1 fireworks, and birthday celebration (`BIRTHDAY` constant).
8. **Black Hole** (`src/components/BlackHole.jsx`) — subtle dot in the footer that spirals the page and routes to `/secret-lab`.
9. **Password Vault** (`src/components/PasswordVault.jsx`) — `Ctrl+Shift+V` or bottom-right `🔒` icon; collects hidden clues across sections (`I` in About, `A` in Projects, `42` in Contact -> `AI42`).
10. **Mutation Mode** (`src/components/MutationMode.jsx`) — cycles theme classes (`cyberpunk`, `retro`, `ascii`, `wireframe`) via `logoClickCount % 5`.
11. **Hidden Boss** (`src/components/HiddenBoss.jsx`) — clicking the footer portrait 10 times spawns the Guardian boss; 20 clicks defeats it and reveals the resume download reward.
12. **`/secret-lab` Route** (`src/components/SecretLab.jsx`) — hidden lab page accessible via Black Hole or `/secret-lab`.
