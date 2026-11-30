import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Building2, BookOpen, Compass, ArrowRight, Search } from 'lucide-react';
import api from '../utils/api';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';

export const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [establishments, setEstablishments] = useState([]);
  const [selectedEstablishment, setSelectedEstablishment] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [deptRes, estRes] = await Promise.all([
          api.get('/departments'),
          api.get('/establishments'),
        ]);
        setDepartments(deptRes.data);
        setEstablishments(estRes.data);
      } catch (err) {
        console.error('Error fetching departments data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredDepartments = departments.filter((dept) => {
    const matchesEst = !selectedEstablishment || dept.establishmentId === parseInt(selectedEstablishment, 10);
    const matchesSearch = !searchQuery || dept.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesEst && matchesSearch;
  });

  if (loading) return <Loader message="Loading UB Departments..." />;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <Layers className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>ACADEMIC DEPARTMENTS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Academic Departments of UB
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Select your department to view undergraduate and postgraduate study tracks, course coordinators, and departmental Form B procedures.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter departments by name..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            />
          </div>

          <div>
            <select
              value={selectedEstablishment}
              onChange={(e) => setSelectedEstablishment(e.target.value)}
              aria-label="Filter by Faculty / School"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            >
              <option value="">All UB Faculties</option>
              {establishments.map((est) => (
                <option key={est.id} value={est.id}>
                  {est.shortName} - {est.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepartments.map((dept) => (
            <motion.div
              key={dept.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-ub-blue-50 text-ub-blue-800 border border-ub-blue-100">
                  {dept.establishment?.shortName}
                </span>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  Department of {dept.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Faculty: {dept.establishment?.name}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 flex items-center space-x-1">
                  <BookOpen className="w-3.5 h-3.5 text-ub-gold-600" />
                  <span>{dept._count?.programmes || 0} Degree Programmes</span>
                </span>
                <Link
                  to={`/explore?departmentId=${dept.id}`}
                  className="text-xs font-bold text-ub-blue-700 hover:text-ub-blue-900 flex items-center space-x-1"
                >
                  <span>Guides</span>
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
