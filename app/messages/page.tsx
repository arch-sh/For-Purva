'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const thoughts = [
  {
    id: 1,
    lines: [
      'Mujhe yaad bhi nahi kab normal baatein… thodi important ho gayi',
      'and we moves so much close to each other hushhh best thing yrr',
    ],
  },
  {
    id: 2,
    lines: [
      'Like… kab tu habit ban gayi… pata hi nahi chala.',
    ],
  },
  {
    id: 3,
    lines: [
      'Tu jab hasti hai na, if i rephrase it jab mai terko gudi gudi karta hu na',
      'vo mement is the best',
      'Matlab properly… bina soche bas krte raho',
    ],
  },
  {
    id: 4,
    lines: [
      'Main perfect nahi hu…',
      'Overthink karta hu… kabhi kabhi zyada hi…',
      'But I\'m trying… thoda better hone ka.',
    ],
  },
  {
    id: 5,
    lines: [
      'Aur haan… thoda sa possessive hu…',
      'Par manageable hu 😌',
    ],
  },
];

function ThoughtCard({ thought, index }: { thought: typeof thoughts[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass rounded-2xl p-8 backdrop-blur-xl border border-white/20 hover:border-pink-500/40 smooth-transition hover:glow-pink max-w-2xl mx-auto"
    >
      <div className="space-y-3">
        {thought.lines.map((line, lineIndex) => (
          <p key={lineIndex} className="text-lg text-gray-100 leading-relaxed font-light">
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Reading Thoughts</h1>
          <p className="text-gray-400 text-lg">What's really going on here…</p>
        </motion.div>

        {/* Stacked thoughts with scroll animation */}
        <div className="space-y-16">
          {thoughts.map((thought, index) => (
            <ThoughtCard key={thought.id} thought={thought} index={index} />
          ))}
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-between gap-4 px-4 mt-20"
        >
          <Link href="/journey">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              ← Back
            </button>
          </Link>
          <Link href="/memories">
            <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full smooth-transition glow-pink">
              Next →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
