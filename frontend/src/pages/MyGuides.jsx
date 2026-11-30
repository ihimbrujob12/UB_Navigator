import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Compass,
  ArrowRight,
  RotateCcw,
  Building2,
  Sparkles,
} from 'lucide-react';
import api from '../utils/api';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';

export const MyGuides = () => {
  const [guidesProgress, setGuidesProgress] = useState([]);
  const [activeTab, setActiveTab] = useState('ALL'); // ALL, IN_PROGRESS, COMPLETED
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyGuides = async () => {
      try {
        const res = await api.get('/progress/my-guides');
        setGuidesProgress(res.data);
      } catch (err) {
        console.error('Error fetching student guides:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyGuides();
  }, []);

  const inProgressList = guidesProgress.filter((g) => !g.isCompleted);
  const completedList = guidesProgress.filter((g) => g.isCompleted);

  const displayedList =
    activeTab === 'IN_PROGRESS'
      ? inProgressList
      : activeTab === 'COMPLETED'
      ? completedList
      : guidesProgress;

  if (loading) return <Loader message="Loading your tracked guides..." />;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <BookmarkCheck className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>PROGRESS TRACKER</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            My Tracked Academic Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Monitor and resume your active registration dossiers, health clearances, and graduation forms.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center">
          <div className="inline-flex p-1.5 bg-slate-200/70 rounded-2xl border border-slate-200">
            <button
              onClick={() => setActiveTab('ALL')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'ALL'
                  ? 'bg-white text-ub-blue-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Tracked ({guidesProgress.length})
            </button>
            <button
              onClick={() => setActiveTab('IN_PROGRESS')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'IN_PROGRESS'
                  ? 'bg-white text-ub-blue-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              In Progress ({inProgressList.length})
            </button>
            <button
              onClick={() => setActiveTab('COMPLETED')}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'COMPLETED'
                  ? 'bg-white text-ub-blue-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Completed ({completedList.length})
            </button>
          </div>
        </div>

        {/* Guides List */}
        {displayedList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedList.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-slate-100 text-slate-700">
                      {item.guide.category.replace('_', ' ')}
                    </span>
                    {item.isCompleted ? (
                      <span className="flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done 100%</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-xs font-bold text-ub-blue-700 bg-ub-blue-50 px-2.5 py-0.5 rounded-full border border-ub-blue-100">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Step {item.currentStep}/{item.totalSteps}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {item.guide.title}
                  </h3>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Progress</span>
                      <span className={item.isCompleted ? 'text-emerald-700 font-bold' : 'text-ub-blue-700'}>
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          item.isCompleted ? 'bg-emerald-500' : 'bg-ub-blue-600'
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    Updated {new Date(item.updatedAt).toLocaleDateString()}
                  </span>
                  <Link
                    to={`/guides/${item.guide.slug}`}
                    className={`px-4 py-2 rounded-xl text-xs font-bold shadow-sm flex items-center space-x-1 transition-all ${
                      item.isCompleted
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        : 'bg-ub-blue-700 hover:bg-ub-blue-800 text-white'
                    }`}
                  >
                    <span>{item.isCompleted ? 'Review Guide' : 'Continue Step'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-8 max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-ub-blue-50 text-ub-blue-700 flex items-center justify-center">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No Guides in This Category</h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Browse our catalog of verified University of Buea process guides and start tracking your milestones today.
            </p>
            <Link
              to="/explore"
              className="inline-block px-5 py-2.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs font-bold rounded-xl shadow transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
