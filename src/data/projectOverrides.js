// Optional curated enrichments keyed by EXACT GitHub repository name.
// These ONLY enrich repos that actually exist on GitHub (never inject standalone entries).

export const PROJECT_OVERRIDES = {
  ResQtron: {
    title: 'ResQTron',
    tagline: 'AI-Powered Emergency Response',
    category: 'AI-ML',
    role: 'Developer',
    rank: 1,
    description:
      'An AI-powered intelligent emergency response and ambulance assistance system engineered to minimize medical response latency and provide real-time patient status telemetry.',
    details: {
      problem:
        'Emergency medical dispatch and ambulance coordination suffer from communication delays and lack of real-time patient telemetry en route.',
      built:
        'An intelligent emergency response and ambulance assistance backend paired with computer vision modules and real-time status telemetry.',
      architecture:
        'FastAPI service layer orchestrating Python AI/ML inference and computer vision pipelines to stream patient status telemetry.',
      learned:
        'Designing low-latency FastAPI endpoints and integrating real-time vision inference under hackathon time constraints.',
    },
  },
  'Agent-OS': {
    title: 'Agent-OS',
    tagline: 'Autonomous Multi-Agent System',
    category: 'AI-ML',
    role: 'Creator & Architect',
    rank: 2,
    description:
      'An autonomous agentic system featuring a high-performance FastAPI orchestrator, local Ollama LLM router, ChromaDB vector memory, and a live web telemetry dashboard.',
    details: {
      problem:
        'Coordinating multiple local LLM agents with persistent memory and observable execution without relying on cloud APIs.',
      built:
        'A FastAPI multi-agent orchestrator, local Ollama model router, ChromaDB semantic vector memory, and a React live telemetry dashboard.',
      architecture:
        'React telemetry UI communicates with a FastAPI orchestrator that dispatches tasks through a local Ollama LLM router backed by ChromaDB embeddings.',
      learned:
        'Local LLM routing trade-offs, vector memory retrieval design with ChromaDB, and live agent state telemetry.',
    },
  },
  campus_e_marketplace: {
    title: 'Campus e-Marketplace',
    category: 'Full-stack',
  },
  smart_attendance: {
    title: 'Smart Attendance System',
    category: 'AI-ML',
  },
  NebulaRelay: {
    title: 'Nebula Relay: The Last Signal',
    category: 'Tools',
  },
  laplink: {
    title: 'LapLink',
    category: 'Tools',
  },
  'todo-list-using-python-': {
    title: 'CLI To-Do List Manager',
    category: 'Tools',
  },
  '1.numberguessusing_python': {
    title: 'Number Guessing Game',
    category: 'Tools',
  },
};
