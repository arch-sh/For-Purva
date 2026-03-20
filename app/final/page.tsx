'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function FinalPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      {/* Celebratory gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-background to-purple-500/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/15 via-transparent to-transparent rounded-full blur-3xl opacity-40 animate-gentle-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/15 via-transparent to-transparent rounded-full blur-3xl opacity-40 animate-gentle-pulse" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4"
        >
          Happy 4 Months
        </motion.h1>

        {/* Heart with heartbeat animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-7xl mb-8 inline-block animate-heartbeat"
        >
          💕
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-8"
        >
          Thank you for these four months.
        </motion.p>

        {/* Message cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="space-y-4 mb-12"
        >
          <div className="glass rounded-2xl p-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Thank you for being patient. For laughing at my jokes/Gudi Gudi.
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              Thank you for showing me what genuine connection feels like.
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-pink-300 text-lg leading-relaxed font-semibold">
              Here's to more of this—more moments, more laughter, more us.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="glass rounded-2xl p-8 mb-8"
        >
          <p className="text-gray-400 mb-4">Made with something genuine</p>
          <p className="text-pink-400 text-2xl font-semibold">✨</p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex justify-center gap-4 flex-wrap"
        >
          <Link href="/">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              Start Over
            </button>
          </Link>
          <Link href="/real">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              Go Back
            </button>
          </Link>
        </motion.div>

        {/* Footer message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="text-gray-500 text-sm mt-12"
        >
          Built with Framer Motion, Next.js, and genuine emotions but not by Kashaan 💜
        </motion.p>
      </div>
    </div>
  );
}
