import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';

interface Error500Props { message?: string; }

export default function Error500({ message }: Error500Props) {
  return (
    <AnimatedPage className="error-container">
      <motion.div className="error-code" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}>500</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>System Error</motion.h1>
      <motion.p className="desc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>An unexpected error occurred.</motion.p>
      <motion.div className="error-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
        <span>💥 HTTP 500 — Internal Server Error</span>
        <br /><code style={{ fontSize: '0.8rem', marginTop: 8, display: 'inline-block' }}>{message || 'Unknown exception.'}</code>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}><Link to="/" className="home-btn">Go Home</Link></motion.div>
    </AnimatedPage>
  );
}
