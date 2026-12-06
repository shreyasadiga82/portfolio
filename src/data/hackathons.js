// Hackathons & Events data.
// Entries with `draft: true` are hidden in production builds (`npm run build`) and previewed with a DRAFT badge in dev (`npm run dev`).

export const HACKATHONS = [
  {
    id: 'vishwakarma-26',
    title: "Vishwakarma '26",
    date: 'APRIL 2026',
    venue: 'Cambridge Institute of Technology',
    team: 'Team "The Hack Stackers"',
    project: 'ResQTron — AI Emergency Ambulance Response Platform',
    projectSlug: 'resqtron',
    stack: 'Python, AI/ML, Real-Time Telemetry',
    draft: false,
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026',
    date: '2026',
    venue: 'PS 26100 (Ministry of Petroleum & Natural Gas)',
    team: 'Team of 6',
    project:
      'GeM Bid Compliance Verification Platform — AI-powered procurement verification; owned EPFO & ESIC verification across 5 RBAC levels with decoupled time-bound token portal',
    stack: 'FastAPI, React, TypeScript',
    draft: false,
  },
  {
    id: 'msruas-2025',
    title: 'MSRUAS Tech Hackathon 2025',
    date: 'NOVEMBER 2025',
    venue: 'M.S. Ramaiah University of Applied Sciences',
    team: 'Team "ideaX"',
    project: 'College event management system with real-time notifications and scheduling',
    stack: 'HTML, CSS, JavaScript, React, Firebase, SMS API',
    draft: false,
  },
  {
    id: 'codehack-2026',
    title: 'CodeHack India 2026',
    date: '28–30 OCTOBER 2026',
    venue: '', // TODO(shreyas): Add venue/location
    team: 'Team PLOT TWIST',
    project: '', // TODO(shreyas): Add project built
    stack: '', // TODO(shreyas): Add tech stack used
    draft: true,
  },
  {
    id: 'broadridge-hackathon',
    title: 'MSRUAS x Broadridge Hackathon',
    date: '', // TODO(shreyas): Add date
    venue: 'M.S. Ramaiah University of Applied Sciences',
    team: '', // TODO(shreyas): Add team name
    project: '', // TODO(shreyas): Add project built
    stack: '', // TODO(shreyas): Add tech stack
    draft: true,
  },
  {
    id: 'cusatx-odoo',
    title: 'CUSATX x Odoo Hackathon',
    date: '', // TODO(shreyas): Add date
    venue: '', // TODO(shreyas): Add venue
    team: '', // TODO(shreyas): Add team name
    project: '', // TODO(shreyas): Add project built
    stack: '', // TODO(shreyas): Add tech stack
    draft: true,
  },
  {
    id: 'pravrutti-2',
    title: 'Pravrutti 2.0 Respawn 2D Game Jam',
    date: '', // TODO(shreyas): Add date
    venue: 'M.S. Ramaiah University of Applied Sciences',
    team: '', // TODO(shreyas): Add team name
    project: '', // TODO(shreyas): Add game built
    stack: '', // TODO(shreyas): Add engine/tech
    draft: true,
  },
];

// Compact summary list for the resume PDF Hackathons section
export const RESUME_HACKATHONS = [
  "Vishwakarma'26: built ResQTron, an AI emergency ambulance response platform",
  'Smart India Hackathon 2026: GeM Bid Compliance Verification Platform (PS 26100)',
  'MSRUAS x Broadridge Hackathon',
  'CUSATX x Odoo Hackathon',
  'CodeHack',
  'Pravrutti 2.0 Respawn 2D game jam (MSRUAS)',
];
