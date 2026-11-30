import React from 'react';
import { motion } from 'framer-motion';

export const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 20, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-ub-blue-600/20 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -25, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full bg-ub-gold-500/15 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] rounded-full bg-ub-blue-800/15 blur-3xl"
      />
    </div>
  );
};

export const SubtleGrid = () => {
  return (
    <div 
      className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none"
      style={{
        backgroundImage: `radial-gradient(#003366 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }}
    />
  );
};
