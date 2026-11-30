import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  GraduationCap,
  Building2,
  ListOrdered,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Calendar,
  AlertTriangle,
  HelpCircle,
  Search,
  BookOpen,
  ChevronDown,
  Layers,
  Award,
  Users,
  Shield,
  Database,
  LineChart,
  Network,
  Cpu,
  MapPin,
} from 'lucide-react';
import api from '../utils/api';
import { GuideCard } from '../components/GuideCard';
import { CardSkeleton } from '../components/Loader';
import { BackgroundGlow, SubtleGrid } from '../components/Effects';
import { UB_ESTABLISHMENTS_DATA, getEstCategory } from '../data/ubEstablishmentsData';

export const Home = () => {
  const [featuredGuides, setFeaturedGuides] = useState([]);
  const [establishments, setEstablishments] = useState(UB_ESTABLISHMENTS_DATA);
  const [announcements, setAnnouncements] = useState([]);
  const [importantDates, setImportantDates] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [stats, setStats] = useState({
    totalStudents: 1250,
    totalEstablishments: 13,
    totalGuides: 24,
    totalCompletions: 3480,
  });
  const [loading, setLoading] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');
  const [estFilter, setEstFilter] = useState('ALL'); // ALL, FACULTY, COLLEGE, ICT
  const [activeFaq, setActiveFaq] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [guidesRes, estRes, annRes, datesRes, faqRes, statsRes] = await Promise.allSettled([
          api.get('/guides/featured'),
          api.get('/establishments'),
          api.get('/announcements'),
          api.get('/important-dates'),
          api.get('/faqs'),
          api.get('/stats'),
        ]);

        if (guidesRes.status === 'fulfilled') setFeaturedGuides(guidesRes.value.data);
        if (estRes.status === 'fulfilled' && Array.isArray(estRes.value.data) && estRes.value.data.length > 0) {
          const liveEsts = estRes.value.data;
          const merged = UB_ESTABLISHMENTS_DATA.map((staticEst) => {
            const live = liveEsts.find((b) => b.shortName === staticEst.shortName || b.id === staticEst.id);
            if (!live) return staticEst;
            return {
              ...staticEst,
              ...live,
              departments: (live.departments && live.departments.length > 0) ? live.departments : staticEst.departments,
              _count: {
                departments: staticEst.departments.length,
                guides: live._count?.guides || staticEst._count?.guides || 4,
              },
            };
          });
          setEstablishments(merged);
        }
        if (annRes.status === 'fulfilled') setAnnouncements(annRes.value.data);
        if (datesRes.status === 'fulfilled') setImportantDates(datesRes.value.data);
        if (faqRes.status === 'fulfilled') setFaqs(faqRes.value.data);
        if (statsRes.status === 'fulfilled') setStats(statsRes.value.data);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/explore?q=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const urgentAnnouncements = announcements.filter((a) => a.isUrgent);

  return (
    <div className="relative min-h-screen">
      <BackgroundGlow />
      <SubtleGrid />

      {/* Urgent Campus Banner */}
      {urgentAnnouncements.length > 0 && (
        <div className="bg-gradient-to-r from-rose-600 via-amber-600 to-rose-700 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2 overflow-hidden">
              <span className="px-2 py-0.5 bg-white/20 rounded font-bold uppercase text-[11px] tracking-wider flex items-center space-x-1 flex-shrink-0">
                <AlertTriangle className="w-3.5 h-3.5 text-ub-gold-300" />
                <span>URGENT NOTICE</span>
              </span>
              <p className="truncate">{urgentAnnouncements[0].title}: {urgentAnnouncements[0].content}</p>
            </div>
            <Link to="/explore" className="text-white underline ml-4 flex-shrink-0 font-bold hover:text-ub-gold-200">
              Details
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-ub-blue-50 border border-ub-blue-200 text-ub-blue-800 text-xs font-bold tracking-wide shadow-sm">
                <span className="w-2 h-2 rounded-full bg-ub-gold-500 animate-ping" />
                <span>UNIVERSITY OF BUEA — THE PLACE TO BE</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Master Campus Processes with <span className="text-gradient-blue">Confidence</span> & <span className="text-ub-gold-600">Zero Stress</span>.
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Never get lost on campus again. Step-by-step verified procedures for Form B course registration, annual medical clearance, tuition fee reconciliation, smart ID card issuance, and graduation dossiers.
              </p>

              {/* Quick Search Box */}
              <form onSubmit={handleHeroSearchSubmit} className="max-w-xl mx-auto lg:mx-0">
                <div className="relative flex items-center shadow-lg shadow-ub-blue-900/10 rounded-2xl overflow-hidden bg-white border-2 border-ub-blue-600/30 focus-within:border-ub-blue-600 transition-all">
                  <div className="pl-4 text-ub-blue-700">
                    <Search className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search e.g. Form B, Medical exam, Fees, FET..."
                    className="w-full px-3.5 py-4 text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-4 bg-ub-blue-700 hover:bg-ub-blue-800 text-white font-bold text-sm flex items-center space-x-1.5 transition-colors flex-shrink-0"
                  >
                    <span>Search</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/explore"
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-ub-blue-700 hover:bg-ub-blue-800 text-white shadow-md hover:shadow-glow-blue transition-all flex items-center space-x-2 border border-ub-blue-800"
                >
                  <Compass className="w-4 h-4 text-ub-gold-400" />
                  <span>Explore All Guides</span>
                </Link>
                <Link
                  to="/my-guides"
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 shadow-sm hover:border-ub-blue-300 transition-all flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Track My Progress</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Hero Graphic / Interactive Card Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              {/* Decorative Backdrops */}
              <div className="absolute -inset-2 bg-gradient-to-r from-ub-blue-600 to-ub-gold-500 rounded-3xl blur-2xl opacity-20 transform -rotate-1" />

              {/* Academic Card Preview */}
              <div className="relative bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-ub-blue-700 flex items-center justify-center text-ub-gold-400 shadow-md">
                      <GraduationCap className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 leading-tight">University of Buea</h4>
                      <p className="text-xs text-ub-gold-600 font-bold tracking-wider">OFFICIAL STUDENT DIRECTORY</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                    Live Portal
                  </span>
                </div>

                {/* Micro Steps Visualizer */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Registration Flow Sample
                  </p>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">1. Tuition Fee Payment Slip</p>
                      <p className="text-[11px] text-slate-500">CamCCUL / NFC Bank Partner</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">DONE</span>
                  </div>

                  <div className="p-3 rounded-xl bg-ub-blue-50/80 border border-ub-blue-200 flex items-center space-x-3 ring-1 ring-ub-blue-300">
                    <div className="w-8 h-8 rounded-lg bg-ub-blue-700 text-ub-gold-400 flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-ub-blue-900 truncate">2. Health Screening Clearance</p>
                      <p className="text-[11px] text-ub-blue-700">UB Medical Centre Clinic</p>
                    </div>
                    <span className="text-[10px] font-bold text-ub-blue-900 bg-ub-gold-300 px-2 py-0.5 rounded animate-pulse">ACTIVE</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center space-x-3 opacity-60">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-700 truncate">3. Form B Endorsement</p>
                      <p className="text-[11px] text-slate-500">Academic Adviser Sign-off</p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">NEXT</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-ub-gold-500" />
                    <span>Real-time GPS tips</span>
                  </span>
                  <Link to="/explore" className="text-ub-blue-700 font-bold hover:underline">
                    View 24+ guides &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="py-12 bg-ub-blue-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-2xl bg-ub-blue-800/60 border border-ub-blue-700/60 backdrop-blur"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-ub-blue-700 flex items-center justify-center text-ub-gold-400 mb-2">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-3xl sm:text-4xl font-black text-ub-gold-400">{stats.totalStudents}+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">Students Guided</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-2xl bg-ub-blue-800/60 border border-ub-blue-700/60 backdrop-blur"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-ub-blue-700 flex items-center justify-center text-ub-gold-400 mb-2">
                <Building2 className="w-5 h-5" />
              </div>
              <p className="text-3xl sm:text-4xl font-black text-white">{stats.totalEstablishments}</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">Faculties & Colleges</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-2xl bg-ub-blue-800/60 border border-ub-blue-700/60 backdrop-blur"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-ub-blue-700 flex items-center justify-center text-ub-gold-400 mb-2">
                <BookOpen className="w-5 h-5" />
              </div>
              <p className="text-3xl sm:text-4xl font-black text-ub-gold-400">{stats.totalGuides}</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">Verified Walkthroughs</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-2xl bg-ub-blue-800/60 border border-ub-blue-700/60 backdrop-blur"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-ub-blue-700 flex items-center justify-center text-ub-gold-400 mb-2">
                <Award className="w-5 h-5" />
              </div>
              <p className="text-3xl sm:text-4xl font-black text-white">{stats.totalCompletions}+</p>
              <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">Milestones Achieved</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* "How It Works" 4-Step Roadmap */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-ub-blue-700 bg-ub-blue-100/70 px-3 py-1 rounded-full">
              Seamless Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              How UB Navigator Works For You
            </h2>
            <p className="text-base text-slate-600">
              Clear direction from the day you receive your admission offer to your triumphant graduation gown ceremony.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Select Faculty & Degree',
                desc: 'Find your specific faculty (FET, FHS, FS, COT) and degree programme curriculum.',
                icon: Building2,
              },
              {
                step: '02',
                title: 'Review Requirements',
                desc: 'See exactly what physical documents, stamps, and bank receipts you need before heading out.',
                icon: ListOrdered,
              },
              {
                step: '03',
                title: 'Follow Office Coordinates',
                desc: 'Step-by-step guidance with building numbers, secretariats, and office hours.',
                icon: Compass,
              },
              {
                step: '04',
                title: 'Track & Celebrate',
                desc: 'Mark each stage finished on your student dashboard and stay 100% compliant with UB rules.',
                icon: CheckCircle2,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  whileHover={{ y: -6 }}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg transition-all space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-slate-200">{item.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-ub-blue-50 text-ub-blue-700 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Guides Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-ub-gold-600 bg-ub-gold-50 px-3 py-1 rounded-full border border-ub-gold-200">
                Essential Roadmaps
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
                Featured Academic Guides
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                The most frequently consulted student procedures on campus.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center space-x-1.5 text-sm font-bold text-ub-blue-700 hover:text-ub-blue-900 transition-colors"
            >
              <span>View All 24+ Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* UB Establishments Showcase */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-ub-blue-700 bg-ub-blue-100/70 px-3 py-1 rounded-full border border-ub-blue-200">
              Official University Structure
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Faculties, Colleges, Schools & ICT Academy
            </h2>
            <p className="text-base text-slate-600">
              The University of Buea is organized into Deanships, Directorships, and specialized professional training academies.
            </p>

            {/* Filter Tabs */}
            <div className="pt-4 flex justify-center">
              <div className="inline-flex flex-wrap p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm gap-1">
                {[
                  { id: 'ALL', label: `All Wings (${establishments.length})` },
                  { id: 'FACULTY', label: `1. Faculties (${establishments.filter((e) => getEstCategory(e) === 'FACULTY').length})` },
                  { id: 'COLLEGE', label: `2. Colleges & Schools (${establishments.filter((e) => getEstCategory(e) === 'COLLEGE').length})` },
                  { id: 'ICT', label: `3. ICT Academy (${establishments.filter((e) => getEstCategory(e) === 'ICT').length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setEstFilter(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      estFilter === tab.id
                        ? 'bg-ub-blue-700 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {establishments
              .filter((est) => {
                const cat = getEstCategory(est);
                if (estFilter === 'FACULTY') return cat === 'FACULTY';
                if (estFilter === 'COLLEGE') return cat === 'COLLEGE';
                if (estFilter === 'ICT') return cat === 'ICT';
                return true;
              })
              .map((est) => {
                const cat = getEstCategory(est);
                const isFaculty = cat === 'FACULTY';
                const isCollege = cat === 'COLLEGE';

                return (
                  <motion.div
                    key={est.id}
                    whileHover={{ y: -6 }}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-ub-blue-900">
                        {est.image ? (
                          <img
                            src={est.image}
                            alt={est.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-ub-gold-400">
                            <Building2 className="w-12 h-12" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                        <div className="absolute top-3 left-4 right-4 flex items-center justify-between">
                          <span className="px-2.5 py-1 bg-ub-gold-500 text-ub-blue-950 font-black text-xs rounded-md shadow">
                            {est.shortName}
                          </span>
                          <span className="text-[11px] text-white font-bold bg-black/50 backdrop-blur px-2.5 py-0.5 rounded-full border border-white/20">
                            {isFaculty ? 'Headed by Dean' : isCollege ? 'Headed by Director' : 'Specialized Academy'}
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 left-4 flex items-center space-x-1.5 text-xs text-white/90 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-ub-gold-400" />
                          <span className="truncate max-w-[260px]">{est.location}</span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-ub-blue-700 transition-colors leading-snug">
                          {est.name}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {est.description}
                        </p>

                        {/* List of Departments Under This Establishment */}
                        {est.departments && est.departments.length > 0 && (
                          <div className="pt-2">
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                              Key Departments ({est.departments.length})
                            </p>
                            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-hidden">
                              {est.departments.slice(0, 4).map((d) => (
                                <span
                                  key={d.id}
                                  className="text-[11px] font-semibold bg-slate-100 hover:bg-ub-blue-50 hover:text-ub-blue-800 text-slate-700 px-2 py-0.5 rounded-md transition-colors"
                                >
                                  {d.name}
                                </span>
                              ))}
                              {est.departments.length > 4 && (
                                <span className="text-[11px] font-bold text-ub-blue-700 bg-ub-blue-50 px-2 py-0.5 rounded-md">
                                  +{est.departments.length - 4} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-ub-blue-700">
                        {est._count?.guides || 0} Dedicated Guides
                      </span>
                      <Link
                        to={`/explore?establishmentId=${est.id}`}
                        className="text-xs font-bold text-slate-700 group-hover:text-ub-blue-700 flex items-center space-x-1"
                      >
                        <span>Explore Guides</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>

      {/* 3. Specialized ICT Certification Programs Spotlight */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-ub-blue-950 to-slate-900 text-white relative overflow-hidden border-t border-ub-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-gold-500/20 text-ub-gold-400 border border-ub-gold-500/30 text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Professional Training Tracks</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Specialized ICT Certification Programs
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                In addition to degree programs, the University of Buea runs internationally accredited certification academies at subsidized rates for students.
              </p>
            </div>

            <Link
              to="/explore?category=OTHER"
              className="px-6 py-3 bg-ub-gold-500 hover:bg-ub-gold-600 text-ub-blue-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center space-x-2 self-start md:self-auto"
            >
              <span>View Enrollment Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Cisco Network Academy',
                code: 'CCNA & IT Essentials',
                desc: 'Enterprise IP routing, advanced switching, cybersecurity essentials, and global Cisco verification.',
                icon: Network,
                badge: 'Cisco Accredited',
              },
              {
                title: 'Cybersecurity Assurance',
                code: 'InfoSec & Defense',
                desc: 'Threat landscape defense, ethical hacking protocols, vulnerability assessment, and digital forensics.',
                icon: Shield,
                badge: 'High Industry Demand',
              },
              {
                title: 'Database Administration',
                code: 'Oracle & MySQL Enterprise',
                desc: 'High-availability clustering, transactional integrity, SQL performance tuning, and backup recovery.',
                icon: Database,
                badge: 'Professional Track',
              },
              {
                title: 'Data Analysis & BI',
                code: 'Python, R & PowerBI',
                desc: 'Statistical data mining, business intelligence dashboards, predictive modeling, and ETL workflows.',
                icon: LineChart,
                badge: 'Analytics Track',
              },
            ].map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.title}
                  className="bg-white/5 border border-white/10 hover:border-ub-gold-400/50 rounded-2xl p-6 backdrop-blur transition-all hover:bg-white/10 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-ub-blue-800 text-ub-gold-400 flex items-center justify-center shadow">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ub-gold-500/20 text-ub-gold-300 border border-ub-gold-500/30">
                        {track.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{track.title}</h3>
                    <p className="text-xs font-semibold text-ub-gold-400">{track.code}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{track.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span>Evening & Weekend</span>
                    <Link
                      to="/explore?category=OTHER"
                      className="font-bold text-ub-gold-400 hover:text-white flex items-center space-x-1"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Calendar / Important Dates */}
      {importantDates.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-ub-blue-700 bg-ub-blue-50 px-3 py-1 rounded-full border border-ub-blue-200">
                  Campus Timetable
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
                  Key Semester Dates & Milestones
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Stay updated with official UB academic board deadlines.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {importantDates.map((item) => {
                const dateObj = new Date(item.eventDate);
                const day = dateObj.toLocaleDateString('en-US', { day: '2-digit' });
                const month = dateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                const year = dateObj.getFullYear();

                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl border border-slate-200/90 bg-slate-50 hover:bg-white hover:border-ub-blue-300 shadow-sm transition-all flex items-start space-x-4"
                  >
                    <div className="flex flex-col items-center justify-center w-14 h-16 rounded-xl bg-ub-blue-700 text-white flex-shrink-0 shadow-sm border border-ub-gold-500/30">
                      <span className="text-[10px] font-bold text-ub-gold-400 tracking-wider">{month}</span>
                      <span className="text-xl font-black leading-none">{day}</span>
                      <span className="text-[9px] text-slate-300 font-medium">{year}</span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">{item.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions (Accordion) */}
      {faqs.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-ub-gold-600 bg-ub-gold-50 px-3 py-1 rounded-full border border-ub-gold-200">
                Got Questions?
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Quick answers to common questions about matriculation, tuition, and Form B.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between font-bold text-slate-900 hover:text-ub-blue-700 transition-colors"
                    >
                      <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-ub-blue-700' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Call To Action Banner */}
      <section className="py-20 bg-gradient-to-br from-ub-blue-900 via-ub-blue-800 to-ub-blue-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-ub-gold-500/20 text-ub-gold-400 border border-ub-gold-500/30 text-xs font-bold tracking-wider uppercase">
            Start Navigating Today
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
            Ready to Breeze Through Your Academic Requirements?
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Create your student navigator account to save your progress, bookmark critical documents, and never miss a deadline.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/register"
              className="px-8 py-4 rounded-xl font-bold text-sm bg-ub-gold-500 hover:bg-ub-gold-600 text-ub-blue-950 shadow-lg hover:shadow-glow-gold transition-all"
            >
              Register Student Account
            </Link>
            <Link
              to="/explore"
              className="px-8 py-4 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur transition-all"
            >
              Browse Without Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
