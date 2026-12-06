import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaCheckCircle, FaCopy } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const contacts = [
  { icon: FaGithub, label: 'GITHUB', value: 'github.com/shreyasadiga82', href: PROFILE.githubUrl },
  { icon: FaLinkedin, label: 'LINKEDIN', value: 'linkedin.com/in/shreyas-adiga', href: PROFILE.linkedinUrl },
  { icon: FaEnvelope, label: 'EMAIL', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: FaPhone, label: 'PHONE', value: PROFILE.phone, href: PROFILE.phoneHref },
];

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botField: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': formState.botField,
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (!res.ok) {
        throw new Error(`Form endpoint returned ${res.status}`);
      }

      setStatus('success');
      setFormState({ name: '', email: '', message: '', botField: '' });
    } catch {
      setStatus('error');
      setErrorMsg(
        `Could not submit form from this environment. You can email ${PROFILE.email} directly.`
      );
    }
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

            <div className="contact-copy-row">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-outline-light"
              >
                <FaCopy aria-hidden="true" />
                <span>COPY EMAIL</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {status === 'success' ? (
              <div
                role="status"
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
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted-on-dark)', marginBottom: '1.25rem' }}>
                  Thank you! Shreyas will respond to your message shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn btn-outline-light"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="contact-form"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don&apos;t fill this out:{' '}
                    <input
                      name="bot-field"
                      value={formState.botField}
                      onChange={(e) => setFormState({ ...formState, botField: e.target.value })}
                    />
                  </label>
                </p>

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

                {status === 'error' && errorMsg && (
                  <div role="alert" className="form-status form-status--error">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn-lime"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE ↗'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {copiedToast && (
        <div role="status" aria-live="polite" className="toast-banner">
          Copied {PROFILE.email} to clipboard!
        </div>
      )}
    </section>
  );
};

export default Contact;
