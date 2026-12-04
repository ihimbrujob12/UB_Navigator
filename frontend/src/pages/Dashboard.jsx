import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Compass,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Building2,
  Layers,
  BookOpen,
  ArrowRight,
  Sparkles,
  Phone,
  Mail,
  GraduationCap,
  ShieldCheck,
  Edit3,
} from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { BackgroundGlow } from '../components/Effects';
import { Loader } from '../components/Loader';

export const Dashboard = () => {
  const { user, refreshUser } = useAuth();
  const [myGuides, setMyGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState(user?.profile?.phone || '');
  const [level, setLevel] = useState(user?.profile?.level || 200);
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/progress/my-guides');
        setMyGuides(res.data);
      } catch (err) {
        console.error('Error fetching dashboard progress:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const inProgressGuides = myGuides.filter((g) => !g.isCompleted);
  const completedGuides = myGuides.filter((g) => g.isCompleted);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    try {
      await api.put('/auth/profile', { phone, level });
      await refreshUser();
      setEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
    } finally {
      setSaveLoading(false);
    }
  };

  if (loading) return <Loader message="Loading Student Dashboard..." />;

  const profile = user?.profile;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile Card Banner */}
        <div className="bg-gradient-to-br from-ub-blue-900 via-ub-blue-800 to-ub-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center space-x-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 border-2 border-ub-gold-500/50 flex items-center justify-center text-ub-gold-400 font-black text-2xl shadow-lg overflow-hidden flex-shrink-0">
                {user?.profilePic ? (
                  <img
                    src={
                      user.profilePic.startsWith('http') || user.profilePic.startsWith('data:')
                        ? user.profilePic
                        : `http://localhost:5000${user.profilePic}`
                    }
                    alt={user.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user?.fullName?.charAt(0) || 'U'
                )}
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black">{user?.fullName}</h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-ub-gold-500 text-ub-blue-950">
                    {user?.matricule}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 flex items-center space-x-2">
                  <span>{profile?.establishment?.shortName || 'University of Buea'}</span>
                  <span>•</span>
                  <span>{profile?.department?.name || 'Undergraduate Division'}</span>
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
                  <span className="flex items-center space-x-1">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{user?.email}</span>
                  </span>
                  {profile?.phone && (
                    <span className="flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{profile.phone}</span>
                    </span>
                  )}
                  <span className="bg-white/15 px-2 py-0.5 rounded text-[11px] font-semibold text-ub-gold-300">
                    Level {profile?.level || 200}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setEditing(!editing)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editing ? 'Close Editor' : 'Edit Profile'}</span>
              </button>

              <Link
                to="/explore"
                className="px-4 py-2 bg-ub-gold-500 hover:bg-ub-gold-600 text-ub-blue-950 rounded-xl text-xs font-bold shadow transition-all flex items-center space-x-1.5"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Browse Guides</span>
              </Link>
            </div>
          </div>

          {/* Quick Edit Accordion */}
          {editing && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              onSubmit={handleSaveProfile}
              className="mt-6 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+237 6XX XXX XXX"
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ub-gold-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Academic Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-3 py-2 bg-ub-blue-900 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-ub-gold-400"
                >
                  <option value="200">Level 200 (Year 1)</option>
                  <option value="300">Level 300 (Year 2)</option>
                  <option value="400">Level 400 (Year 3)</option>
                  <option value="500">Level 500 (Year 4)</option>
                  <option value="600">Level 600 (Postgraduate)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors shadow"
                >
                  {saveLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </motion.form>
          )}
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-ub-blue-50 text-ub-blue-700 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{inProgressGuides.length}</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                In-Progress Guides
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{completedGuides.length}</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Completed Milestones
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-ub-gold-50 text-ub-gold-700 flex items-center justify-center">
              <BookmarkCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{myGuides.length}</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Total Enrolled
              </p>
            </div>
          </div>
        </div>

        {/* In-Progress Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Active Guides in Progress</h2>
            <Link to="/my-guides" className="text-xs font-bold text-ub-blue-700 hover:underline">
              View All ({myGuides.length})
            </Link>
          </div>

          {inProgressGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inProgressGuides.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-ub-blue-50 text-ub-blue-700 border border-ub-blue-100">
                        {item.guide.category.replace('_', ' ')}
                      </span>
                      <span className="text-xs font-bold text-ub-blue-700">
                        {item.percentage}% Done
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {item.guide.title}
                    </h3>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3">
                      <div
                        className="bg-ub-blue-600 h-full rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">
                      Step {item.currentStep} of {item.totalSteps}
                    </span>
                    <Link
                      to={`/guides/${item.guide.slug}`}
                      className="px-3.5 py-1.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs font-bold rounded-xl shadow-sm flex items-center space-x-1"
                    >
                      <span>Resume Step {item.currentStep}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-3">
              <Compass className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">No active guides right now</p>
              <p className="text-xs text-slate-500">
                Pick a guide from the explore directory to start tracking your Form B, medicals, or tuition steps.
              </p>
              <Link
                to="/explore"
                className="inline-block px-4 py-2 bg-ub-blue-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Find a Guide
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
