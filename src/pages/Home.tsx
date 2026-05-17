import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedText from '../components/AnimatedText';
import SectionReveal from '../components/SectionReveal';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';

const stats = [
  { number: '5+', label: 'Years' },
  { number: '30+', label: 'Projects' },
  { number: '15+', label: 'Technologies' },
  { number: '99%', label: 'Uptime' },
];

export default function Home() {
  // Deep-link scroll helper
  useEffect(() => {
    const path = window.location.pathname.replace('/', '');
    const targetId = path || 'home';
    const element = document.getElementById(targetId);
    if (element) {
      const timer = setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleScrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', id === 'home' ? '/' : `/${id}`);
    }
  };

  return (
    <AnimatedPage>
      {/* 1. HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-inner">
          <SectionReveal>
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="hero-dot" />
              Available for Work
            </motion.div>
          </SectionReveal>

          <AnimatedText
            text="I build things for the web."
            className="gradient-text hero-title"
            as="h1"
            delay={0.3}
          />

          <SectionReveal delay={0.6}>
            <p className="hero-subtitle">
              Full stack engineer focused on crafting high-performance, 
              visually refined digital experiences with modern web technologies 
              and clean, scalable architecture.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.8}>
            <div className="hero-cta">
              <a href="/projects" onClick={(e) => handleScrollTo('projects', e)} className="btn btn-primary">
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="/contact" onClick={(e) => handleScrollTo('contact', e)} className="btn btn-ghost">
                Contact Me
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="stats-strip">
        {stats.map((s, i) => (
          <SectionReveal key={i} delay={i * 0.1}>
            <motion.div
              className="stat-item"
              whileHover={{ background: 'var(--gradient-subtle)' }}
            >
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </motion.div>
          </SectionReveal>
        ))}
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about">
        <About />
      </section>

      {/* 3. PROJECTS SECTION */}
      <section id="projects">
        <Projects />
      </section>

      {/* 4. CONTACT SECTION */}
      <section id="contact">
        <Contact />
      </section>
    </AnimatedPage>
  );
}
