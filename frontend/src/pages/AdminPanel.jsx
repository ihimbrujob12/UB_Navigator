import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit,
  Building2,
  BookOpen,
  Calendar,
  Bell,
  HelpCircle,
  Layers,
  Sparkles,
  CheckCircle2,
  ListOrdered,
  X,
  AlertCircle,
  Eye,
  Users,
} from 'lucide-react';
import api from '../utils/api';
import { Loader } from '../components/Loader';
import { BackgroundGlow } from '../components/Effects';

export const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('STATS'); // STATS, GUIDES, ESTABLISHMENTS, ANNOUNCEMENTS, DATES, FAQS
  const [stats, setStats] = useState(null);
  const [guides, setGuides] = useState([]);
  const [establishments, setEstablishments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [dates, setDates] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');

  // Guide Creation Modal State
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [newGuide, setNewGuide] = useState({
    title: '',
    category: 'REGISTRATION',
    summary: '',
    establishmentId: '',
    level: '200',
    steps: [{ stepNumber: 1, title: '', description: '', locationTip: '' }],
    requirements: [''],
  });

  // Establishment Creation Modal State
  const [isEstModalOpen, setIsEstModalOpen] = useState(false);
  const [newEst, setNewEst] = useState({
    name: '',
    shortName: '',
    description: '',
    location: '',
  });

  // Announcement Modal State
  const [isAnnModalOpen, setIsAnnModalOpen] = useState(false);
  const [newAnn, setNewAnn] = useState({
    title: '',
    content: '',
    isUrgent: false,
  });

  // Important Date Modal State
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [newDate, setNewDate] = useState({
    title: '',
    eventDate: '',
    description: '',
  });

  // FAQ Modal State
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [newFaq, setNewFaq] = useState({
    question: '',
    answer: '',
  });

  const loadAllAdminData = async () => {
    try {
      const [statsRes, guidesRes, estRes, annRes, datesRes, faqsRes] = await Promise.all([
        api.get('/stats'),
        api.get('/guides?isPublished=true'),
        api.get('/establishments'),
        api.get('/announcements'),
        api.get('/important-dates'),
        api.get('/faqs'),
      ]);

      setStats(statsRes.data);
      setGuides(guidesRes.data);
      setEstablishments(estRes.data);
      setAnnouncements(annRes.data);
      setDates(datesRes.data);
      setFaqs(faqsRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  // ------------------ CRUD HANDLERS ------------------
  // Create Guide
  const handleCreateGuide = async (e) => {
    e.preventDefault();
    try {
      await api.post('/guides', {
        ...newGuide,
        steps: newGuide.steps.filter((s) => s.title.trim()),
        requirements: newGuide.requirements.filter((r) => r.trim()).map((r) => ({ name: r })),
      });
      notify('New Guide successfully published!');
      setIsGuideModalOpen(false);
      setNewGuide({
        title: '',
        category: 'REGISTRATION',
        summary: '',
        establishmentId: '',
        level: '200',
        steps: [{ stepNumber: 1, title: '', description: '', locationTip: '' }],
        requirements: [''],
      });
      loadAllAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating guide');
    }
  };

  const handleDeleteGuide = async (id) => {
    if (!window.confirm('Delete this guide? All student progress linked to it will also be deleted.')) return;
    try {
      await api.delete(`/guides/${id}`);
      notify('Guide deleted');
      loadAllAdminData();
    } catch (err) {
      alert('Error deleting guide');
    }
  };

  // Create Establishment
  const handleCreateEstablishment = async (e) => {
    e.preventDefault();
    try {
      await api.post('/establishments', newEst);
      notify('Establishment created successfully!');
      setIsEstModalOpen(false);
      setNewEst({ name: '', shortName: '', description: '', location: '' });
      loadAllAdminData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating establishment');
    }
  };

  const handleDeleteEstablishment = async (id) => {
    if (!window.confirm('Delete this establishment?')) return;
    try {
      await api.delete(`/establishments/${id}`);
      notify('Establishment deleted');
      loadAllAdminData();
    } catch (err) {
      alert('Error deleting establishment');
    }
  };

  // Create Announcement
  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await api.post('/announcements', newAnn);
      notify('Announcement broadcasted!');
      setIsAnnModalOpen(false);
      setNewAnn({ title: '', content: '', isUrgent: false });
      loadAllAdminData();
    } catch (err) {
      alert('Error creating announcement');
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm('Delete announcement?')) return;
    try {
      await api.delete(`/announcements/${id}`);
      notify('Announcement deleted');
      loadAllAdminData();
    } catch (err) {
      alert('Error deleting announcement');
    }
  };

  // Create Date
  const handleCreateDate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/important-dates', newDate);
      notify('Academic Date added!');
      setIsDateModalOpen(false);
      setNewDate({ title: '', eventDate: '', description: '' });
      loadAllAdminData();
    } catch (err) {
      alert('Error adding date');
    }
  };

  const handleDeleteDate = async (id) => {
    if (!window.confirm('Delete date entry?')) return;
    try {
      await api.delete(`/important-dates/${id}`);
      notify('Date deleted');
      loadAllAdminData();
    } catch (err) {
      alert('Error deleting date');
    }
  };

  // Create FAQ
  const handleCreateFaq = async (e) => {
    e.preventDefault();
    try {
      await api.post('/faqs', newFaq);
      notify('FAQ added!');
      setIsFaqModalOpen(false);
      setNewFaq({ question: '', answer: '' });
      loadAllAdminData();
    } catch (err) {
      alert('Error adding FAQ');
    }
  };

  const handleDeleteFaq = async (id) => {
    if (!window.confirm('Delete FAQ?')) return;
    try {
      await api.delete(`/faqs/${id}`);
      notify('FAQ deleted');
      loadAllAdminData();
    } catch (err) {
      alert('Error deleting FAQ');
    }
  };

  if (loading) return <Loader message="Loading Admin Panel System..." />;

  return (
    <div className="relative min-h-screen py-12">
      <BackgroundGlow />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                UB Navigator Administration
              </h1>
              <p className="text-xs text-slate-500">
                Central management for academic guides, faculties, announcements, and timetables.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                try {
                  const res = await api.post('/admin/seed');
                  notify(res.data.message || 'Official UB data seeded to Firestore!');
                  loadAllAdminData();
                } catch (err) {
                  alert(err.response?.data?.message || 'Error seeding Firestore');
                }
              }}
              className="px-4 py-2 bg-ub-blue-50 hover:bg-ub-blue-100 text-ub-blue-800 border border-ub-blue-200 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-ub-gold-600" />
              <span>Sync Official UB Data to Firestore</span>
            </button>

            {notification && (
              <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl animate-bounce">
                {notification}
              </div>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
          {[
            { id: 'STATS', label: 'System Overview', icon: Sparkles },
            { id: 'GUIDES', label: `Guides (${guides.length})`, icon: BookOpen },
            { id: 'ESTABLISHMENTS', label: `Faculties (${establishments.length})`, icon: Building2 },
            { id: 'ANNOUNCEMENTS', label: `Notices (${announcements.length})`, icon: Bell },
            { id: 'DATES', label: `Academic Dates (${dates.length})`, icon: Calendar },
            { id: 'FAQS', label: `FAQs (${faqs.length})`, icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? 'bg-ub-blue-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: SYSTEM OVERVIEW STATS */}
        {activeTab === 'STATS' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Students</span>
                <p className="text-3xl font-black text-ub-blue-900">{stats?.totalStudents || 0}</p>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Enrolled & Verified</span>
                </span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Guides</span>
                <p className="text-3xl font-black text-ub-blue-900">{stats?.totalGuides || 0}</p>
                <span className="text-[11px] text-ub-blue-600 font-semibold">Published Procedures</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Faculties / Schools</span>
                <p className="text-3xl font-black text-ub-blue-900">{stats?.totalEstablishments || 0}</p>
                <span className="text-[11px] text-slate-500 font-semibold">UB Campus Arms</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Guide Views</span>
                <p className="text-3xl font-black text-amber-600">{stats?.totalViews || 0}</p>
                <span className="text-[11px] text-slate-500 font-semibold">Reader Consultations</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900">Guides Distribution by Process Category</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats?.categoriesCount?.map((c) => (
                  <div key={c.category} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-xs font-bold uppercase text-slate-500">{c.category}</p>
                    <p className="text-xl font-black text-ub-blue-900 mt-1">{c._count.id} Guides</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GUIDES MANAGEMENT */}
        {activeTab === 'GUIDES' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Academic Guides Directory</h2>
              <button
                onClick={() => setIsGuideModalOpen(true)}
                className="px-4 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Guide</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
                    <tr>
                      <th className="py-3 px-4">Title & Slug</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Faculty</th>
                      <th className="py-3 px-4">Steps</th>
                      <th className="py-3 px-4">Views</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {guides.map((g) => (
                      <tr key={g.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-900">{g.title}</p>
                          <p className="text-[11px] text-slate-400">/{g.slug}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-ub-blue-50 text-ub-blue-800">
                            {g.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {g.establishment?.shortName || 'General Campus'}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {g._count?.steps || g.steps?.length || 0} steps
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{g.views}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleDeleteGuide(g.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete Guide"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ESTABLISHMENTS */}
        {activeTab === 'ESTABLISHMENTS' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Establishments (Faculties & Colleges)</h2>
              <button
                onClick={() => setIsEstModalOpen(true)}
                className="px-4 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Establishment</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {establishments.map((e) => (
                <div key={e.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 rounded-lg bg-ub-gold-500 text-ub-blue-950 font-black text-xs">
                      {e.shortName}
                    </span>
                    <button
                      onClick={() => handleDeleteEstablishment(e.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="font-bold text-slate-900">{e.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{e.description}</p>
                  <p className="text-[11px] text-slate-400 font-medium">{e.location}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ANNOUNCEMENTS */}
        {activeTab === 'ANNOUNCEMENTS' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Campus Alerts & Announcements</h2>
              <button
                onClick={() => setIsAnnModalOpen(true)}
                className="px-4 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Post Announcement</span>
              </button>
            </div>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className={`bg-white rounded-2xl border p-5 shadow-sm flex items-start justify-between ${
                    ann.isUrgent ? 'border-rose-300 ring-1 ring-rose-200' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-1 pr-4">
                    <div className="flex items-center space-x-2">
                      {ann.isUrgent && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700">
                          URGENT
                        </span>
                      )}
                      <h4 className="font-bold text-slate-900 text-sm">{ann.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{ann.content}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteAnnouncement(ann.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: IMPORTANT DATES */}
        {activeTab === 'DATES' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Academic Calendar Dates</h2>
              <button
                onClick={() => setIsDateModalOpen(true)}
                className="px-4 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Important Date</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dates.map((d) => (
                <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-ub-blue-700">
                      {new Date(d.eventDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm">{d.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{d.description}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteDate(d.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FAQS */}
        {activeTab === 'FAQS' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
              <button
                onClick={() => setIsFaqModalOpen(true)}
                className="px-4 py-2 bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add New FAQ</span>
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start justify-between">
                  <div className="space-y-1 pr-4">
                    <h4 className="font-bold text-slate-900 text-sm">{faq.question}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteFaq(faq.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* MODAL: CREATE GUIDE */}
      {isGuideModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Publish New Academic Guide</h3>
              <button onClick={() => setIsGuideModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGuide} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Guide Title</label>
                <input
                  type="text"
                  value={newGuide.title}
                  onChange={(e) => setNewGuide({ ...newGuide, title: e.target.value })}
                  placeholder="e.g. End of Semester CA Grievance & Grade Verification"
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newGuide.category}
                    onChange={(e) => setNewGuide({ ...newGuide, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="REGISTRATION">REGISTRATION</option>
                    <option value="FEES">FEES</option>
                    <option value="MEDICAL">MEDICAL</option>
                    <option value="ID_CARD">ID_CARD</option>
                    <option value="CLEARANCE">CLEARANCE</option>
                    <option value="ADMISSION">ADMISSION</option>
                    <option value="EXAMS">EXAMS</option>
                    <option value="RESULTS">RESULTS</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Faculty</label>
                  <select
                    value={newGuide.establishmentId}
                    onChange={(e) => setNewGuide({ ...newGuide, establishmentId: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="">Campus-wide</option>
                    {establishments.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Level</label>
                  <select
                    value={newGuide.level}
                    onChange={(e) => setNewGuide({ ...newGuide, level: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="200">Level 200</option>
                    <option value="300">Level 300</option>
                    <option value="400">Level 400</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Summary Overview</label>
                <textarea
                  rows={2}
                  value={newGuide.summary}
                  onChange={(e) => setNewGuide({ ...newGuide, summary: e.target.value })}
                  placeholder="Concise overview explaining who needs this procedure and the final outcome..."
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              {/* Dynamic Steps */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Numbered Steps ({newGuide.steps.length})
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setNewGuide({
                        ...newGuide,
                        steps: [
                          ...newGuide.steps,
                          {
                            stepNumber: newGuide.steps.length + 1,
                            title: '',
                            description: '',
                            locationTip: '',
                          },
                        ],
                      })
                    }
                    className="text-xs font-bold text-ub-blue-700 hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Step</span>
                  </button>
                </div>

                {newGuide.steps.map((st, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-ub-blue-800">
                      <span>Step {idx + 1}</span>
                      {newGuide.steps.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setNewGuide({
                              ...newGuide,
                              steps: newGuide.steps.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-rose-600 hover:text-rose-800"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      placeholder="Step Title (e.g. Deposit Form B at HOD Secretariat)"
                      value={st.title}
                      onChange={(e) => {
                        const updated = [...newGuide.steps];
                        updated[idx].title = e.target.value;
                        setNewGuide({ ...newGuide, steps: updated });
                      }}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <textarea
                      placeholder="Detailed instructions for the student..."
                      rows={2}
                      value={st.description}
                      onChange={(e) => {
                        const updated = [...newGuide.steps];
                        updated[idx].description = e.target.value;
                        setNewGuide({ ...newGuide, steps: updated });
                      }}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Campus Location Tip (e.g. Block B, First Floor, Room 104)"
                      value={st.locationTip}
                      onChange={(e) => {
                        const updated = [...newGuide.steps];
                        updated[idx].locationTip = e.target.value;
                        setNewGuide({ ...newGuide, steps: updated });
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* Dynamic Requirements */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-700 uppercase">
                    Required Documents Checklist
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setNewGuide({
                        ...newGuide,
                        requirements: [...newGuide.requirements, ''],
                      })
                    }
                    className="text-xs font-bold text-ub-blue-700 hover:underline flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                {newGuide.requirements.map((req, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="e.g. 4 passport-size photographs (white background)"
                      value={req}
                      onChange={(e) => {
                        const updated = [...newGuide.requirements];
                        updated[idx] = e.target.value;
                        setNewGuide({ ...newGuide, requirements: updated });
                      }}
                      className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    />
                    {newGuide.requirements.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setNewGuide({
                            ...newGuide,
                            requirements: newGuide.requirements.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsGuideModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-ub-blue-700 hover:bg-ub-blue-800 text-white rounded-xl shadow"
                >
                  Publish Guide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE ESTABLISHMENT */}
      {isEstModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-900">Add Establishment</h3>
              <button onClick={() => setIsEstModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateEstablishment} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Faculty of Social and Management Sciences"
                  value={newEst.name}
                  onChange={(e) => setNewEst({ ...newEst, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Acronym / Short Name</label>
                <input
                  type="text"
                  placeholder="e.g. FSMS"
                  value={newEst.shortName}
                  onChange={(e) => setNewEst({ ...newEst, shortName: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs uppercase"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Campus Location</label>
                <input
                  type="text"
                  placeholder="e.g. Main Quadrangle, Building C"
                  value={newEst.location}
                  onChange={(e) => setNewEst({ ...newEst, location: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Brief summary..."
                  value={newEst.description}
                  onChange={(e) => setNewEst({ ...newEst, description: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEstModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-ub-blue-700 text-white rounded-xl shadow"
                >
                  Save Establishment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE ANNOUNCEMENT */}
      {isAnnModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-900">Post Announcement</h3>
              <button onClick={() => setIsAnnModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  placeholder="Announcement Title"
                  value={newAnn.title}
                  onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Content</label>
                <textarea
                  rows={3}
                  placeholder="Detailed message..."
                  value={newAnn.content}
                  onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <label className="flex items-center space-x-2 text-xs font-bold text-rose-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={newAnn.isUrgent}
                  onChange={(e) => setNewAnn({ ...newAnn, isUrgent: e.target.checked })}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
                <span>Mark as Urgent Notice (Highlighted on Home Banner)</span>
              </label>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAnnModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-ub-blue-700 text-white rounded-xl shadow"
                >
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE DATE */}
      {isDateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-900">Add Academic Date</h3>
              <button onClick={() => setIsDateModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateDate} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Event Title</label>
                <input
                  type="text"
                  placeholder="e.g. End of First Semester Final Exams"
                  value={newDate.title}
                  onChange={(e) => setNewDate({ ...newDate, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Event Date</label>
                <input
                  type="date"
                  value={newDate.eventDate}
                  onChange={(e) => setNewDate({ ...newDate, eventDate: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Details for students..."
                  value={newDate.description}
                  onChange={(e) => setNewDate({ ...newDate, description: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsDateModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-ub-blue-700 text-white rounded-xl shadow"
                >
                  Save Date
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE FAQ */}
      {isFaqModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-bold text-slate-900">Add New FAQ</h3>
              <button onClick={() => setIsFaqModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateFaq} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Question</label>
                <input
                  type="text"
                  placeholder="e.g. Can I pay tuition in three installments?"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Answer</label>
                <textarea
                  rows={3}
                  placeholder="Authoritative answer..."
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border rounded-xl text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsFaqModalOpen(false)}
                  className="px-3 py-1.5 text-xs font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-ub-blue-700 text-white rounded-xl shadow"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
