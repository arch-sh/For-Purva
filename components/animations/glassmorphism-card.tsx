'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassmorphismCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverEffect?: boolean;
}

export default function GlassmorphismCard({
  children,
  className = '',
  delay = 0,
  hoverEffect = true,
}: GlassmorphismCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={hoverEffect ? { y: -5, boxShadow: '0 20px 40px rgba(255, 77, 141, 0.2)' } : {}}
      className={`glass rounded-2xl p-6 smooth-transition ${className}`}
    >
      {children}
    </motion.div>
  );
}
