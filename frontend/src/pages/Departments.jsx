import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers, Building2, BookOpen, Compass, ArrowRight, Search, Sparkles } from 'lucide-react';
import api from '../utils/api';
import { BackgroundGlow } from '../components/Effects';
import { UB_DEPARTMENTS_DATA, UB_ESTABLISHMENTS_DATA, getEstCategory } from '../data/ubEstablishmentsData';

export const Departments = () => {
  const [departments, setDepartments] = useState(UB_DEPARTMENTS_DATA);
  const [establishments, setEstablishments] = useState(UB_ESTABLISHMENTS_DATA);
  const [selectedEstablishment, setSelectedEstablishment] = useState('');
  const [deptType, setDeptType] = useState('ALL'); // ALL, FACULTY, COLLEGE, ICT
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [deptRes, estRes] = await Promise.allSettled([
          api.get('/departments'),
          api.get('/establishments'),
        ]);
        if (deptRes.status === 'fulfilled' && Array.isArray(deptRes.value.data) && deptRes.value.data.length > 0) {
          setDepartments(deptRes.value.data);
        }
        if (estRes.status === 'fulfilled' && Array.isArray(estRes.value.data) && estRes.value.data.length > 0) {
          setEstablishments(estRes.value.data);
        }
      } catch (err) {
        console.warn('Backend server offline or unreachable; using official UB dataset:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const facultyCount = departments.filter((d) => getEstCategory(d.establishment?.shortName) === 'FACULTY').length;
  const collegeCount = departments.filter((d) => getEstCategory(d.establishment?.shortName) === 'COLLEGE').length;
  const ictCount = departments.filter((d) => getEstCategory(d.establishment?.shortName) === 'ICT').length;

  const filteredDepartments = departments.filter((dept) => {
    const estShort = dept.establishment?.shortName || '';
    const category = getEstCategory(estShort);

    const matchesCategory =
      deptType === 'ALL' ||
      (deptType === 'FACULTY' && category === 'FACULTY') ||
      (deptType === 'COLLEGE' && category === 'COLLEGE') ||
      (deptType === 'ICT' && category === 'ICT');

    const matchesEst = !selectedEstablishment || dept.establishmentId === parseInt(selectedEstablishment, 10);
    const matchesSearch =
      !searchQuery ||
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (dept.code && dept.code.toLowerCase().includes(searchQuery.toLowerCase())) ||
      estShort.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesEst && matchesSearch;
  });

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <Layers className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>ACADEMIC DEPARTMENTS & DIVISIONS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Academic Departments of UB
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Comprehensive directory of all 82 academic departments across the 8 Faculties, 4 Colleges/Schools, and ICT Certification Academy.
          </p>
        </div>

        {/* Group Type Selector Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm gap-1">
            <button
              onClick={() => setDeptType('ALL')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                deptType === 'ALL'
                  ? 'bg-ub-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              All Departments ({departments.length})
            </button>
            <button
              onClick={() => setDeptType('FACULTY')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                deptType === 'FACULTY'
                  ? 'bg-ub-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              1. Faculties ({facultyCount})
            </button>
            <button
              onClick={() => setDeptType('COLLEGE')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                deptType === 'COLLEGE'
                  ? 'bg-ub-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              2. Colleges & Schools ({collegeCount})
            </button>
            <button
              onClick={() => setDeptType('ICT')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                deptType === 'ICT'
                  ? 'bg-ub-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              3. ICT Academy ({ictCount})
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search department name or code (e.g. Computer Science, ENG, ECN, LAW, VM)..."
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
              <option value="">All Establishments</option>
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
          {filteredDepartments.map((dept) => {
            const estShort = dept.establishment?.shortName || '';
            const category = getEstCategory(estShort);

            return (
              <motion.div
                key={dept.id}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-ub-gold-500 text-ub-blue-950 shadow-sm">
                      {estShort}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {category === 'FACULTY' ? 'Deanery' : category === 'COLLEGE' ? 'Directorship' : 'Academy'}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {dept.name}
                  </h3>

                  <p className="text-xs text-slate-500 flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-ub-blue-700 flex-shrink-0" />
                    <span className="truncate">{dept.establishment?.name}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5 text-ub-gold-600" />
                    <span>{dept._count?.programmes || 0} Degree Tracks</span>
                  </span>
                  <Link
                    to={`/explore?departmentId=${dept.id}`}
                    className="text-xs font-bold text-ub-blue-700 hover:text-ub-blue-900 flex items-center space-x-1"
                  >
                    <span>View Guides</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
