import { motion } from 'framer-motion';

interface GradientBlobProps {
  className?: string;
  size?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
  colors?: [string, string];
}

export default function GradientBlob({
  className,
  size = 400,
  top,
  left,
  right,
  bottom,
  delay = 0,
  colors = ['var(--accent)', 'var(--accent-secondary)'],
}: GradientBlobProps) {
  return (
    <motion.div
      className={`gradient-blob ${className || ''}`}
      style={{
        position: 'absolute',
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: `radial-gradient(circle, ${colors[0]} 0%, ${colors[1]} 50%, transparent 70%)`,
        borderRadius: '50%',
        filter: 'blur(80px)',
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0,
      }}
      animate={{
        x: [0, 30, -20, 0],
        y: [0, -25, 15, 0],
        scale: [1, 1.08, 0.95, 1],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
