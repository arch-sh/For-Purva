'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

const memories = [
  {
    id: 1,
    emoji: '☕',
    title: 'Coffee & Conversations',
    description: 'Long conversations over your favorite coffee. Time flew by.',
  },
  {
    id: 2,
    emoji: '🌅',
    title: 'Sunrise Moments',
    description: 'Early morning chats where everything felt possible.',
  },
  {
    id: 3,
    emoji: '🎬',
    title: 'Movies & Comfort',
    description: 'Lazy afternoons with films and comfortable silences.',
  },
  {
    id: 4,
    emoji: '🌙',
    title: 'Night Talks',
    description: 'Sharing dreams and fears under the stars.',
  },
  {
    id: 5,
    emoji: '🍜',
    title: 'Sharing Meals',
    description: 'Every meal tastes better when shared with you.',
  },
  {
    id: 6,
    emoji: '🚗',
    title: 'Random Adventures',
    description: 'The best moments weren\'t planned at all.',
  },
];

export default function MemoriesPage() {
  const [selectedMemory, setSelectedMemory] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Memories</h1>
          <p className="text-gray-400 text-lg">Click on any moment to see the story</p>
        </motion.div>

        {/* Memory grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {memories.map((memory, index) => (
            <motion.button
              key={memory.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedMemory(selectedMemory === memory.id ? null : memory.id)}
              className="text-left group"
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="glass rounded-2xl p-8 h-full smooth-transition cursor-pointer glow-pink"
              >
                <div className="text-5xl mb-4">{memory.emoji}</div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-pink-400 smooth-transition">
                  {memory.title}
                </h3>
                <p className="text-gray-400 text-sm">{memory.description}</p>
              </motion.div>
            </motion.button>
          ))}
        </div>

        {/* Modal */}
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-8 max-w-md w-full"
            >
              <div className="text-6xl mb-4 text-center">
                {memories.find((m) => m.id === selectedMemory)?.emoji}
              </div>
              <h2 className="text-2xl font-bold text-white mb-4 text-center">
                {memories.find((m) => m.id === selectedMemory)?.title}
              </h2>
              <p className="text-gray-300 text-center mb-6">
                {memories.find((m) => m.id === selectedMemory)?.description}
              </p>
              <p className="text-gray-400 text-sm text-center mb-6">
                Every moment with you is worth treasuring.
              </p>
              <button
                onClick={() => setSelectedMemory(null)}
                className="w-full px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-full smooth-transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-between gap-4 px-4"
        >
          <Link href="/messages">
            <button className="px-6 py-2 glass rounded-full text-gray-300 hover:text-white smooth-transition">
              ← Back
            </button>
          </Link>
          <Link href="/surprise">
            <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full smooth-transition glow-pink">
              Next →
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
