// Data file for Now strip.
// Entries with `draft: true` are hidden in production builds (`npm run build`) and previewed with a DRAFT badge in dev (`npm run dev`).

export const NOW_ITEMS = [
  {
    label: 'BUILDING',
    title: 'Agent-OS & Campus Projects',
    detail:
      'Iterating on local multi-agent orchestration (FastAPI + Ollama + ChromaDB) and full-stack campus utilities.', // TODO(shreyas): Update with what you're actively shipping this month
    draft: true,
  },
  {
    label: 'LEARNING',
    title: 'Applied AI/ML Systems',
    detail:
      'Deepening vector retrieval, local LLM inference workflows, and computer vision pipelines.', // TODO(shreyas): Update with current courses/topics
    draft: true,
  },
  {
    label: 'LOOKING FOR',
    title: 'AI/ML & Full-Stack Internships',
    detail:
      '2nd-year B.Tech AI/ML student (MSRUAS, 2025–2029) open to hands-on engineering internships.',
    draft: false,
  },
];
