import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 'resqtron',
    title: 'ResQTron',
    tagline: 'AI-Powered Emergency Response',
    description: 'An AI-powered intelligent emergency response and ambulance assistance system engineered to minimize medical response latency and provide real-time patient status telemetry.',
    tech: ['Python', 'AI/ML', 'FastAPI', 'Computer Vision'],
    github: 'https://github.com/shreyasadiga82/ResQtron',
    featured: true,
  },
  {
    id: 'agent-os',
    title: 'Agent-OS',
    tagline: 'Autonomous Multi-Agent System',
    description: 'An autonomous agentic system featuring a high-performance FastAPI orchestrator, local Ollama LLM router, ChromaDB vector memory, and a live web telemetry dashboard.',
    tech: ['FastAPI', 'Ollama', 'ChromaDB', 'Python', 'React'],
    github: 'https://github.com/shreyasadiga82',
    featured: true,
  },
  {
    id: 'todo',
    title: 'To-Do List Manager',
    tagline: 'Python CLI Tool',
    description: 'A clean Python-based task management engine with structured priority queues and file persistence.',
    tech: ['Python', 'Data Structures'],
    github: 'https://github.com/shreyasadiga82/todo-list-using-python-',
    featured: false,
  },
  {
    id: 'numguess',
    title: 'Number Guessing Game',
    tagline: 'Algorithm Game',
    description: 'Interactive mathematical logic and binary search guessing algorithm game.',
    tech: ['Python', 'Algorithms'],
    github: 'https://github.com/shreyasadiga82/1.numberguessusing_python',
    featured: false,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-topo"
      style={{
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div style={{ fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8a8a7a', marginBottom: '0.5rem' }}>
            ON TRACK
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase',
            color: '#1a1a18', letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            PROJECTS <span style={{ color: '#d2ff00', WebkitTextStroke: '1px #1a1a18', fontStyle: 'italic' }}>&BUILDS</span>
          </h2>
        </motion.div>

        {/* Featured projects — big cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
          gap: '2rem',
          marginBottom: '3rem',
        }}>
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                background: '#1a1a18',
                padding: 'clamp(2rem, 3vw, 3rem)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {/* Clue for password vault */}
              {i === 0 && (
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  fontFamily: "'Space Grotesk', monospace",
                  fontSize: '0.7rem',
                  color: 'rgba(210, 255, 0, 0.15)',
                  pointerEvents: 'none',
                }}>
                  A
                </div>
              )}
              {/* Topo bg decoration */}
              <div style={{
                position: 'absolute', top: 0, right: 0, width: '200px', height: '200px',
                background: 'radial-gradient(circle at top right, rgba(210,255,0,0.08), transparent 70%)',
                pointerEvents: 'none',
              }} />

              <div style={{
                fontFamily: "'Space Grotesk', monospace", fontSize: '0.65rem',
                textTransform: 'uppercase', letterSpacing: '0.12em',
                color: '#d2ff00', marginBottom: '1rem',
              }}>
                {project.tagline}
              </div>

              <h3 style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 900,
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textTransform: 'uppercase',
                color: '#e8e4df', letterSpacing: '-0.02em', lineHeight: 1.1,
                marginBottom: '1rem',
              }}>
                {project.title}
              </h3>

              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: '0.95rem',
                lineHeight: 1.7, color: '#8a8a7a', marginBottom: '1.5rem',
                maxWidth: '450px',
              }}>
                {project.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    color: '#e8e4df', border: '1px solid rgba(232,228,223,0.15)',
                    padding: '0.3rem 0.8rem',
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                  fontSize: '0.85rem', textTransform: 'uppercase',
                  letterSpacing: '0.05em', color: '#d2ff00',
                  textDecoration: 'none', transition: 'opacity 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <FaGithub style={{ fontSize: '1.1rem' }} /> VIEW SOURCE →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Smaller projects */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.5rem',
        }}>
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.a
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                display: 'block',
                border: '1px solid rgba(26,26,24,0.12)',
                padding: '2rem',
                textDecoration: 'none',
                transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
                background: 'rgba(232,228,223,0.5)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1a1a18'; e.currentTarget.style.color = '#e8e4df'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(232,228,223,0.5)'; e.currentTarget.style.color = '#1a1a18'; }}
            >
              <div style={{
                fontFamily: "'Space Grotesk', monospace", fontSize: '0.6rem',
                textTransform: 'uppercase', letterSpacing: '0.12em',
                color: '#8a8a7a', marginBottom: '0.75rem',
              }}>
                {project.tagline}
              </div>
              <h4 style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                fontSize: '1.2rem', textTransform: 'uppercase',
                letterSpacing: '-0.01em', marginBottom: '0.5rem',
              }}>
                {project.title}
              </h4>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: '0.85rem',
                lineHeight: 1.6, color: 'inherit', opacity: 0.6,
              }}>
                {project.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
