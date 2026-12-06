import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useRepos } from '../hooks/useRepos';
import ProjectCard from './ProjectCard';

const CATEGORY_ORDER = ['All', 'AI-ML', 'Full-stack', 'Hardware', 'Tools'];

const Projects = () => {
  const { repos, refreshingSlugs } = useRepos({ liveRefresh: true });
  const [activeCategory, setActiveCategory] = useState('All');

  const availableCategories = useMemo(() => {
    const present = new Set(repos.map((r) => r.category));
    return CATEGORY_ORDER.filter((cat) => cat === 'All' || present.has(cat));
  }, [repos]);

  const effectiveCategory = availableCategories.includes(activeCategory) ? activeCategory : 'All';

  const filtered =
    effectiveCategory === 'All'
      ? repos
      : repos.filter((p) => p.category === effectiveCategory);

  return (
    <section id="projects" className="bg-topo section">
      <div className="section-inner section-inner--wide">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">03 — PROJECTS &amp; BUILDS</div>
            <h2 className="section-title">
              PROJECTS <span className="section-title-stroke">&amp; CASE STUDIES</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Auto-synced from GitHub and ranked by documentation, scope, and activity.
          </p>
        </motion.div>

        <div className="projects-filter-bar" role="group" aria-label="Filter projects by category">
          {availableCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={effectiveCategory === category}
              className={`filter-pill${effectiveCategory === category ? ' filter-pill--active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              isRefreshing={refreshingSlugs.has(project.slug)}
              showVaultClue={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
