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

## Easter Eggs (Spoiler-Light)

The site hides a multi-part interactive easter egg system if you look closely:

- Pay attention to how fast—or how little—you move your cursor.
- Some elements remember which sections you've explored or respond to specific times of day.
- Try clicking familiar branding elements repeatedly (the logo or portrait).
- Keep an eye out for subtle markers tucked into corners across sections, a tiny lock, and a hidden dot near the bottom of the page.
- Keyboard power users might stumble across secret `Ctrl+Shift+...` shortcuts.
