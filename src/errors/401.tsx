import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';

export default function Error401() {
  return (
    <AnimatedPage className="error-container">
      <motion.div className="error-code" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}>401</motion.div>
      <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>Unauthorized</motion.h1>
      <motion.p className="desc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>You don't have permission to access this resource.</motion.p>
      <motion.div className="error-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}><span>🔐 HTTP 401 — Unauthorized</span></motion.div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}><Link to="/" className="home-btn">Go Home</Link></motion.div>
    </AnimatedPage>
  );
}
