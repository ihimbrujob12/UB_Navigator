import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, MapPin, Layers, BookOpen, ArrowRight, Compass } from 'lucide-react';
import api from '../utils/api';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';

export const Establishments = () => {
  const [establishments, setEstablishments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEstablishments = async () => {
      try {
        const res = await api.get('/establishments');
        setEstablishments(res.data);
      } catch (err) {
        console.error('Error fetching establishments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEstablishments();
  }, []);

  if (loading) return <Loader message="Loading University Faculties & Schools..." />;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <Building2 className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>CAMPUS ESTABLISHMENTS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Faculties, Colleges & Schools
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Discover the academic wings constituting the University of Buea, their locations on campus, and dedicated student processes.
          </p>
        </div>

        {/* Establishments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {establishments.map((est) => (
            <motion.div
              key={est.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image & Header Overlay */}
                <div className="relative h-52 bg-ub-blue-900 overflow-hidden">
                  {est.image ? (
                    <img
                      src={est.image}
                      alt={est.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-ub-gold-400">
                      <Building2 className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-xl bg-ub-gold-500 text-ub-blue-950 font-black text-sm shadow-md">
                      {est.shortName}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-ub-blue-700 transition-colors leading-tight">
                    {est.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {est.description}
                  </p>

                  <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <MapPin className="w-4 h-4 text-ub-blue-600 flex-shrink-0" />
                    <span className="truncate">{est.location}</span>
                  </div>
                </div>
              </div>

              {/* Footer Meta & Actions */}
              <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs font-semibold text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Layers className="w-3.5 h-3.5 text-ub-blue-700" />
                    <span>{est._count?.departments || 0} Depts</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Compass className="w-3.5 h-3.5 text-ub-gold-600" />
                    <span>{est._count?.guides || 0} Guides</span>
                  </span>
                </div>

                <Link
                  to={`/explore?establishmentId=${est.id}`}
                  className="px-3.5 py-1.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs font-bold rounded-xl shadow-sm flex items-center space-x-1 transition-colors"
                >
                  <span>View Guides</span>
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
