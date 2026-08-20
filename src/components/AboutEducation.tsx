import React, { useState } from 'react';
import { educationInfo, personalInfo } from '../data/portfolioData';
import {
  GraduationCap,
  BookOpen,
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
  Code2,
  Terminal,
  Cpu,
  Database,
  Globe,
  Binary,
} from 'lucide-react';

interface AboutEducationProps {
  darkMode: boolean;
}

export const AboutEducation: React.FC<AboutEducationProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'vision'>('overview');

  const subjectIcons: Record<string, React.ReactNode> = {
    'Programming in C & C++': <Terminal className="w-4 h-4 text-blue-400" />,
    'Computer Concepts & Office Automation': <Cpu className="w-4 h-4 text-emerald-400" />,
    'Discrete Mathematics': <Binary className="w-4 h-4 text-amber-400" />,
    'Web Technologies (HTML5, CSS3, JS)': <Globe className="w-4 h-4 text-indigo-400" />,
    'Data Structures & Algorithms (Intro)': <Code2 className="w-4 h-4 text-cyan-400" />,
    'Database Management Systems (DBMS)': <Database className="w-4 h-4 text-purple-400" />,
  };

  return (
    <section id="about" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background & Story</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            1st Year BCA at{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              CAIAS Bengaluru
            </span>
          </h2>
          <p
            className={`mt-3 text-base sm:text-lg ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Building deep computer science fundamentals, exploring software systems, and transforming theoretical knowledge into interactive software applications.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex gap-2 mb-8 border-b border-slate-800 pb-2 overflow-x-auto">
          <button
            id="tab-btn-academic-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : darkMode
                ? 'text-slate-400 hover:text-white hover:bg-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Academic Profile & Journey
          </button>
          <button
            id="tab-btn-curriculum"
            onClick={() => setActiveTab('curriculum')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'curriculum'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : darkMode
                ? 'text-slate-400 hover:text-white hover:bg-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            1st Year Core Subjects & Labs
          </button>
          <button
            id="tab-btn-vision"
            onClick={() => setActiveTab('vision')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'vision'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : darkMode
                ? 'text-slate-400 hover:text-white hover:bg-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            My Vision & Goals
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* College Card */}
            <div
              id="education-college-card"
              className={`lg:col-span-7 rounded-2xl p-6 sm:p-8 border transition-all ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-md text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {educationInfo.degree}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  {educationInfo.year}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] mb-2">
                {educationInfo.institution}
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{educationInfo.location}</span>
              </div>

              <p
                className={`text-sm sm:text-base leading-relaxed mb-6 ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {educationInfo.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-800/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Academic Highlights
                </h4>
                {educationInfo.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats & Bio Card */}
            <div
              id="education-bio-card"
              className={`lg:col-span-5 rounded-2xl p-6 sm:p-8 border flex flex-col justify-between ${
                darkMode
                  ? 'bg-gradient-to-br from-slate-900/90 to-indigo-950/40 border-slate-800 text-slate-100'
                  : 'bg-gradient-to-br from-white to-indigo-50/50 border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold font-['Space_Grotesk'] mb-3">
                  About Chirag K
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {personalInfo.bio}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-slate-800/60">
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className="text-[11px] text-slate-400 font-medium">Status</p>
                  <p className="text-xs sm:text-sm font-bold text-indigo-400">1st Year Active</p>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className="text-[11px] text-slate-400 font-medium">Location</p>
                  <p className="text-xs sm:text-sm font-bold text-cyan-400">CAIAS Bengaluru</p>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className="text-[11px] text-slate-400 font-medium">Direct Phone</p>
                  <p className="text-xs sm:text-sm font-bold text-emerald-400 font-mono">8867370314</p>
                </div>
                <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <p className="text-[11px] text-slate-400 font-medium">Email</p>
                  <p className="text-xs sm:text-sm font-bold text-purple-400 truncate">chiru6030</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Curriculum */}
        {activeTab === 'curriculum' && (
          <div className="space-y-6">
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Subjects and core lab competencies I am mastering during my 1st Year BCA studies at CAIAS:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {educationInfo.keySubjects.map((subject, idx) => (
                <div
                  key={idx}
                  id={`subject-card-${idx}`}
                  className={`p-5 rounded-xl border transition-all hover:border-indigo-500/50 ${
                    darkMode
                      ? 'bg-slate-900/70 border-slate-800 text-slate-100'
                      : 'bg-white border-slate-200 text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                      {subjectIcons[subject] || <BookOpen className="w-4 h-4 text-indigo-400" />}
                    </div>
                    <span className="text-xs font-bold text-indigo-400">Module 0{idx + 1}</span>
                  </div>
                  <h4 className="text-base font-bold font-['Space_Grotesk'] mb-1">
                    {subject}
                  </h4>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Active coursework, conceptual problem solving, and practical programming labs at CAIAS.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Vision */}
        {activeTab === 'vision' && (
          <div
            className={`p-6 sm:p-8 rounded-2xl border ${
              darkMode
                ? 'bg-slate-900/60 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}
          >
            <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-4">
              My 3-Year BCA Journey Blueprint
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-400">Year 1 (Current)</span>
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                </div>
                <h4 className="font-bold text-sm mb-1">Fundamentals & First Projects</h4>
                <p className="text-xs text-slate-400">
                  Master C/C++, Web Fundamentals, Database concepts, and build student companion tools like the CAIAS Student Portal.
                </p>
              </div>

              <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs font-bold text-cyan-400 block mb-2">Year 2 (Upcoming)</span>
                <h4 className="font-bold text-sm mb-1">Advanced DSA & Full-Stack Apps</h4>
                <p className="text-xs text-slate-400">
                  Deep dive into Object Oriented Programming in Java, Complex Data Structures, Full-stack web architectures, and hackathons.
                </p>
              </div>

              <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <span className="text-xs font-bold text-emerald-400 block mb-2">Year 3 (Goal)</span>
                <h4 className="font-bold text-sm mb-1">Capstone & Industry Internships</h4>
                <p className="text-xs text-slate-400">
                  Lead large-scale software engineering projects, contribute to open source, and secure top software engineering internships.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
