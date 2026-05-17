import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  width?: 'fit' | 'full';
}

export default function SectionReveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  width = 'full',
}: SectionRevealProps) {
  const offsets = {
    up: { x: 0, y: 40 },
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
  };

  return (
    <motion.div
      className={className}
      style={width === 'full' ? { width: '100%' } : undefined}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.8, 0.25, 1] as const,
      }}
    >
      {children}
    </motion.div>
  );
}
