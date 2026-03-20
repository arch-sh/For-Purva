'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import FloatingParticles from '@/components/animations/floating-particles';
import AnimatedHeading from '@/components/animations/animated-heading';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden flex flex-col items-center justify-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/20 via-transparent to-transparent rounded-full blur-3xl opacity-40 animate-gentle-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 via-transparent to-transparent rounded-full blur-3xl opacity-40 animate-gentle-pulse" />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center z-10 px-4"
      >
        {/* Main heading */}
        <AnimatedHeading
          text="4 Months."
          className="text-5xl md:text-7xl font-bold mb-4 text-white"
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-2">Not perfect.</p>
          <p className="text-xl md:text-2xl text-gray-300">
            But <span className="text-pink-400 font-semibold">real.</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-sm md:text-base text-gray-400 mb-12 max-w-md mx-auto"
        >
          A journey through moments that matter, memories that shine, and the warmth of something genuine.
        </motion.p>

        {/* Start button */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link href="/journey">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full font-semibold smooth-transition glow-pink">
              Start the Journey
            </button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 text-gray-500 text-sm"
        >
          or scroll to explore
        </motion.div>
      </motion.div>
    </div>
  );
}
