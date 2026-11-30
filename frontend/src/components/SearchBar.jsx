import React from 'react';
import { Search, X, Filter, Building2, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = [
  { label: 'All Categories', value: '' },
  { label: 'Registration', value: 'REGISTRATION' },
  { label: 'Tuition Fees', value: 'FEES' },
  { label: 'Medical Clearance', value: 'MEDICAL' },
  { label: 'Student ID Card', value: 'ID_CARD' },
  { label: 'Graduation & Clearance', value: 'CLEARANCE' },
  { label: 'Admissions', value: 'ADMISSION' },
  { label: 'Accommodation', value: 'ACCOMMODATION' },
  { label: 'Exams & Results', value: 'EXAMS' },
];

export const SearchBar = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedEstablishment,
  setSelectedEstablishment,
  selectedLevel,
  setSelectedLevel,
  establishments = [],
  onReset,
}) => {
  const hasActiveFilters =
    searchQuery || selectedCategory || selectedEstablishment || selectedLevel;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-6 space-y-4">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-ub-blue-600" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search guides, procedures, Form B, medicals, bursar office..."
          className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-ub-blue-600 focus:bg-white transition-all shadow-inner"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Selectors Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Category Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Process Category</label>
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Process Category"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Establishment Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Faculty / School</label>
          <div className="relative">
            <select
              value={selectedEstablishment}
              onChange={(e) => setSelectedEstablishment(e.target.value)}
              aria-label="Faculty / School"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            >
              <option value="">All UB Establishments</option>
              {establishments.map((est) => (
                <option key={est.id} value={est.id}>
                  {est.shortName} - {est.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Level Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Academic Level</label>
          <div className="relative">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              aria-label="Academic Level"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-ub-blue-600"
            >
              <option value="">All Levels</option>
              <option value="200">Level 200 (Freshman)</option>
              <option value="300">Level 300 (Sophomore)</option>
              <option value="400">Level 400 (Junior / Final)</option>
              <option value="500">Level 500 (Engineering/Medical)</option>
              <option value="600">Level 600 (Postgraduate/MD)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Pill Quick Filters & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center space-x-1">
            <SlidersHorizontal className="w-3 h-3" />
            <span>Popular:</span>
          </span>
          {['REGISTRATION', 'FEES', 'MEDICAL', 'ID_CARD'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-ub-blue-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center space-x-1 text-xs font-bold text-rose-600 hover:text-rose-700 px-2 py-1 rounded-lg hover:bg-rose-50 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
