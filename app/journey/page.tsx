'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import TextReveal from '@/components/animations/text-reveal';
import GlassmorphismCard from '@/components/animations/glassmorphism-card';

const journeyMoments = [
  {
    title: 'The Beginning (Nidoos)',
    description: 'A moment of tussle, a conversation/power struggle that felt different. Something clicked.',
  },
  {
    title: 'Getting Closer',
    description: 'Random baatein… random calls… random messages. But it felt like we were building something, even if we didn’t know what.',
  },
  {
    title: 'The Warmth',
    description: 'Presence important ho gayi… bas rehna kaafi lagta hai. A sense of comfort, a feeling of being understood without needing to explain.',
  },
  {
    title: 'Right Now',
    description: 'Still learning, still growing. But somewhere in between all this, you became important. Abhi bhi sab perfect nahi hai, But still…',
  },
];

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">The Journey</h1>
          <p className="text-gray-400 text-lg">Four moments that shaped something real</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500/30 via-purple-500/30 to-pink-500/30"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ originY: 0 }}
          />

          {/* Timeline items */}
          <div className="space-y-12">
            {journeyMoments.map((moment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                className={`flex gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="w-4 h-4 bg-pink-500 rounded-full border-4 border-background z-10"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <GlassmorphismCard delay={index * 0.2}>
                    <motion.h3 className="text-xl font-semibold text-pink-400 mb-2">
                      {moment.title}
                    </motion.h3>
                    <motion.p className="text-gray-300 leading-relaxed">
                      {moment.description}
                    </motion.p>
                  </GlassmorphismCard>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center glass rounded-2xl p-8"
        >
          <TextReveal
            text="Somewhere in between... you became important."
            className="justify-center text-2xl font-semibold text-pink-300"
          />
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-between gap-4 px-4"
        >
          <Link href="/">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              ← Back
            </button>
          </Link>
          <Link href="/messages">
            <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full smooth-transition glow-pink">
              Next →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
