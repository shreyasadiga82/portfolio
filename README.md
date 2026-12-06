# Shreyas Adiga — Portfolio (SA82)

Personal portfolio for **Shreyas Adiga**, a B.Tech AI/ML student at M.S. Ramaiah University of Applied Sciences (MSRUAS), Bangalore (batch 2025–2029), showcasing AI/ML systems, full-stack web builds, and interactive experiments.

Live site: [shreyasadiga82.netlify.app](https://shreyasadiga82.netlify.app)

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Routing:** `react-router-dom` 7
- **Animation & Scroll:** Framer Motion + Lenis
- **Icons:** `react-icons`
- **Linting:** `oxlint`
- **Hosting:** Netlify

## Getting Started

```bash
npm install
npm run dev
```

### Other Scripts

```bash
npm run build    # Production bundle in dist/
npm run preview  # Serve production build locally
npm run lint     # Run oxlint
```

## Folder Structure

```text
├── docs/                  # Baseline measurements and engineering notes
├── public/                # Static assets (favicon, portraits, redirects, SEO files)
└── src/
    ├── components/        # Page sections, navigation, UI & easter egg components
    ├── context/           # React context providers (EasterEggProvider, SmoothScrollProvider)
    ├── data/              # Structured portfolio data (projects, skills, hackathons, now)
    ├── App.jsx            # Main router and page layout
    ├── index.css          # Global tokens, typography, and component styles
    └── main.jsx           # Application entry point
```

## GitHub Auto-Sync & Netlify Auto-Redeploy

Projects are sourced automatically from GitHub (`shreyasadiga82`) via `src/lib/repos.js`:
- **Build-time snapshot:** `scripts/fetch-repos.mjs` runs in `prebuild` and writes `src/data/generated/repos.json` + updates `public/sitemap.xml`.
- **Live browser refresh:** `src/hooks/useRepos.js` renders the snapshot immediately and refreshes from the GitHub REST API (10-minute `sessionStorage` cache).
- **Controlling visibility from GitHub:** add the topic `no-portfolio` to hide a repository or `portfolio-featured` to feature it. Add exact repo names to `hiddenRepos` in `src/data/projectsConfig.js` to exclude them permanently.

### Project Quality Ranking (`SCORING_WEIGHTS` in `src/lib/repos.js`)

Eligible repositories are ordered in three tiers:
1. Manual `rank` overrides in `src/data/projectOverrides.js` (lowest number first).
2. GitHub pinned repos (when `GITHUB_TOKEN` is set) and repos with topic `portfolio-featured`.
3. Computed quality score (higher first, tie-break by latest `pushedAt`):
   - `+25` live demo / `homepage` URL
   - `+20` README ≥ 1500 chars (`+10` if ≥ 500 chars)
   - `+15` repository description
   - `+10` ≥ 3 GitHub topics
   - `+up to 15` stars (`3` pts each)
   - `+10` pushed within 30 days (`+6` within 90 days, `+3` within 365 days)
   - `+10` README preview image / screenshot
   - `+10` size ≥ 50 KB
   - `-30` no description and no README; `-15` tiny repo (< 10 KB)
   - Repos scoring below `minScoreThreshold` (`0`) are hidden automatically.

### Setting up Netlify Auto-Redeploy (`.github/workflows/refresh-site.yml`)

1. In Netlify: **Site configuration → Build & deploy → Continuous deployment → Build hooks → Add build hook** (target branch `main`). Copy the webhook URL.
2. In GitHub repo settings: **Settings → Secrets and variables → Actions → New repository secret** named `NETLIFY_BUILD_HOOK` with that webhook URL. The workflow runs every 6 hours, on `push` to `main`, and via manual dispatch.
3. *(Optional)* In Netlify: **Environment variables → Add a variable** named `GITHUB_TOKEN` (a read-only personal access token). This raises the GitHub API build rate limit and enables fetching **pinned repositories** via GraphQL.

## Publishing Checklist

Draft entries (`draft: true`) are visible in `npm run dev` with a **DRAFT** badge so you can preview them locally, and completely hidden from the UI, Command Palette, routes, and `sitemap.xml` in production builds (`npm run build`).

1. **Un-drafting a project, hackathon, or Now-strip item:**
   - Open the relevant file in `src/data/` (`projects.js`, `hackathons.js`, or `now.js`).
   - Fill in every required field (`title`, `description`, `details` for projects; `title` and `project` for hackathons; `title` and `detail` for Now items) and remove any `TODO` text.
   - Remove `draft: true` (or set `draft: false`).
   - If publishing a new project, also add its `/projects/<slug>` URL to `public/sitemap.xml`.
2. **How the `prebuild` guard works:**
   - Running `npm run build` automatically executes `scripts/check-placeholders.js` (`prebuild`).
   - It fails the build if any non-draft entry contains `"TODO"` (case-insensitive) or has an empty required field, or if `public/sitemap.xml` still references a draft project slug.
3. **Adding your resume:**
   - Save your PDF at `public/resume.pdf`.
   - `vite.config.js` checks for `public/resume.pdf` at build time via `__HAS_RESUME__`: when missing, the Hero, Command Palette, and Victory modal show `"RESUME (COMING SOON)"`; when present, they automatically switch to direct download links.

## Easter Eggs (Spoiler-Light)

The site hides a multi-part interactive easter egg system if you look closely:

- Pay attention to how fast—or how little—you move your cursor.
- Some elements remember which sections you've explored or respond to specific times of day.
- Try clicking familiar branding elements repeatedly (the logo or portrait).
- Keep an eye out for subtle markers tucked into corners across sections, a tiny lock, and a hidden dot near the bottom of the page.
- Keyboard power users might stumble across secret `Ctrl+Shift+...` shortcuts.
