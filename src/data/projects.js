// TODO(shreyas): Fill in all TODO fields below with real descriptions, tech stacks, roles, status, GitHub URLs, live demo URLs, and screenshots.
// Never invent metrics, dates, or demo links; leave empty string '' or null if not yet available.

export const PROJECTS = [
  {
    slug: 'resqtron',
    title: 'ResQTron',
    category: 'AI-ML',
    tagline: 'AI-Powered Emergency Response',
    description:
      'An AI-powered intelligent emergency response and ambulance assistance system engineered to minimize medical response latency and provide real-time patient status telemetry.',
    tech: ['Python', 'AI/ML', 'FastAPI', 'Computer Vision'],
    role: 'Developer', // TODO(shreyas): Refine your exact role/contributions
    status: 'Active', // TODO(shreyas): Confirm status (Active / Prototype / Completed)
    github: 'https://github.com/shreyasadiga82/ResQtron',
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path in /public/projects/
    featured: true,
    details: {
      problem:
        'Emergency medical dispatch and ambulance coordination suffer from communication delays and lack of real-time patient telemetry en route.', // TODO(shreyas): Expand with exact problem statement
      built:
        'An intelligent emergency response and ambulance assistance backend paired with computer vision modules and real-time status telemetry.', // TODO(shreyas): Add specific modules/endpoints you built
      architecture:
        'FastAPI service layer orchestrating Python AI/ML inference and computer vision pipelines to stream patient status telemetry.', // TODO(shreyas): Add architecture details
      learned:
        'Designing low-latency FastAPI endpoints and integrating real-time vision inference under hackathon time constraints.', // TODO(shreyas): Replace with your personal key takeaways
    },
  },
  {
    slug: 'agent-os',
    title: 'Agent-OS',
    category: 'AI-ML',
    tagline: 'Autonomous Multi-Agent System',
    description:
      'An autonomous agentic system featuring a high-performance FastAPI orchestrator, local Ollama LLM router, ChromaDB vector memory, and a live web telemetry dashboard.',
    tech: ['FastAPI', 'Ollama', 'ChromaDB', 'Python', 'React'],
    role: 'Creator & Architect', // TODO(shreyas): Confirm role
    status: 'In Progress',
    github: 'https://github.com/shreyasadiga82', // TODO(shreyas): Replace with exact Agent-OS repo URL
    demo: '', // TODO(shreyas): Add live demo URL if applicable
    screenshot: '', // TODO(shreyas): Add screenshot path in /public/projects/
    featured: true,
    details: {
      problem:
        'Coordinating multiple local LLM agents with persistent memory and observable execution without relying on cloud APIs.', // TODO(shreyas): Expand problem statement
      built:
        'A FastAPI multi-agent orchestrator, local Ollama model router, ChromaDB semantic vector memory, and a React live telemetry dashboard.', // TODO(shreyas): Add specific capabilities built
      architecture:
        'React telemetry UI communicates with a FastAPI orchestrator that dispatches tasks through a local Ollama LLM router backed by ChromaDB embeddings.', // TODO(shreyas): Add architecture diagram/notes
      learned:
        'Local LLM routing trade-offs, vector memory retrieval design with ChromaDB, and live agent state telemetry.', // TODO(shreyas): Replace with your key takeaways
    },
  },
  {
    slug: 'campusshare',
    title: 'CampusShare',
    category: 'Full-stack',
    tagline: 'Credit-based campus resource sharing platform',
    description: '', // TODO(shreyas): Add 1–2 sentence summary of CampusShare
    tech: ['Full-stack'], // TODO(shreyas): Add exact tech stack used
    role: '', // TODO(shreyas): Add your role
    status: 'In Progress', // TODO(shreyas): Confirm status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem CampusShare solves
      built: '', // TODO(shreyas): Describe what you built
      architecture: '', // TODO(shreyas): Describe how the credit system & backend work
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'astra-ai',
    title: 'AstraAi',
    category: 'AI-ML',
    tagline: 'Voice AI backend with local LLM inference',
    description: '', // TODO(shreyas): Add 1–2 sentence summary of AstraAi
    tech: ['Python', 'Ollama'], // TODO(shreyas): Add exact tech stack (STT, TTS, framework, etc.)
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if applicable
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem AstraAi addresses
      built: '', // TODO(shreyas): Describe the voice AI backend & local inference flow
      architecture: '', // TODO(shreyas): Describe audio-to-LLM-to-voice architecture
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'campus-marketplace',
    title: 'Campus Marketplace',
    category: 'Full-stack',
    tagline: 'Student buy/sell platform',
    description: '', // TODO(shreyas): Add 1–2 sentence summary of Campus Marketplace
    tech: ['Full-stack'], // TODO(shreyas): Add exact tech stack
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem
      built: '', // TODO(shreyas): Describe what you built
      architecture: '', // TODO(shreyas): Describe architecture
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'klicksy',
    title: 'KLiCKsy',
    category: 'Tools',
    tagline: 'In-browser everyday conversion tools site (no backend)',
    description: '', // TODO(shreyas): Add 1–2 sentence summary of KLiCKsy
    tech: ['HTML', 'CSS', 'JavaScript'], // TODO(shreyas): Confirm exact frontend stack
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem
      built: '', // TODO(shreyas): List the conversion tools built
      architecture: '100% client-side execution in the browser with zero backend dependencies.', // TODO(shreyas): Expand client-side architecture notes
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'academy-x',
    title: 'Academy X Website',
    category: 'Full-stack',
    tagline: 'Educational web platform', // TODO(shreyas): Refine tagline
    description: '', // TODO(shreyas): Add 1–2 sentence summary of Academy X website
    tech: ['HTML', 'CSS', 'JavaScript'], // TODO(shreyas): Add exact tech stack
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem
      built: '', // TODO(shreyas): Describe what you built
      architecture: '', // TODO(shreyas): Describe architecture
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'smart-face-attendance',
    title: 'Smart Face Recognition Attendance System',
    category: 'AI-ML',
    tagline: 'Automated vision-based attendance tracking',
    description: '', // TODO(shreyas): Add 1–2 sentence summary
    tech: ['Python', 'Computer Vision'], // TODO(shreyas): Add exact libraries (OpenCV, face_recognition, etc.)
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if applicable
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem
      built: '', // TODO(shreyas): Describe what you built
      architecture: '', // TODO(shreyas): Describe detection/recognition & logging flow
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
  {
    slug: 'subscription-management',
    title: 'Subscription Management System',
    category: 'Full-stack',
    tagline: 'Recurring subscription tracking & management',
    description: '', // TODO(shreyas): Add 1–2 sentence summary
    tech: ['REST APIs'], // TODO(shreyas): Add exact tech stack
    role: '', // TODO(shreyas): Add your role
    status: '', // TODO(shreyas): Add status
    github: '', // TODO(shreyas): Add GitHub repository URL
    demo: '', // TODO(shreyas): Add live demo URL if deployed
    screenshot: '', // TODO(shreyas): Add screenshot path
    featured: false,
    details: {
      problem: '', // TODO(shreyas): Describe the problem
      built: '', // TODO(shreyas): Describe what you built
      architecture: '', // TODO(shreyas): Describe architecture
      learned: '', // TODO(shreyas): Add what you learned
    },
  },
];

export const EARLY_PROJECTS = [
  {
    slug: 'number-guessing-game',
    title: 'Number Guessing Game',
    tagline: 'Early logic & CLI/web exercise',
    tech: ['Python / JS'], // TODO(shreyas): Confirm exact language
    github: '', // TODO(shreyas): Add repo URL if public
  },
  {
    slug: 'todo-list-manager',
    title: 'To-Do List Manager',
    tagline: 'Early CRUD & state management build',
    tech: ['JavaScript'], // TODO(shreyas): Confirm exact language/stack
    github: '', // TODO(shreyas): Add repo URL if public
  },
];

export const PROJECT_CATEGORIES = ['All', 'AI-ML', 'Full-stack', 'Hardware', 'Tools'];
