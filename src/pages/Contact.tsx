import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedText from '../components/AnimatedText';
import SectionReveal from '../components/SectionReveal';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) { setStatus('error'); return; }
    setStatus('submitting');
    setTimeout(() => { setStatus('success'); setName(''); setEmail(''); setMessage(''); }, 1200);
  };

  return (
    <AnimatedPage>
      <div className="container section-gap">
        <SectionReveal>
          <div className="section-header">
            <span className="label">// Contact</span>
            <AnimatedText text="Let's Talk" as="h2" />
            <p>Have a project in mind or want to collaborate? Drop a message.</p>
          </div>
        </SectionReveal>

        <div className="contact-grid">
          <SectionReveal direction="left">
            <div className="contact-cell">
              <h2>Direct Channels</h2>
              <p>Reach out through the form or via the channels below.</p>
              <ul className="info-list">
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <span className="info-label">Email</span>
                  <a href="mailto:hello@antigravity.dev" className="info-value">hello@antigravity.dev</a>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <span className="info-label">Location</span>
                  <span className="info-value">Global / Remote</span>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <span className="info-label">Status</span>
                  <span className="status-badge">
                    <span className="hero-dot" />
                    Open for Work
                  </span>
                </motion.li>
              </ul>
            </div>
          </SectionReveal>

          <SectionReveal direction="right">
            <div className="contact-cell">
              <h2>Send a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" value={name} onChange={(e) => { setName(e.target.value); if (status === 'error') setStatus('idle'); }} placeholder="Your Name" disabled={status === 'submitting'} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" value={email} onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }} placeholder="you@example.com" disabled={status === 'submitting'} />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" value={message} onChange={(e) => { setMessage(e.target.value); if (status === 'error') setStatus('idle'); }} placeholder="What's on your mind?" rows={5} disabled={status === 'submitting'} />
                </div>

                {status === 'success' && (
                  <motion.div className="msg-box msg-ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    ✓ Message sent successfully.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div className="msg-box msg-err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    ✗ Please fill in all fields.
                  </motion.div>
                )}

                <motion.button type="submit" className="submit-btn" disabled={status === 'submitting'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {status === 'submitting' ? 'Sending...' : 'Send Message →'}
                </motion.button>
              </form>
            </div>
          </SectionReveal>
        </div>
      </div>
    </AnimatedPage>
  );
}
