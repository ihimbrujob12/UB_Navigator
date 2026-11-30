import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  ArrowLeft,
  Building2,
  ListOrdered,
  FileCheck2,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Share2,
  RotateCcw,
  Play,
  ShieldCheck,
  Check,
  AlertCircle,
} from 'lucide-react';
import api from '../utils/api';
import { Stepper } from '../components/Stepper';
import { RequirementChecklist } from '../components/RequirementChecklist';
import { triggerGuideConfetti } from '../components/Confetti';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';
import { useAuth } from '../context/AuthContext';

export const GuideDetail = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [guide, setGuide] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchGuide = async () => {
      try {
        const res = await api.get(`/guides/${slug}`);
        setGuide(res.data);
        if (res.data.userProgress) {
          setProgress(res.data.userProgress);
        }
      } catch (err) {
        console.error('Error fetching guide:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGuide();
  }, [slug]);

  // Handle starting the guide
  const handleStartGuide = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setActionLoading(true);
    try {
      const res = await api.post(`/progress/start/${guide.id}`);
      setProgress(res.data.progress);
    } catch (err) {
      console.error('Error starting guide:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle completing a step
  const handleStepComplete = async (stepNum) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setActionLoading(true);
    try {
      const totalSteps = guide.steps?.length || 1;
      const nextStep = stepNum + 1;
      const isFinishing = nextStep > totalSteps;

      const res = await api.put(`/progress/update/${guide.id}`, {
        currentStep: nextStep,
        isCompleted: isFinishing,
      });

      setProgress(res.data.progress);

      if (isFinishing) {
        triggerGuideConfetti();
      }
    } catch (err) {
      console.error('Error updating step progress:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Handle reset
  const handleResetProgress = async () => {
    if (!window.confirm('Are you sure you want to reset your progress on this guide?')) return;
    setActionLoading(true);
    try {
      await api.delete(`/progress/reset/${guide.id}`);
      setProgress(null);
    } catch (err) {
      console.error('Error resetting progress:', err);
    } finally {
      setActionLoading(false);
    }
  };

  // Share guide URL
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <Loader message="Loading Step-by-Step Procedure..." />;

  if (!guide) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Guide Not Found</h2>
        <p className="text-sm text-slate-600">The requested academic guide could not be located.</p>
        <Link to="/explore" className="inline-block px-5 py-2.5 bg-ub-blue-700 text-white font-bold rounded-xl text-sm">
          Return to Explore
        </Link>
      </div>
    );
  }

  const steps = guide.steps || [];
  const totalSteps = steps.length;
  const currentStep = progress?.currentStep || 1;
  const isCompleted = progress?.isCompleted || false;
  const percentage = isCompleted
    ? 100
    : progress
    ? Math.min(100, Math.round(((currentStep - 1) / (totalSteps || 1)) * 100))
    : 0;

  return (
    <div className="relative min-h-screen pb-24">
      <BackgroundGlow />

      {/* Sticky Progress Navigation Bar */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm py-3 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <Link
              to="/explore"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              aria-label="Back to explore"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {guide.category.replace('_', ' ')}
              </p>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 max-w-sm sm:max-w-md truncate">
                {guide.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {progress ? (
              <div className="flex items-center space-x-4">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-800">
                    {isCompleted ? 'Finished 100%' : `Step ${currentStep} of ${totalSteps}`}
                  </p>
                  <p className="text-[11px] font-semibold text-ub-blue-700">{percentage}% Completed</p>
                </div>

                <div className="w-24 sm:w-32 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${percentage}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted ? 'bg-emerald-500' : 'bg-ub-blue-600'
                    }`}
                  />
                </div>

                {isCompleted ? (
                  <span className="flex items-center space-x-1 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Completed</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleStepComplete(currentStep)}
                    disabled={actionLoading}
                    className="px-4 py-1.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                  >
                    Done Step {currentStep}
                  </button>
                )}

                <button
                  onClick={handleResetProgress}
                  title="Reset Progress"
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleStartGuide}
                disabled={actionLoading}
                className="flex items-center space-x-2 px-5 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-glow-blue transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start Tracking Guide</span>
              </button>
            )}

            <button
              onClick={handleShare}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors relative"
              title="Share Guide Link"
            >
              <Share2 className="w-4 h-4" />
              {copied && (
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded shadow">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Guide Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Guide Overview Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 sm:p-8 space-y-5">
          {/* Breadcrumbs & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-ub-blue-50 text-ub-blue-800 border border-ub-blue-200">
                {guide.category.replace('_', ' ')}
              </span>

              {guide.establishment && (
                <span className="flex items-center space-x-1 text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                  <Building2 className="w-3.5 h-3.5 text-ub-blue-700" />
                  <span>{guide.establishment.name} ({guide.establishment.shortName})</span>
                </span>
              )}

              {guide.level && (
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                  Level {guide.level}
                </span>
              )}
            </div>

            <span className="flex items-center space-x-1.5 text-xs text-slate-400 font-medium">
              <Eye className="w-4 h-4" />
              <span>{guide.views} views</span>
            </span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
            {guide.title}
          </h1>

          {/* Summary Box */}
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-100">
            {guide.summary}
          </p>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm font-semibold text-slate-600 border-t border-slate-100">
            <span className="flex items-center space-x-1.5">
              <ListOrdered className="w-4 h-4 text-ub-blue-700" />
              <span>{totalSteps} Chronological Steps</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <FileCheck2 className="w-4 h-4 text-ub-gold-600" />
              <span>{guide.requirements?.length || 0} Prerequisites</span>
            </span>
            <span className="flex items-center space-x-1.5 text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified UB Administration Protocol</span>
            </span>
          </div>
        </div>

        {/* Requirements Checklist */}
        <RequirementChecklist requirements={guide.requirements} />

        {/* Step-by-Step Interactive Timeline */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              Step-by-Step Procedure
            </h3>
            <span className="text-xs font-semibold text-slate-500">
              Follow sequentially
            </span>
          </div>

          <Stepper
            steps={steps}
            currentStep={currentStep}
            isCompleted={isCompleted}
            onStepComplete={handleStepComplete}
          />
        </div>

        {/* Completion Milestone Card */}
        {isCompleted && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white text-center space-y-4 shadow-xl"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-ub-gold-300" />
            </div>
            <h3 className="text-2xl font-black">Congratulations, Milestone Completed!</h3>
            <p className="text-sm text-emerald-100 max-w-md mx-auto">
              You have successfully completed all stages for this procedure. Your academic dossier is fully up to date.
            </p>
            <div className="pt-2 flex justify-center space-x-3">
              <Link
                to="/my-guides"
                className="px-5 py-2.5 bg-white text-emerald-800 rounded-xl font-bold text-xs shadow hover:bg-emerald-50 transition-colors"
              >
                Go to My Tracked Guides
              </Link>
              <button
                onClick={triggerGuideConfetti}
                className="px-5 py-2.5 bg-emerald-800/60 text-white rounded-xl font-bold text-xs border border-white/20 hover:bg-emerald-800 transition-colors"
              >
                Celebrate Again
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
