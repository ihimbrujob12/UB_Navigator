import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Mail, Lock, LogIn, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BackgroundGlow } from '../components/Effects';

export const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // After signing in, send the student to their originally requested page or the Home page (/)
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!identifier || !password) {
      setError('Please provide your student email/matricule and password.');
      return;
    }

    setLoading(true);
    try {
      await login(identifier, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to sign in. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Demo credentials quick filler (requires the account to be created in Firebase Auth)
  const fillDemo = (role) => {
    if (role === 'student') {
      setIdentifier('FE21A045');
      setPassword('Student@UB2026!');
    } else {
      setIdentifier('admin@ub.cm');
      setPassword('Admin@UB2026!');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <BackgroundGlow />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-ub-blue-700 text-ub-gold-400 flex items-center justify-center shadow-lg border border-ub-gold-400/30">
            <Compass className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Sign In to UB Navigator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Sign in or register first to unlock the UB Student Navigator portal.
          </p>
        </div>

        {/* Auth Mode Switcher: Sign In vs Sign Up */}
        <div className="grid grid-cols-2 p-1 bg-slate-200/80 rounded-2xl border border-slate-200">
          <span className="py-2 text-center rounded-xl text-xs font-bold bg-ub-blue-700 text-white shadow-sm">
            Sign In
          </span>
          <Link
            to="/register"
            className="py-2 text-center rounded-xl text-xs font-bold text-slate-600 hover:text-ub-blue-800 transition-colors"
          >
            Create Account
          </Link>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email or Matricule
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. FE21A045 or student@ub.cm"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-glow-blue transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center">
              Quick Test Credentials
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillDemo('student')}
                className="py-2 px-3 rounded-xl bg-ub-blue-50 hover:bg-ub-blue-100 text-ub-blue-800 text-xs font-bold transition-colors flex items-center justify-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-ub-gold-500" />
                <span>Demo Student</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors flex items-center justify-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Demo Admin</span>
              </button>
            </div>
          </div>

          <div className="text-center text-xs text-slate-600">
            Don't have a profile yet?{' '}
            <Link to="/register" className="font-bold text-ub-blue-700 hover:underline">
              Register Student Account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
