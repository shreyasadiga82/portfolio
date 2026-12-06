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

### Setting up Direct Contact Email (SMTP via Netlify Function)

Contact form submissions post to `/api/contact` (`netlify/functions/contact.mjs`), which sends messages directly to `shreyasadiga82@gmail.com` using Nodemailer + Gmail SMTP with `Reply-To` set to the sender's email:

1. Enable **2-Step Verification** on your Google account and generate a 16-character **App Password** under Google Account → Security → App passwords.
2. In Netlify: **Site configuration → Environment variables → Add a variable**:
   - `SMTP_USER`: `shreyasadiga82@gmail.com`
   - `SMTP_PASS`: your 16-character Gmail App Password
   - *(Optional)* `CONTACT_TO_EMAIL`: `shreyasadiga82@gmail.com`

## Publishing Checklist

1. **Publishing or enriching a GitHub project:**
   - Every public, non-fork, non-archived GitHub repository of `shreyasadiga82` syncs automatically (unless listed in `hiddenRepos` in `src/data/projectsConfig.js`, tagged `no-portfolio` on GitHub, or below `minScoreThreshold`).
   - Optionally add curated `title`, `tagline`, `category`, `role`, `rank`, `demo`, `screenshot`, or `details` (`problem`, `built`, `architecture`, `learned`) in `src/data/projectOverrides.js` keyed by exact GitHub repo name.
2. **Un-drafting hackathons or Now-strip items:**
   - Open `src/data/hackathons.js` or `src/data/now.js`, fill in every required field, remove any `TODO` text, and set `draft: false` (or remove `draft: true`). Draft entries are hidden by default and only previewed in `npm run dev` with `?drafts=1` (showing a **DRAFT** badge).
3. **How the `prebuild` pipeline works:**
   - Running `npm run build` executes `fetch-repos.mjs` (refreshes `src/data/generated/repos.json` and `public/sitemap.xml`), `check-placeholders.js` (fails if any published entry contains `"TODO"` or missing required fields), and `generate-resume.mjs` (generates `public/resume.pdf` or copies `public/resume-custom.pdf`).
4. **Replacing the auto-generated resume:**
   - Save your own PDF at `public/resume-custom.pdf`. During `prebuild`, `scripts/generate-resume.mjs` automatically copies it to `public/resume.pdf` instead of generating one.

## Easter Eggs (Spoiler-Light)

The site hides a multi-part interactive easter egg system if you look closely:

- Pay attention to how fast—or how little—you move your cursor.
- Some elements remember which sections you've explored or respond to specific times of day.
- Try clicking familiar branding elements repeatedly (the logo or portrait).
- Keep an eye out for subtle markers tucked into corners across sections, a tiny lock, and a hidden dot near the bottom of the page.
- Keyboard power users might stumble across secret `Ctrl+Shift+...` shortcuts.
