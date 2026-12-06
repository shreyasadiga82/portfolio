import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main id="main-content" className="bg-topo full-svh notfound-page">
      <div className="section-kicker">ERROR 404 // OFF TRACK</div>
      <h1
        className="section-title"
        style={{ fontSize: 'clamp(3rem, 10vw, 6.5rem)', marginBottom: '0.75rem' }}
      >
        ROUTE <span className="section-title-stroke">NOT FOUND</span>
      </h1>
      <p
        style={{
          maxWidth: '46ch',
          color: 'var(--text-body)',
          marginBottom: '2rem',
          fontSize: '1rem',
        }}
      >
        Looks like you took an undocumented chicane. Head back to the main grid to explore
        projects, skills, and builds.
      </p>
      <Link to="/" className="btn btn-lime">
        BACK TO HOME ↗
      </Link>
    </main>
  );
};

export default NotFound;
