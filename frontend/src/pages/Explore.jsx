import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Sparkles, AlertCircle, FileSearch } from 'lucide-react';
import api from '../utils/api';
import { GuideCard } from '../components/GuideCard';
import { SearchBar } from '../components/SearchBar';
import { CardSkeleton } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';
import { useAuth } from '../context/AuthContext';

export const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const [guides, setGuides] = useState([]);
  const [establishments, setEstablishments] = useState([]);
  const [userProgressMap, setUserProgressMap] = useState({});
  const [loading, setLoading] = useState(true);

  // Filter States from URL query parameters or defaults
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedEstablishment, setSelectedEstablishment] = useState(
    searchParams.get('establishmentId') || ''
  );
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || '');

  // Load Establishments and user progress
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const estRes = await api.get('/establishments');
        setEstablishments(estRes.data);

        if (user) {
          const progRes = await api.get('/progress/my-guides');
          const map = {};
          progRes.data.forEach((p) => {
            map[p.guideId] = p;
          });
          setUserProgressMap(map);
        }
      } catch (err) {
        console.error('Initial explore data error:', err);
      }
    };

    fetchInitialData();
  }, [user]);

  // Fetch guides whenever filters change
  useEffect(() => {
    const fetchGuides = async () => {
      setLoading(true);
      try {
        const params = {};
        if (searchQuery) params.q = searchQuery;
        if (selectedCategory) params.category = selectedCategory;
        if (selectedEstablishment) params.establishmentId = selectedEstablishment;
        if (selectedLevel) params.level = selectedLevel;

        const res = await api.get('/guides', { params });
        setGuides(res.data);

        // Update URL query string
        setSearchParams(params, { replace: true });
      } catch (err) {
        console.error('Error fetching filtered guides:', err);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchGuides();
    }, 250);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, selectedCategory, selectedEstablishment, selectedLevel]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedEstablishment('');
    setSelectedLevel('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-ub-blue-50 text-ub-blue-700 text-xs font-bold border border-ub-blue-200">
            <Compass className="w-3.5 h-3.5 text-ub-gold-500" />
            <span>ACADEMIC DIRECTORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Explore All Campus Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Search procedures, Form B checklists, faculty office tips, and medical clearance requirements.
          </p>
        </div>

        {/* Global Search and Multi-Criteria Filters */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedEstablishment={selectedEstablishment}
          setSelectedEstablishment={setSelectedEstablishment}
          selectedLevel={selectedLevel}
          setSelectedLevel={setSelectedLevel}
          establishments={establishments}
          onReset={handleResetFilters}
        />

        {/* Results Count & Status */}
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-500 px-1">
          <div className="flex items-center space-x-2">
            <span>Found</span>
            <span className="px-2 py-0.5 rounded-md bg-ub-blue-50 text-ub-blue-700 font-bold border border-ub-blue-100">
              {guides.length}
            </span>
            <span>{guides.length === 1 ? 'guide matching criteria' : 'guides matching criteria'}</span>
          </div>
          {searchQuery && (
            <span className="text-xs text-slate-400 hidden sm:inline">
              Filtering for: &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {/* Guides Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : guides.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                progress={userProgressMap[guide.id]}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-8 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <FileSearch className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No Guides Found</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We couldn't find any guides matching your current search parameters. Try clearing some filters or searching for terms like &ldquo;Form B&rdquo;, &ldquo;Fees&rdquo;, or &ldquo;Medical&rdquo;.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-ub-blue-700 hover:bg-ub-blue-800 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
