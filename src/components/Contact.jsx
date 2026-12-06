import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaCheckCircle, FaCopy } from 'react-icons/fa';
import { PROFILE, getGmailComposeUrl } from '../data/profile';

const contacts = [
  { icon: FaGithub, label: 'GITHUB', value: 'github.com/shreyasadiga82', href: PROFILE.githubUrl },
  { icon: FaLinkedin, label: 'LINKEDIN', value: 'linkedin.com/in/shreyas-adiga', href: PROFILE.linkedinUrl },
  { icon: FaEnvelope, label: 'EMAIL', value: PROFILE.email, href: PROFILE.gmailComposeUrl },
  { icon: FaPhone, label: 'PHONE', value: PROFILE.phone, href: PROFILE.phoneHref },
];

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botField: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      window.open(PROFILE.gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const buildGmailFallbackHref = () => {
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    const subject = name ? `[Portfolio] Message from ${name}` : '[Portfolio] Hello Shreyas';
    const body = [
      name ? `Name: ${name}` : '',
      email ? `Email: ${email}` : '',
      '',
      message,
    ]
      .filter((line, idx) => line !== '' || idx === 2)
      .join('\n');
    return getGmailComposeUrl({ subject, body });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setShowMailtoFallback(false);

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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botField: formState.botField,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Email endpoint returned ${res.status}`);
      }

      setStatus('success');
      setFormState({ name: '', email: '', message: '', botField: '' });
    } catch (err) {
      setStatus('error');
      setShowMailtoFallback(true);
      setErrorMsg(
        err?.message && !err.message.includes('returned 404')
          ? `${err.message} You can also email ${PROFILE.email} directly.`
          : `Email server is unavailable in this environment. You can send directly via your mail app or copy ${PROFILE.email}.`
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
                  Delivered to {PROFILE.email}. Shreyas will respond to your message shortly.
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
                onSubmit={handleSubmit}
                noValidate
                className="contact-form"
              >
                <p hidden>
                  <label>
                    Don&apos;t fill this out:{' '}
                    <input
                      name="bot-field"
                      tabIndex={-1}
                      autoComplete="off"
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
                    <p>{errorMsg}</p>
                    {showMailtoFallback && (
                      <a
                        href={buildGmailFallbackHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light"
                        style={{ marginTop: '0.75rem', minHeight: '40px' }}
                      >
                        OPEN IN GMAIL ↗
                      </a>
                    )}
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
