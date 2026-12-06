// Optional curated enrichments keyed by EXACT GitHub repository name.
// These ONLY enrich repos that actually exist on GitHub (never inject standalone entries).

export const PROJECT_OVERRIDES = {
  ResQtron: {
    title: 'ResQTron',
    tagline: 'AI Emergency Ambulance Response Platform',
    category: 'AI-ML',
    role: 'Developer',
    rank: 1,
    demo: 'https://resqtron.surge.sh',
    description:
      'Built and deployed a live AI emergency ambulance response platform (resqtron.surge.sh) for Vishwakarma\'26, minimizing response latency and streaming patient status telemetry.',
    details: {
      problem:
        'Emergency medical dispatch and ambulance coordination suffer from communication delays and lack of real-time patient telemetry en route.',
      built:
        'Built and deployed a live emergency-response platform (resqtron.surge.sh); produced the pitch deck and project write-ups.',
      architecture:
        'Web frontend paired with an intelligent emergency response and ambulance assistance telemetry backend.',
      learned:
        'Shipping and deploying a live emergency-response web prototype under hackathon time constraints.',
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
  laplink: {
    title: 'LapLink',
    tagline: 'Private Remote Laptop Access',
    category: 'Tools',
    description:
      'Custom-built system to control a laptop remotely from a phone or tablet over mobile data using WebRTC and GPU-accelerated H.264 (NVIDIA NVENC) via GStreamer, with no third-party remote-desktop or VPN software.',
    details: {
      problem:
        'Accessing a Windows laptop remotely over mobile data without relying on third-party remote-desktop services or VPN overhead.',
      built:
        'Custom-built remote control system streaming low-latency, high-FPS video and input directly between owner devices.',
      architecture:
        'WebRTC media transport paired with GPU-accelerated H.264 encoding (NVIDIA NVENC) via GStreamer.',
      learned:
        'Low-latency WebRTC signaling, GStreamer hardware-accelerated encoding pipelines, and private device-to-device streaming.',
    },
  },
  campus_e_marketplace: {
    title: 'Campus e-Marketplace',
    category: 'Full-stack',
  },
  smart_attendance: {
    title: 'Smart Face Recognition Attendance System',
    tagline: 'Biometric PWA & Raspberry Pi Attendance',
    category: 'AI-ML',
    description:
      'Mobile-friendly PWA with face recognition (OpenCV / deep learning), FastAPI backend, SQLite, Raspberry Pi hardware integration, and WhatsApp/email notifications.',
    details: {
      problem:
        'Manual classroom attendance is slow and error-prone without automated identity verification.',
      built:
        'Mobile-friendly PWA with face recognition, Raspberry Pi hardware integration, SQLite storage, and WhatsApp/email notifications.',
      architecture:
        'FastAPI backend with WebSocket streaming and OpenCV face recognition connected to a React PWA and Raspberry Pi 3 hardware.',
      learned:
        'Integrating edge hardware (Raspberry Pi) with real-time computer vision and automated notification delivery.',
    },
  },
  NebulaRelay: {
    title: 'NebulaRelay: Drift Core',
    tagline: '2D Space Courier Game (Unity 6)',
    category: 'Tools',
    description:
      'Zero-gravity 2D sci-fi courier game built in Unity 6 (C#, URP 2D) featuring 10 sectors, 40 missions, 4 difficulty modes, checkpoint gates, asteroid hazards, soft-docking, and an automated test suite (48/48 passing).',
    details: {
      problem:
        'Designing responsive zero-gravity physics and repeatable mission structure in a 2D space courier simulator.',
      built:
        'Zero-gravity 2D courier game in Unity 6 across 10 sectors, 40 missions, and 4 difficulty modes with an automated test suite (48/48 passing).',
      architecture:
        'Unity 6 LTS with URP 2D rendering and modular C# physics, mission progression, and automated test suites.',
      learned:
        '2D orbital physics tuning, URP rendering in Unity 6, and maintaining automated gameplay test coverage.',
    },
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
