import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Phone, Mail, GraduationCap, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`border-t transition-colors ${
        darkMode
          ? 'bg-slate-950 border-slate-800/80 text-slate-400'
          : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/60 items-center justify-between">
          
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold font-['Space_Grotesk'] text-sm">
                CK
              </div>
              <span className="font-bold text-lg text-slate-100 font-['Space_Grotesk']">
                {personalInfo.name}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                1st Year BCA
              </span>
            </div>
            <p className="text-xs max-w-md text-slate-400">
              Bachelor of Computer Applications student at Christ Academy Institute for Advanced Studies (CAIAS), Bengaluru.
            </p>
          </div>

          {/* Contact Direct Links */}
          <div className="md:col-span-6 flex flex-wrap md:justify-end items-center gap-4 text-xs">
            <a
              id="footer-call-link"
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors font-mono font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 {personalInfo.phone}</span>
            </a>

            <a
              id="footer-email-link"
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span>{personalInfo.email}</span>
            </a>

            <button
              id="footer-back-to-top"
              onClick={scrollToTop}
              className={`p-2 rounded-xl border transition-all ${
                darkMode
                  ? 'border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300'
                  : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
              }`}
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Chirag K. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>CAIAS 1st Year BCA Portfolio</span>
            <span>•</span>
            <span>Bengaluru, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
