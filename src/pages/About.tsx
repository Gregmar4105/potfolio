import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AnimatedText from '../components/AnimatedText';
import SectionReveal from '../components/SectionReveal';

const skills = [
  { name: 'React & Next.js', cat: 'FE' },
  { name: 'TypeScript', cat: 'FE' },
  { name: 'Vue.js', cat: 'FE' },
  { name: 'HTML5 & CSS3', cat: 'FE' },
  { name: 'Node.js', cat: 'BE' },
  { name: 'Laravel & PHP', cat: 'BE' },
  { name: 'REST & GraphQL', cat: 'BE' },
  { name: 'PostgreSQL', cat: 'BE' },
  { name: 'Docker', cat: 'OPS' },
  { name: 'CI/CD', cat: 'OPS' },
  { name: 'Git', cat: 'OPS' },
  { name: 'Figma', cat: 'UI' },
];

const timeline = [
  { year: '2025', title: 'Senior Systems Architect', desc: 'Leading large-scale frontend migrations and designing robust SPA architectures.' },
  { year: '2023', title: 'Full Stack Engineer', desc: 'Building enterprise dashboards with dynamic data integrations and real-time features.' },
  { year: '2021', title: 'Frontend Developer', desc: 'Crafting pixel-perfect, responsive interfaces with modern animation frameworks.' },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.8, 0.25, 1] as const } },
};

export default function About() {
  return (
    <AnimatedPage>
      <div className="container section-gap">
        {/* Header */}
        <SectionReveal>
          <div className="section-header">
            <span className="label">// About</span>
            <AnimatedText text="Who I Am" as="h2" />
            <p>Engineer, designer, problem solver — bridging the gap between design intent and technical execution.</p>
          </div>
        </SectionReveal>

        {/* Bio + Timeline Grid */}
        <div className="about-grid">
          <SectionReveal direction="left">
            <div className="about-cell">
              <h2>Background</h2>
              <p>
                I'm a software engineer dedicated to creating highly interactive, robust, and elegant web solutions. I transform complex architectures into smooth, delightful user interfaces.
              </p>
              <p>
                Through clean code standards, dynamic styling, and optimal SPA structures, I construct experiences that perform exceptionally and feel premium in every detail.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal direction="right">
            <div className="about-cell">
              <h2>Experience</h2>
              <div className="timeline">
                {timeline.map((t, i) => (
                  <motion.div
                    key={i}
                    className="timeline-entry"
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] as const }}
                  >
                    <div className="timeline-year">{t.year}</div>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Skills */}
        <div className="skills-wrap">
          <SectionReveal>
            <div className="section-header">
              <span className="label">// Stack</span>
              <AnimatedText text="Technologies" as="h2" />
            </div>
          </SectionReveal>

          <motion.div
            className="skills-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skills.map((s, i) => (
              <motion.div
                key={i}
                className="skill-tag"
                variants={fadeUp}
                whileHover={{ y: -3, boxShadow: 'var(--shadow-glow-md)' }}
              >
                <span className="skill-cat">{s.cat}</span>
                <span className="skill-name">{s.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}
