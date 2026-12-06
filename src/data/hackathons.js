// Data file for Hackathons & Events.
// Entries with `draft: true` are hidden in production builds (`npm run build`) and previewed with a DRAFT badge in dev (`npm run dev`).

export const HACKATHONS = [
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
    id: 'sih-2026',
    title: 'Smart India Hackathon (SIH) 2026',
    date: '2026', // TODO(shreyas): Add month/date if applicable
    venue: '', // TODO(shreyas): Add venue / internal round details
    team: '', // TODO(shreyas): Add team name
    project: '', // TODO(shreyas): Add problem statement / project built
    stack: '', // TODO(shreyas): Add tech stack used
    draft: true,
  },
  {
    id: 'devhack-3',
    title: 'DevHack 3.0',
    date: '', // TODO(shreyas): Add date
    venue: '', // TODO(shreyas): Add venue
    team: '', // TODO(shreyas): Add team name
    project: '', // TODO(shreyas): Add project built
    stack: '', // TODO(shreyas): Add tech stack used
    draft: true,
  },
  {
    id: 'vishwakarma-26',
    title: "Vishwakarma '26",
    date: 'APRIL 2026',
    venue: 'Cambridge Institute of Technology',
    team: 'Team "The Hack Stackers"',
    project: 'ResQTron — AI Emergency Response System',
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
];
