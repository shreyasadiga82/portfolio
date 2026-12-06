import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub, FaCheckCircle } from 'react-icons/fa';

const contacts = [
  { icon: FaGithub, label: 'GITHUB', value: 'github.com/shreyasadiga82', href: 'https://github.com/shreyasadiga82' },
  { icon: FaLinkedin, label: 'LINKEDIN', value: 'linkedin.com/in/shreyas-adiga', href: 'https://linkedin.com/in/shreyas-adiga-2b5345384' },
  { icon: FaEnvelope, label: 'EMAIL', value: 'shreyasadiga82@gmail.com', href: 'mailto:shreyasadiga82@gmail.com' },
  { icon: FaPhone, label: 'PHONE', value: '+91 90195 62089', href: 'tel:+919019562089' },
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
    <section
      id="contact"
      style={{
        background: '#1a1a18',
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      {/* Topo bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='800' height='800' viewBox='0 0 800 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23333320' stroke-width='1' opacity='0.3'%3E%3Cpath d='M400 100 Q500 150 450 250 Q400 350 300 300 Q200 250 250 150 Q300 50 400 100Z'/%3E%3Cpath d='M400 0 Q600 90 510 310 Q420 530 220 440 Q20 350 110 130 Q200 -90 400 0Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '800px 800px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Clue for password vault */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          fontFamily: "'Space Grotesk', monospace",
          fontSize: '0.7rem',
          color: 'rgba(210, 255, 0, 0.15)',
          pointerEvents: 'none',
        }}>
          42
        </div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div style={{ fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8a8a7a', marginBottom: '0.5rem' }}>
            GET IN TOUCH
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase',
            color: '#e8e4df', letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            BUSINESS <span style={{ color: '#d2ff00', fontStyle: 'italic' }}>ENQUIRIES</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'start',
        }}>
          {/* Left — Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contacts.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1.25rem',
                      padding: '1.25rem 1.5rem',
                      border: '1px solid rgba(232,228,223,0.1)',
                      textDecoration: 'none',
                      transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#d2ff00'; e.currentTarget.style.paddingLeft = '2rem'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(232,228,223,0.1)'; e.currentTarget.style.paddingLeft = '1.5rem'; }}
                  >
                    <Icon style={{ fontSize: '1.3rem', color: '#d2ff00', flexShrink: 0 }} />
                    <div>
                      <div style={{
                        fontFamily: "'Space Grotesk', monospace", fontSize: '0.6rem',
                        textTransform: 'uppercase', letterSpacing: '0.12em', color: '#8a8a7a',
                        marginBottom: '0.15rem',
                      }}>
                        {c.label}
                      </div>
                      <div style={{
                        fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                        fontSize: '0.95rem', color: '#e8e4df',
                      }}>
                        {c.value}
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', padding: '4rem 2rem', textAlign: 'center',
                  border: '1px solid rgba(210,255,0,0.3)',
                }}
              >
                <FaCheckCircle style={{ fontSize: '3rem', color: '#d2ff00', marginBottom: '1.5rem' }} />
                <h3 style={{
                  fontFamily: "'Outfit', sans-serif", fontWeight: 900,
                  fontSize: '1.5rem', textTransform: 'uppercase', color: '#e8e4df',
                  marginBottom: '0.5rem',
                }}>
                  MESSAGE SENT
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '0.9rem',
                  color: '#8a8a7a', maxWidth: '300px',
                }}>
                  Thank you! Shreyas will respond to your message shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{
                    display: 'block', fontFamily: "'Space Grotesk', monospace",
                    fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em',
                    color: '#8a8a7a', marginBottom: '0.5rem',
                  }}>
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState({ ...formState, name: e.target.value })}
                    style={{
                      width: '100%', padding: '0.85rem 1rem',
                      background: 'transparent', border: '1px solid rgba(232,228,223,0.15)',
                      color: '#e8e4df', fontFamily: "'Inter', sans-serif", fontSize: '0.95rem',
                      outline: 'none', transition: 'border-color 0.3s',
                    }}
                    onFocus={e => e.target.style.borderColor = '#d2ff00'}
                    onBlur={e => e.target.style.borderColor = 'rgba(232,228,223,0.15)'}
                  />
                </div>
                <div>
                  <label style={{
                    display: 'block', fontFamily: "'Space Grotesk', monospace",
                    fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em',
                    color: '#8a8a7a', marginBottom: '0.5rem',
                  }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState({ ...formState, email: e.target.value })}
                    style={{
                      width: '100%', padding: '0.85rem 1rem',
                      background: 'transparent', border: '1px solid rgba(232,228,223,0.15)',
                      color: '#e8e4df', fontFamily: "'Inter', sans-serif", fontSize: '0.95rem',
                      outline: 'none', transition: 'border-color 0.3s',
                    }}
                    onFocus={e => e.target.style.borderColor = '#d2ff00'}
                    onBlur={e => e.target.style.borderColor = 'rgba(232,228,223,0.15)'}
                  />
                </div>
                <div>
                  <label style={{
                    display: 'block', fontFamily: "'Space Grotesk', monospace",
                    fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em',
                    color: '#8a8a7a', marginBottom: '0.5rem',
                  }}>
                    MESSAGE
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={e => setFormState({ ...formState, message: e.target.value })}
                    style={{
                      width: '100%', padding: '0.85rem 1rem',
                      background: 'transparent', border: '1px solid rgba(232,228,223,0.15)',
                      color: '#e8e4df', fontFamily: "'Inter', sans-serif", fontSize: '0.95rem',
                      outline: 'none', resize: 'none', transition: 'border-color 0.3s',
                    }}
                    onFocus={e => e.target.style.borderColor = '#d2ff00'}
                    onBlur={e => e.target.style.borderColor = 'rgba(232,228,223,0.15)'}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    gap: '0.5rem', background: '#d2ff00', color: '#1a1a18',
                    fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                    fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase',
                    padding: '0.9rem 2rem', border: 'none', cursor: 'pointer',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    alignSelf: 'flex-start',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(210,255,0,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  SEND ENQUIRY ↗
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
