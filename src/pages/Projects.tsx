import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedText from '../components/AnimatedText';
import SectionReveal from '../components/SectionReveal';

const projects = [
  {
    title: 'Antigravity Workspace',
    desc: 'AI-driven development environment for pair programming with integrated terminal control and live browser orchestration.',
    tags: ['TypeScript', 'React', 'Node.js', 'WebSockets'],
    category: 'AI Tooling',
    github: 'https://github.com',
    live: 'https://vite.dev',
  },
  {
    title: 'Glassmorphism Portfolio',
    desc: 'Sleek SPA featuring responsive design, seamless transitions, elegant routing, and a futuristic visual identity.',
    tags: ['React', 'Framer Motion', 'Vite', 'CSS'],
    category: 'Design Systems',
    github: 'https://github.com',
    live: 'https://vite.dev',
  },
  {
    title: 'Cloud Orchestrator',
    desc: 'Automated deployment engine provisioning infrastructure on-demand — auto-scaling, DNS mapping, and SSL.',
    tags: ['Golang', 'Docker', 'AWS', 'Terraform'],
    category: 'DevOps',
    github: 'https://github.com',
    live: 'https://vite.dev',
  },
  {
    title: 'Reactive Charting Suite',
    desc: 'High-performance charting library rendering real-time streaming financial data at 60 FPS using HTML5 Canvas.',
    tags: ['TypeScript', 'Canvas', 'RxJS', 'Web Workers'],
    category: 'Data Viz',
    github: 'https://github.com',
    live: 'https://vite.dev',
  },
];

const cats = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <AnimatedPage>
      <div className="container section-gap">
        <SectionReveal>
          <div className="section-header">
            <span className="label">// Work</span>
            <AnimatedText text="Selected Projects" as="h2" />
            <p>Exploring the boundaries of performance, UX, and clean architecture.</p>
          </div>
        </SectionReveal>

        <SectionReveal>
          <div className="filter-bar">
            {cats.map((c) => (
              <motion.button
                key={c}
                className={`filter-chip ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
                whileTap={{ scale: 0.95 }}
              >
                {c}
              </motion.button>
            ))}
          </div>
        </SectionReveal>

        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                className="project-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] as const } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
                layout
              >
                <span className="project-idx mono">{String(i + 1).padStart(2, '0')}</span>
                <div className="project-header">
                  <span className="project-category">{p.category}</span>
                  <h2>{p.title}</h2>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                    Source
                  </a>
                  <a href={p.live} className="project-link" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </AnimatedPage>
  );
}
