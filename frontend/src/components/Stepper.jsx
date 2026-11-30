import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  MapPin,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';

export const Stepper = ({
  steps = [],
  currentStep = 1,
  isCompleted = false,
  onStepComplete,
  onStepSelect,
}) => {
  const [expandedSteps, setExpandedSteps] = useState(() => {
    // Expand current step by default
    return { [currentStep]: true };
  });

  const toggleExpand = (stepNumber) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  return (
    <div className="relative space-y-6">
      {/* Vertical Track Line */}
      <div className="absolute top-8 bottom-8 left-6 w-0.5 bg-slate-200 -z-0" />

      {steps.map((step) => {
        const stepNum = step.stepNumber;
        const isStepFinished = isCompleted || stepNum < currentStep;
        const isCurrentActive = !isCompleted && stepNum === currentStep;
        const isExpanded = expandedSteps[stepNum] !== undefined ? expandedSteps[stepNum] : isCurrentActive;

        return (
          <motion.div
            key={step.id || stepNum}
            layout
            className={`relative z-10 transition-all rounded-2xl border ${
              isCurrentActive
                ? 'bg-white border-ub-blue-600 shadow-lg shadow-ub-blue-900/10 ring-2 ring-ub-blue-600/20'
                : isStepFinished
                ? 'bg-white/90 border-slate-200 shadow-sm'
                : 'bg-slate-50/70 border-slate-200/60 opacity-80'
            }`}
          >
            {/* Step Header */}
            <div
              onClick={() => toggleExpand(stepNum)}
              className="p-5 sm:p-6 flex items-start justify-between cursor-pointer select-none"
            >
              <div className="flex items-start space-x-4">
                {/* Numbered / Checkmark Circle */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base transition-all flex-shrink-0 shadow-sm ${
                    isStepFinished
                      ? 'bg-emerald-500 text-white'
                      : isCurrentActive
                      ? 'bg-ub-blue-700 text-ub-gold-400 ring-4 ring-ub-gold-400/40'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isStepFinished ? (
                    <Check className="w-6 h-6 stroke-[3]" />
                  ) : (
                    <span>{stepNum}</span>
                  )}
                </div>

                {/* Step Title & Status Badge */}
                <div className="pt-0.5">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Step {stepNum} of {steps.length}
                    </span>
                    {isStepFinished && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                        COMPLETED
                      </span>
                    )}
                    {isCurrentActive && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-ub-gold-100 text-ub-blue-900 rounded-full border border-ub-gold-400 flex items-center space-x-1 animate-pulse">
                        <Sparkles className="w-3 h-3 text-ub-blue-900" />
                        <span>ACTION REQUIRED</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {step.title}
                  </h3>
                </div>
              </div>

              {/* Accordion Toggle Icon */}
              <button
                type="button"
                className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"
                aria-label="Toggle details"
              >
                {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
            </div>

            {/* Expandable Body */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-slate-100"
                >
                  <div className="px-5 sm:px-6 pt-4 pb-6 space-y-4 text-slate-700">
                    {/* Description Text */}
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 whitespace-pre-line pl-0 sm:pl-16">
                      {step.description}
                    </p>

                    {/* Location Tip Card */}
                    {step.locationTip && (
                      <div className="sm:ml-16 bg-ub-blue-50/80 border border-ub-blue-200/80 rounded-xl p-3.5 sm:p-4 flex items-start space-x-3">
                        <div className="p-2 bg-ub-blue-700 text-ub-gold-400 rounded-lg flex-shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-ub-blue-900">
                            Campus Office Location Tip
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-ub-blue-800 mt-0.5">
                            {step.locationTip}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Step Action Button */}
                    <div className="sm:ml-16 pt-2 flex flex-wrap gap-3">
                      {isCurrentActive && onStepComplete && (
                        <button
                          onClick={() => onStepComplete(stepNum)}
                          className="flex items-center space-x-2 px-5 py-2.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-glow-blue transition-all"
                        >
                          <Check className="w-4 h-4" />
                          <span>
                            {stepNum === steps.length
                              ? 'Complete Final Step'
                              : 'Mark Done & Next Step'}
                          </span>
                        </button>
                      )}

                      {isStepFinished && onStepComplete && (
                        <button
                          onClick={() => onStepComplete(stepNum - 1)}
                          className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200"
                        >
                          <span>Reopen from this step</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};
