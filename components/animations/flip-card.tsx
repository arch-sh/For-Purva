'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface FlipCardProps {
  front: string;
  back: string;
  delay?: number;
}

export default function FlipCard({ front, back, delay = 0 }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      onClick={() => setIsFlipped(!isFlipped)}
      className="h-64 cursor-pointer perspective"
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', damping: 15 }}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <motion.div
          className="absolute w-full h-full glass rounded-2xl p-6 flex items-center justify-center text-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <p className="text-white text-lg font-semibold">{front}</p>
        </motion.div>

        {/* Back */}
        <motion.div
          className="absolute w-full h-full glass rounded-2xl p-6 flex items-center justify-center text-center"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <p className="text-pink-300 text-base leading-relaxed">{back}</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
