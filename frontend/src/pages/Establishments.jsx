import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2, MapPin, Layers, ArrowRight, Compass,
  GraduationCap, BookOpen, Cpu, ExternalLink,
} from 'lucide-react';
import api from '../utils/api';
import { BackgroundGlow } from '../components/Effects';
import { UB_ESTABLISHMENTS_DATA, getEstCategory } from '../data/ubEstablishmentsData';

/* ─── single establishment card ────────────────────────────────── */
const EstCard = ({ est }) => {
  const category = getEstCategory(est);

  const badgeLabel =
    category === 'FACULTY'
      ? 'Faculty · Headed by Dean'
      : category === 'COLLEGE'
      ? 'College / School · Headed by Director'
      : 'ICT Certification Academy';

  const badgeBg =
    category === 'FACULTY'
      ? 'bg-ub-blue-700'
      : category === 'COLLEGE'
      ? 'bg-emerald-700'
      : 'bg-violet-700';

  const depts = est.departments || [];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
    >
      {/* Top Image / Banner */}
      <div className="relative h-48 bg-ub-blue-900 overflow-hidden flex-shrink-0">
        {est.image ? (
          <img
            src={est.image}
            alt={est.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ub-gold-400">
            <Building2 className="w-14 h-14" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent" />

        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-1.5">
          <span className="px-3 py-1 rounded-xl bg-ub-gold-500 text-ub-blue-950 font-black text-sm shadow-md leading-none">
            {est.shortName}
          </span>
          <span className={`px-2.5 py-1 rounded-xl ${badgeBg} text-white font-bold text-[10px] leading-none shadow-sm`}>
            {badgeLabel}
          </span>
        </div>

        {/* Location at bottom of photo */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs text-white/90 font-medium truncate">
          <MapPin className="w-3.5 h-3.5 text-ub-gold-400 flex-shrink-0" />
          <span className="truncate">{est.location}</span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 group-hover:text-ub-blue-700 transition-colors leading-snug">
            {est.name}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
            {est.description}
          </p>

          {/* Official citations / references */}
          {est.citations && est.citations.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1">
              {est.citations.map((c, i) => (
                <a
                  key={i}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-ub-blue-700 hover:text-ub-blue-900 bg-ub-blue-50/80 hover:bg-ub-blue-100 px-2 py-0.5 rounded border border-ub-blue-200 transition-colors"
                >
                  <span>Ref: {c.title}</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Academic Departments List */}
        {depts.length > 0 && (
          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {est.shortName === 'ASTI' ? 'Academic Divisions' : 'Departments & Programs'}
              </span>
              <span className="text-[10px] font-bold bg-ub-blue-50 text-ub-blue-800 px-2 py-0.5 rounded-full border border-ub-blue-200">
                {depts.length} accredited
              </span>
            </div>
            <ul className="space-y-1 max-h-36 overflow-y-auto pr-1">
              {depts.map((dept) => (
                <li key={dept.id || dept.name}>
                  <Link
                    to={`/explore?departmentId=${dept.id}`}
                    title={`View roadmaps and student guides for ${dept.name}`}
                    className="flex items-start gap-1.5 text-[11px] text-slate-600 hover:text-ub-blue-700 transition-colors py-0.5 group/item"
                  >
                    <span className="mt-0.5 text-ub-gold-500 font-black leading-none flex-shrink-0">•</span>
                    <span className="leading-tight group-hover/item:underline underline-offset-2">{dept.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-ub-blue-600" />
            {depts.length} Depts
          </span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-ub-gold-600" />
            {est._count?.guides || 4} Guides
          </span>
        </div>
        <Link
          to={`/explore?establishmentId=${est.id}`}
          className="px-3 py-1.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-[11px] font-bold rounded-xl flex items-center gap-1 transition-colors shadow-sm"
        >
          View Guides <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  );
};

/* ─── section block ─────────────────────────────────────────────── */
const Section = ({ icon: Icon, number, title, subtitle, accentClass, items }) => {
  if (!items.length) return null;
  return (
    <div className="space-y-5">
      {/* section heading */}
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-2xl ${accentClass} flex items-center justify-center flex-shrink-0 shadow-sm`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-0.5">
            Section {number}
          </p>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
            {title}
            <span className="ml-2 text-sm font-semibold text-slate-400">({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
      </div>

      {/* cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((est) => (
          <EstCard key={est.id || est.shortName} est={est} />
        ))}
      </div>
    </div>
  );
};

/* ─── main page ─────────────────────────────────────────────────── */
export const Establishments = () => {
  const [establishments, setEstablishments] = useState(UB_ESTABLISHMENTS_DATA);
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    api.get('/establishments')
      .then((res) => {
        if (res.data && Array.isArray(res.data) && res.data.length > 0) {
          // Merge dynamic counts / backend records while preserving rich departments and citations
          const merged = UB_ESTABLISHMENTS_DATA.map((staticEst) => {
            const live = res.data.find(
              (b) => b.shortName === staticEst.shortName || b.id === staticEst.id
            );
            if (!live) return staticEst;
            return {
              ...staticEst,
              ...live,
              departments:
                live.departments && live.departments.length > 0
                  ? live.departments
                  : staticEst.departments,
              _count: {
                departments: staticEst.departments.length,
                guides: live._count?.guides || staticEst._count?.guides || 4,
              },
            };
          });
          setEstablishments(merged);
        }
      })
      .catch((err) => {
        console.warn('Backend server offline or unreachable; using official UB dataset:', err.message);
      });
  }, []);

  const faculties = establishments.filter((e) => getEstCategory(e) === 'FACULTY');
  const colleges  = establishments.filter((e) => getEstCategory(e) === 'COLLEGE');
  const ict       = establishments.filter((e) => getEstCategory(e) === 'ICT');

  const filters = [
    { key: 'ALL',     label: 'All Wings',            count: establishments.length },
    { key: 'FACULTY', label: '1. Faculties (Deans)', count: faculties.length },
    { key: 'COLLEGE', label: '2. Colleges & Schools (Directors)', count: colleges.length },
    { key: 'ICT',     label: '3. ICT Certification Academy', count: ict.length },
  ];

  const showFaculties = filterType === 'ALL' || filterType === 'FACULTY';
  const showColleges  = filterType === 'ALL' || filterType === 'COLLEGE';
  const showIct       = filterType === 'ALL' || filterType === 'ICT';

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* ── Page Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <Building2 className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>CAMPUS ESTABLISHMENTS DIRECTORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Faculties, Colleges & Schools of UB
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Official academic arms of the University of Buea — 8 Faculties headed by Deans,
            4 Colleges & Schools headed by Directors, plus specialized industry-grade ICT Certification programs.
          </p>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap p-1.5 bg-slate-200/70 rounded-2xl border border-slate-200 gap-1 shadow-inner">
            {filters.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => setFilterType(key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  filterType === key
                    ? 'bg-ub-blue-700 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </div>

        {/* ── Sections ── */}
        <div className="space-y-14">

          {showFaculties && (
            <Section
              icon={GraduationCap}
              number="1"
              title="Faculties"
              subtitle="Headed by Deans — undergraduate, masters, and doctorate degree programmes across 54 departments"
              accentClass="bg-ub-blue-700"
              items={faculties}
            />
          )}

          {showColleges && (
            <>
              {/* divider only when both sections show */}
              {showFaculties && (
                <hr className="border-slate-200" />
              )}
              <Section
                icon={BookOpen}
                number="2"
                title="Colleges & Schools"
                subtitle="Headed by Directors — professional technological training, teacher colleges, and ASTI translation/interpretation"
                accentClass="bg-emerald-700"
                items={colleges}
              />
            </>
          )}

          {showIct && (
            <>
              {(showFaculties || showColleges) && (
                <hr className="border-slate-200" />
              )}
              <Section
                icon={Cpu}
                number="3"
                title="ICT Certification Programs"
                subtitle="Industry-standard professional certification tracks run by the UB Information Technology Centre (ITC)"
                accentClass="bg-violet-700"
                items={ict}
              />
            </>
          )}

        </div>
      </div>
    </div>
  );
};
