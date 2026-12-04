import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  GraduationCap,
  BookOpen,
  Building2,
  BookmarkCheck,
  ShieldCheck,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Sign out via Firebase Auth and return the user to the Login screen
  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: GraduationCap },
    { name: 'Explore Guides', path: '/explore', icon: Compass },
    { name: 'Faculties & Schools', path: '/establishments', icon: Building2 },
    { name: 'Departments', path: '/departments', icon: Layers },
    { name: 'Programmes', path: '/programmes', icon: BookOpen },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Academic Identity */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ub-blue-700 to-ub-blue-900 flex items-center justify-center text-ub-gold-500 shadow-md shadow-ub-blue-900/20 group-hover:scale-105 transition-transform duration-300 border border-ub-gold-500/30">
              <Compass className="w-7 h-7 text-ub-gold-500 animate-spin-slow" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black tracking-tight text-ub-blue-900">UB NAVIGATOR</span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-ub-gold-500 text-ub-blue-950 rounded tracking-wider">OFFICIAL</span>
              </div>
              <span className="text-xs text-slate-500 font-medium tracking-wide">University of Buea</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-ub-blue-50 text-ub-blue-700 border border-ub-blue-200/60 shadow-sm'
                      : 'text-slate-600 hover:text-ub-blue-800 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-ub-blue-700' : 'text-slate-400'}`} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action / Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-3 p-1.5 pl-3 rounded-2xl border border-slate-200/80 hover:border-ub-blue-300 hover:bg-slate-50 transition-all duration-200"
                >
                  <div className="flex flex-col text-right">
                    <span className="text-sm font-bold text-slate-800 max-w-[140px] truncate leading-tight">
                      {user.fullName}
                    </span>
                    <span className="text-[11px] font-medium text-ub-blue-700">
                      {user.matricule}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-ub-blue-700 text-white flex items-center justify-center font-bold text-sm shadow-sm overflow-hidden border border-ub-gold-500/40">
                    {user.profilePic ? (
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
                      user.fullName.charAt(0)
                    )}
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2 z-50"
                    >
                      <div className="px-3 py-2 border-b border-slate-100">
                        <p className="text-xs text-slate-400 font-medium">Signed in as</p>
                        <p className="text-sm font-bold text-slate-800 truncate">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-ub-blue-50 text-ub-blue-700">
                          {user.role}
                        </span>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center space-x-2.5 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-ub-blue-700 rounded-xl"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>Student Dashboard</span>
                        </Link>
                        <Link
                          to="/my-guides"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center space-x-2.5 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-ub-blue-700 rounded-xl"
                        >
                          <BookmarkCheck className="w-4 h-4 text-slate-400" />
                          <span>My Tracked Guides</span>
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center space-x-2.5 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50 rounded-xl"
                          >
                            <ShieldCheck className="w-4 h-4 text-amber-600" />
                            <span>Administrative Control</span>
                          </Link>
                        )}
                      </div>

                      <div className="pt-1 border-t border-slate-100">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-2.5 px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-xl"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-2.5">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-bold text-ub-blue-800 hover:text-ub-blue-900 hover:bg-ub-blue-50/80 rounded-xl transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-bold bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl shadow-md hover:shadow-glow-blue transition-all duration-200 border border-ub-blue-800"
                >
                  Register Portal
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-xl"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-base font-semibold ${
                    active ? 'bg-ub-blue-50 text-ub-blue-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {user ? (
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <User className="w-5 h-5 text-ub-blue-700" />
                  <span>Student Dashboard</span>
                </Link>
                <Link
                  to="/my-guides"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <BookmarkCheck className="w-5 h-5 text-ub-blue-700" />
                  <span>My Tracked Guides</span>
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-base font-semibold text-amber-700 hover:bg-amber-50"
                  >
                    <ShieldCheck className="w-5 h-5 text-amber-600" />
                    <span>Admin Panel</span>
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-base font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex justify-center items-center py-2.5 rounded-xl text-sm font-bold text-ub-blue-800 bg-ub-blue-50"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex justify-center items-center py-2.5 rounded-xl text-sm font-bold text-white bg-ub-blue-700"
                >
                  Register
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
