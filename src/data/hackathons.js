// Hackathons & Events data.
// Draft entries (`draft: true`) are hidden everywhere by default (even in dev) and only shown in dev with `?drafts=1`.

export const HACKATHONS = [
  {
    id: 'codehack-2026',
    title: 'CodeHack India 2026',
    date: '28–30 October 2026',
    organiser: 'WeCodeCoders',
    team: 'PLOT TWIST',
    project:
      'Utilix (CampusShare), a campus resource-sharing platform with credit-based fair allocation, approvals, check-in/out and audit history for shared equipment and spaces',
    role: 'AI/ML',
    outcome: 'Certificate of participation',
    draft: false,
  },
  {
    id: 'pravrutti-2',
    title: 'Pravrutti 2.0: Respawn 2D Game Jam',
    venue: 'M.S. Ramaiah University of Applied Sciences (MSRUAS tech fest)',
    project:
      'Nebula Relay: The Last Signal, a 2D sci-fi space physics game (inertia-based drone, trajectory aiming, orbital rings, relays)',
    projectSlug: 'nebularelay',
    stack: 'Unity',
    includeRepoLanguages: true,
    draft: false,
  },
  {
    id: 'devhack-3',
    title: 'DevHack 3.0',
    venue: 'Dayananda Sagar University',
    track: 'Agentic AI',
    project:
      'Agent-OS, an agentic system with local Ollama inference, a command sandbox, a diagnostics daemon, ChromaDB memory/RAG and a web dashboard',
    role: 'Orchestrator and model router',
    draft: false,
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon (SIH) 2026',
    date: 'September 2026 (internal round)',
    team: 'Ctrl+Zzz',
    project:
      'AI-Powered Integrated Bid Compliance Verification Platform for GeM Procurement (Problem Statement 26100)',
    role: 'Built EPFO and ESIC verification',
    draft: false,
  },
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
