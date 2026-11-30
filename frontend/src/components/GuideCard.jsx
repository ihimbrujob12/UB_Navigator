import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ListOrdered,
  Eye,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Clock,
} from 'lucide-react';

const CATEGORY_COLORS = {
  REGISTRATION: 'bg-blue-50 text-blue-700 border-blue-200',
  FEES: 'bg-amber-50 text-amber-700 border-amber-200',
  MEDICAL: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ID_CARD: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  CLEARANCE: 'bg-purple-50 text-purple-700 border-purple-200',
  ADMISSION: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  ACCOMMODATION: 'bg-orange-50 text-orange-700 border-orange-200',
  MATRICULATION: 'bg-rose-50 text-rose-700 border-rose-200',
  EXAMS: 'bg-red-50 text-red-700 border-red-200',
  RESULTS: 'bg-teal-50 text-teal-700 border-teal-200',
  OTHER: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const GuideCard = ({ guide, progress }) => {
  const stepsCount = guide._count?.steps || guide.steps?.length || 0;
  const reqsCount = guide._count?.requirements || guide.requirements?.length || 0;
  const categoryStyle = CATEGORY_COLORS[guide.category] || CATEGORY_COLORS.OTHER;

  const isCompleted = progress?.isCompleted;
  const currentStep = progress?.currentStep || 1;
  const progressPercent = isCompleted
    ? 100
    : progress
    ? Math.min(100, Math.round(((currentStep - 1) / (stepsCount || 1)) * 100))
    : null;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="bg-white rounded-2xl border border-slate-200/90 hover:border-ub-blue-300 shadow-sm hover:shadow-xl hover:shadow-ub-blue-900/10 flex flex-col justify-between overflow-hidden transition-all duration-300 group"
    >
      <div className="p-6">
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${categoryStyle}`}
          >
            {guide.category.replace('_', ' ')}
          </span>

          <div className="flex items-center space-x-1.5">
            {guide.establishment && (
              <span className="flex items-center space-x-1 text-xs font-semibold text-ub-blue-800 bg-ub-blue-50 px-2.5 py-0.5 rounded-md border border-ub-blue-100">
                <Building2 className="w-3 h-3 text-ub-blue-600" />
                <span>{guide.establishment.shortName}</span>
              </span>
            )}
            {guide.level && (
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                Lvl {guide.level}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <Link to={`/guides/${guide.slug}`}>
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-ub-blue-700 transition-colors line-clamp-2 mb-2 leading-snug">
            {guide.title}
          </h3>
        </Link>

        {/* Summary */}
        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
          {guide.summary}
        </p>

        {/* User Progress Bar if active */}
        {progressPercent !== null && (
          <div className="mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center text-xs mb-1.5 font-semibold">
              <span className="text-slate-600 flex items-center space-x-1">
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-ub-blue-600" />
                )}
                <span>{isCompleted ? 'Completed' : `Step ${currentStep} of ${stepsCount}`}</span>
              </span>
              <span className={isCompleted ? 'text-emerald-700 font-bold' : 'text-ub-blue-700'}>
                {progressPercent}%
              </span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className={`h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-ub-blue-600'}`}
              />
            </div>
          </div>
        )}

        {/* Metrics & Meta */}
        <div className="flex items-center space-x-4 text-xs font-medium text-slate-500 pt-2 border-t border-slate-100">
          <span className="flex items-center space-x-1">
            <ListOrdered className="w-3.5 h-3.5 text-ub-blue-600" />
            <span>{stepsCount} Steps</span>
          </span>
          {reqsCount > 0 && (
            <span className="flex items-center space-x-1">
              <FileCheck2 className="w-3.5 h-3.5 text-ub-gold-600" />
              <span>{reqsCount} Req. Docs</span>
            </span>
          )}
          <span className="flex items-center space-x-1 ml-auto">
            <Eye className="w-3.5 h-3.5 text-slate-400" />
            <span>{guide.views} views</span>
          </span>
        </div>
      </div>

      {/* Card Footer Action */}
      <div className="bg-slate-50/80 px-6 py-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 group-hover:text-ub-blue-700 transition-colors">
          View Step-by-Step
        </span>
        <Link
          to={`/guides/${guide.slug}`}
          className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-700 group-hover:bg-ub-blue-700 group-hover:text-white group-hover:border-ub-blue-700 flex items-center justify-center transition-all duration-200 shadow-sm"
          aria-label={`Open guide ${guide.title}`}
        >
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
