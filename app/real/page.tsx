'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const realContent = [
  "Purva.",
  "Four months isn't a long time.",
  "But it's been long enough to know that you matter.",
  "In a way that's genuine. Unforced. Real.",
  "You make me want to be kinder. Braver. Better.",
  "Not because I'm trying to impress you.",
  "But because you bring out the best in me, naturally.",
  "And that's everything.",
];

export default function RealPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Minimal background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/5 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Content */}
        <motion.div className="space-y-6 mb-16">
          {realContent.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.25, duration: 0.6 }}
            >
              {line === realContent[0] ? (
                <h1 className="text-5xl md:text-7xl font-bold text-pink-400 text-center mb-8">
                  {line}
                </h1>
              ) : (
                <p className="text-xl md:text-2xl text-gray-200 text-center leading-relaxed">
                  {line}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: realContent.length * 0.25 + 0.3 }}
          className="text-center glass rounded-2xl p-8 mb-12"
        >
          <p className="text-2xl text-pink-300 font-semibold">
            Let's try our best to keep this thing real.
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: realContent.length * 0.25 + 0.6 }}
          className="flex justify-between gap-4 px-4"
        >
          <Link href="/surprise">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              ← Back
            </button>
          </Link>
          <Link href="/final">
            <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full smooth-transition glow-pink">
              Next →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
