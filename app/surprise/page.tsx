'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

const revealLines = [
  "TBH, Tu bas ek normal si ladki thi…jisse baat karna accha lagta tha",
  "But then you became someone I wanted to talk to about everything.",
  "And somehow, in all these conversations, you made me feel seen.",
  "Not just heard. Seen.",
  "And that's rare. That's precious. And sometimes i feel like it s not hapening but still andar se i just want to feel good idk why but i just want to",
];

export default function SurprisePage() {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-purple-500/5" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-500/15 via-transparent to-transparent rounded-full blur-3xl opacity-40 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-white mb-12"
        >
          One more thing...
        </motion.h1>

        {/* Big button */}
        {!isRevealed && (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsRevealed(true)}
            className="mb-12 px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full font-bold text-lg smooth-transition glow-pink shadow-2xl"
          >
            Don't click this
          </motion.button>
        )}

        {/* Revealed content */}
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {revealLines.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3 }}
                className="text-xl md:text-2xl text-gray-300 leading-relaxed glass rounded-2xl p-6"
              >
                {line}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: revealLines.length * 0.3 + 0.3 }}
              className="mt-12 p-8 glass rounded-2xl"
            >
              <p className="text-pink-300 text-lg font-semibold">
                And that's why the next page matters.
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: isRevealed ? revealLines.length * 0.3 + 0.6 : 0.8 }}
          className="mt-16 flex justify-between gap-4 px-4"
        >
          <Link href="/memories">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              ← Back
            </button>
          </Link>
          {isRevealed && (
            <Link href="/real">
              <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full smooth-transition glow-pink">
                Next →
              </button>
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
