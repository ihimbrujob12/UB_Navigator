import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Mail,
  Phone,
  Shield,
  ExternalLink,
  GraduationCap,
  Calendar,
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-ub-blue-950 text-slate-300 pt-16 pb-12 border-t border-ub-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-ub-blue-800 flex items-center justify-center text-ub-gold-500 border border-ub-gold-500/30">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white">UB NAVIGATOR</span>
                <p className="text-xs text-ub-gold-400 font-semibold tracking-wider">THE PLACE TO BE</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              The premier digital process roadmap for University of Buea students. Guiding undergraduate and postgraduate scholars through admissions, registration, fees, and graduation.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Official Student Assistance Initiative</span>
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-ub-blue-800/80 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/explore" className="hover:text-ub-gold-400 transition-colors flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-slate-500" />
                  <span>All Academic Guides</span>
                </Link>
              </li>
              <li>
                <Link to="/establishments" className="hover:text-ub-gold-400 transition-colors flex items-center space-x-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                  <span>Faculties & Schools</span>
                </Link>
              </li>
              <li>
                <Link to="/departments" className="hover:text-ub-gold-400 transition-colors flex items-center space-x-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  <span>Academic Departments</span>
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="hover:text-ub-gold-400 transition-colors flex items-center space-x-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  <span>Degree Programmes</span>
                </Link>
              </li>
              <li>
                <Link to="/my-guides" className="hover:text-ub-gold-400 transition-colors flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>My Tracking Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Guide Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-ub-blue-800/80 pb-2">
              Process Categories
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Registration</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Form B Signing</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Tuition Fees</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Health Clinic</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Biometric ID</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Transcripts</span>
              <span className="px-2.5 py-1 rounded-lg bg-ub-blue-900 text-slate-300 border border-ub-blue-800">Graduation</span>
            </div>
          </div>

          {/* Campus Coordinates */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-ub-blue-800/80 pb-2">
              University Coordinates
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-ub-gold-500 flex-shrink-0 mt-0.5" />
                <span>P.O. Box 63, Molyko, Buea, South West Region, Cameroon</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-ub-gold-500 flex-shrink-0" />
                <span>+237 233 322 134</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-ub-gold-500 flex-shrink-0" />
                <span>info@ubuea.cm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ub-blue-900 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} University of Buea - All Academic & Administrative Rights Reserved.</p>
          <div className="flex space-x-6 text-slate-400">
            <span className="hover:text-ub-gold-400 cursor-pointer">Student Charter</span>
            <span className="hover:text-ub-gold-400 cursor-pointer">Bilingual Policy</span>
            <span className="hover:text-ub-gold-400 cursor-pointer">Security Desk</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
