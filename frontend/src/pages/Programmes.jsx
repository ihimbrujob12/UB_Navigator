import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Layers, Building2, ArrowRight, Search } from 'lucide-react';
import api from '../utils/api';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';

export const Programmes = () => {
  const [programmes, setProgrammes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgrammes = async () => {
      try {
        const res = await api.get('/programmes');
        setProgrammes(res.data);
      } catch (err) {
        console.error('Error fetching programmes:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProgrammes();
  }, []);

  const filteredProgrammes = programmes.filter((prog) => {
    const query = searchQuery.toLowerCase();
    return (
      prog.name.toLowerCase().includes(query) ||
      prog.code.toLowerCase().includes(query) ||
      prog.department?.name.toLowerCase().includes(query)
    );
  });

  if (loading) return <Loader message="Loading UB Programmes & Curricula..." />;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <BookOpen className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>DEGREE PROGRAMMES</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Curricula & Study Tracks
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Undergraduate, Professional, and Postgraduate degrees accredited at the University of Buea.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search programmes by name, code (e.g. BENG-CE, BSC-CS)..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            />
          </div>
        </div>

        {/* Programmes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProgrammes.map((prog) => (
            <motion.div
              key={prog.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-xs font-black bg-ub-blue-700 text-white shadow-sm">
                    {prog.code}
                  </span>
                  <span className="flex items-center space-x-1 text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{prog.duration}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {prog.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {prog.description}
                </p>

                <div className="pt-2 text-xs text-slate-500 space-y-1">
                  <p>
                    <strong className="text-slate-700">Department:</strong> {prog.department?.name}
                  </p>
                  <p>
                    <strong className="text-slate-700">Faculty:</strong>{' '}
                    {prog.department?.establishment?.shortName} - {prog.department?.establishment?.name}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-ub-blue-700">
                  {prog._count?.guides || 0} Guides
                </span>
                <Link
                  to={`/explore?programmeId=${prog.id}`}
                  className="text-xs font-bold text-ub-blue-700 hover:text-ub-blue-900 flex items-center space-x-1"
                >
                  <span>Explore Guides</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
