import React from 'react';
import { motion } from 'framer-motion';

export const Loader = ({ message = 'Loading academic records...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-4">
      <div className="relative w-14 h-14">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
          className="w-14 h-14 rounded-full border-4 border-ub-blue-100 border-t-ub-blue-700 border-r-ub-gold-500"
        />
        <div className="absolute inset-2 rounded-full border-2 border-dashed border-ub-blue-300 animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-600 tracking-wide animate-pulse">{message}</p>
    </div>
  );
};

export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm animate-pulse space-y-4">
      <div className="flex justify-between items-center">
        <div className="h-6 w-24 bg-slate-200 rounded-full" />
        <div className="h-5 w-16 bg-slate-100 rounded-md" />
      </div>
      <div className="h-6 w-3/4 bg-slate-200 rounded" />
      <div className="space-y-2">
        <div className="h-4 w-full bg-slate-100 rounded" />
        <div className="h-4 w-5/6 bg-slate-100 rounded" />
      </div>
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        <div className="h-4 w-20 bg-slate-200 rounded" />
        <div className="h-8 w-24 bg-slate-200 rounded-xl" />
      </div>
    </div>
  );
};
