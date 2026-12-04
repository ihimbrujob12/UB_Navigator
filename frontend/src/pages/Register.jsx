import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  User,
  Mail,
  Lock,
  Phone,
  Building2,
  Layers,
  BookOpen,
  Camera,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { BackgroundGlow } from '../components/Effects';
import { UB_ESTABLISHMENTS_DATA, UB_DEPARTMENTS_DATA } from '../data/ubEstablishmentsData';

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [establishments, setEstablishments] = useState(UB_ESTABLISHMENTS_DATA);
  const [departments, setDepartments] = useState([]);
  const [programmes, setProgrammes] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    matricule: '',
    password: '',
    confirmPassword: '',
    phone: '',
    level: '200',
    establishmentId: '',
    departmentId: '',
    programmeId: '',
  });

  const [profilePic, setProfilePic] = useState(null);
  const [picPreview, setPicPreview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load Establishments on Mount
  useEffect(() => {
    const fetchEst = async () => {
      try {
        const res = await api.get('/establishments');
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          setEstablishments(res.data);
        }
      } catch (err) {
        console.warn('Backend unavailable; using default UB establishments:', err.message);
      }
    };
    fetchEst();
  }, []);

  // Filter departments when establishment changes
  useEffect(() => {
    if (!formData.establishmentId) {
      setDepartments([]);
      return;
    }
    const estIdNum = parseInt(formData.establishmentId, 10);
    // Instant fallback from static dataset
    const fallbackDepts = UB_DEPARTMENTS_DATA.filter((d) => d.establishmentId === estIdNum);
    setDepartments(fallbackDepts);

    const fetchDepts = async () => {
      try {
        const res = await api.get(`/departments?establishmentId=${formData.establishmentId}`);
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          setDepartments(res.data);
        }
      } catch (err) {
        console.warn('Backend unavailable; keeping static UB departments for selected establishment:', err.message);
      }
    };
    fetchDepts();
  }, [formData.establishmentId]);

  // Filter programmes when department changes
  useEffect(() => {
    if (!formData.departmentId) {
      setProgrammes([]);
      return;
    }
    const fetchProgs = async () => {
      try {
        const res = await api.get(`/programmes?departmentId=${formData.departmentId}`);
        setProgrammes(res.data);
      } catch (err) {
        console.error('Error fetching programmes:', err);
      }
    };
    fetchProgs();
  }, [formData.departmentId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset subordinate fields
      ...(name === 'establishmentId' ? { departmentId: '', programmeId: '' } : {}),
      ...(name === 'departmentId' ? { programmeId: '' } : {}),
    }));
  };

  const handlePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      setPicPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match. Please verify.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('fullName', formData.fullName);
      data.append('email', formData.email);
      data.append('matricule', formData.matricule);
      data.append('password', formData.password);
      data.append('level', formData.level);
      if (formData.phone) data.append('phone', formData.phone);
      if (formData.establishmentId) data.append('establishmentId', formData.establishmentId);
      if (formData.departmentId) data.append('departmentId', formData.departmentId);
      if (formData.programmeId) data.append('programmeId', formData.programmeId);
      if (profilePic) data.append('profilePic', profilePic);

      await register(data);
      // After successful sign-up, take the newly registered student straight to the Home page (/)
      navigate('/', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to complete registration. Please check your data.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <BackgroundGlow />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl mx-auto space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-ub-blue-700 text-ub-gold-400 flex items-center justify-center shadow-lg border border-ub-gold-400/30">
            <Compass className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Create Student Profile
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Sign up first to enter UB Navigator and track campus administrative milestones.
          </p>
        </div>

        {/* Auth Mode Switcher: Sign In vs Create Account */}
        <div className="max-w-md mx-auto grid grid-cols-2 p-1 bg-slate-200/80 rounded-2xl border border-slate-200">
          <Link
            to="/login"
            className="py-2 text-center rounded-xl text-xs font-bold text-slate-600 hover:text-ub-blue-800 transition-colors"
          >
            Sign In
          </Link>
          <span className="py-2 text-center rounded-xl text-xs font-bold bg-ub-blue-700 text-white shadow-sm">
            Create Account
          </span>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-10 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Upload */}
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-6 pb-4 border-b border-slate-100">
              <div className="relative w-20 h-20 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden">
                {picPreview ? (
                  <img src={picPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-slate-400" />
                )}
                <label className="absolute inset-0 bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="w-5 h-5" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePicChange}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Profile Picture (Optional)
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  PNG, JPG or WEBP. Max 5MB file size.
                </p>
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Achu Collins Ndifor"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  UB Matricule Number *
                </label>
                <input
                  type="text"
                  name="matricule"
                  value={formData.matricule}
                  onChange={handleChange}
                  placeholder="e.g. FE21A045"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Student Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@ub.cm"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+237 6XX XXX XXX"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Academic Placement */}
            <div className="pt-4 border-t border-slate-100 space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Academic Placement
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Faculty / Establishment */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Faculty / School</label>
                  <select
                    name="establishmentId"
                    value={formData.establishmentId}
                    onChange={handleChange}
                    aria-label="Faculty / School"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
                  >
                    <option value="">Select Faculty</option>
                    {establishments.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.shortName} - {e.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Department</label>
                  <select
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                    disabled={!formData.establishmentId}
                    aria-label="Department"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 disabled:opacity-50"
                  >
                    <option value="">Select Department</option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Level */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Level</label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    aria-label="Academic Level"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
                  >
                    <option value="200">Level 200 (Year 1)</option>
                    <option value="300">Level 300 (Year 2)</option>
                    <option value="400">Level 400 (Year 3)</option>
                    <option value="500">Level 500 (Year 4)</option>
                    <option value="600">Level 600+ (Year 5/6)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Create Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-glow-blue transition-all"
            >
              {loading ? 'Creating Student Profile...' : 'Complete Registration'}
            </button>
          </form>

          <div className="text-center text-xs text-slate-600">
            Already registered on UB Navigator?{' '}
            <Link to="/login" className="font-bold text-ub-blue-700 hover:underline">
              Sign In to Your Account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
