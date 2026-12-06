import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaCheckCircle } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const contacts = [
  { icon: FaGithub, label: 'GITHUB', value: 'github.com/shreyasadiga82', href: PROFILE.githubUrl },
  { icon: FaLinkedin, label: 'LINKEDIN', value: 'linkedin.com/in/shreyas-adiga', href: PROFILE.linkedinUrl },
  { icon: FaEnvelope, label: 'EMAIL', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: FaPhone, label: 'PHONE', value: PROFILE.phone, href: PROFILE.phoneHref },
];

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section section--dark">
      <div className="bg-topo-dark" aria-hidden="true" />

      <div className="section-inner">
        <div className="vault-clue" style={{ top: '12px', right: '12px' }}>
          42
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">06 — CONTACT</div>
            <h2 className="section-title">
              LET&apos;S <span className="section-title-accent">CONNECT</span>
            </h2>
          </div>
          <div className="availability-badge">
            <span className="availability-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-links">
              {contacts.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="contact-card"
                  >
                    <Icon
                      aria-hidden="true"
                      style={{ fontSize: '1.25rem', color: 'var(--lime)', flexShrink: 0 }}
                    />
                    <div>
                      <div className="contact-card-label">{c.label}</div>
                      <div className="contact-card-value">{c.value}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {submitted ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '3rem 2rem',
                  textAlign: 'center',
                  border: '1px solid rgba(210, 255, 0, 0.35)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <FaCheckCircle
                  aria-hidden="true"
                  style={{ fontSize: '2.5rem', color: 'var(--lime)', marginBottom: '1rem' }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: '1.4rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-on-dark)',
                    marginBottom: '0.5rem',
                  }}
                >
                  MESSAGE SENT
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted-on-dark)' }}>
                  Thank you! Shreyas will respond to your message shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div>
                  <label htmlFor="contact-name" className="form-label">
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="form-label">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="form-label">
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="form-input form-textarea"
                  />
                </div>
                <button type="submit" className="btn btn-lime" style={{ alignSelf: 'flex-start' }}>
                  SEND MESSAGE ↗
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
