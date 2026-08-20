import React, { useState } from 'react';
import { personalInfo, educationInfo, projectsData, strengthsData, hobbiesData } from '../data/portfolioData';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Sparkles,
  Code,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textResume = `
========================================
CHIRAG K — RESUME / CURRICULUM VITAE
1st Year BCA Student • CAIAS Bengaluru
========================================
Phone: +91 ${personalInfo.phone}
Email: ${personalInfo.email}
Location: ${personalInfo.location}
Institution: ${personalInfo.college}

PROFILE SUMMARY:
${personalInfo.bio}

EDUCATION:
- Degree: ${educationInfo.degree}
- College: ${educationInfo.institution}
- Duration: ${educationInfo.year}
- Core Subjects: ${educationInfo.keySubjects.join(', ')}

FEATURED & UPCOMING PROJECTS:
${projectsData
  .map(
    (p) => `* ${p.title} (${p.status})
  - ${p.subtitle}
  - Tech Stack: ${p.techStack.join(', ')}
  - Highlights: ${p.plannedFeatures.join('; ')}`
  )
  .join('\n\n')}

CORE STRENGTHS:
${strengthsData.map((s) => `* ${s.title}: ${s.description} (Traits: ${s.traits.join(', ')})`).join('\n')}

HOBBIES & INTERESTS:
${hobbiesData.map((h) => `* ${h.title} (${h.category}): ${h.description}`).join('\n')}
========================================
`;
    navigator.clipboard.writeText(textResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 sm:p-10 transition-all ${
          darkMode
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Bar (Hidden during actual print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Printable Curriculum Vitae
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-copy-text-btn"
              onClick={handleCopyText}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                  : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Full Text!' : 'Copy Text'}</span>
            </button>

            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              id="resume-modal-close-btn"
              onClick={onClose}
              className={`p-1.5 rounded-xl border transition-colors ${
                darkMode
                  ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300'
                  : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div id="printable-resume-body" className="pt-6 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-slate-800">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-['Space_Grotesk'] tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-indigo-400 mt-1">
                {personalInfo.role}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {personalInfo.college}
              </p>
            </div>

            <div className="space-y-1 text-xs sm:text-sm font-medium">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono font-bold">+91 {personalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Professional Summary
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {personalInfo.bio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Education
            </h2>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                <h3 className="text-sm sm:text-base font-bold font-['Space_Grotesk']">
                  {educationInfo.degree}
                </h3>
                <span className="text-xs font-semibold text-indigo-400">
                  {educationInfo.year}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400 mb-2">
                {educationInfo.institution} — {educationInfo.location}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                {educationInfo.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {educationInfo.keySubjects.map((sub) => (
                  <span
                    key={sub}
                    className="text-[11px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Featured & Upcoming Software Projects
            </h2>
            <div className="space-y-3">
              {projectsData.map((proj) => (
                <div
                  key={proj.id}
                  className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-sm font-bold font-['Space_Grotesk']">
                      {proj.title}
                    </h3>
                    <span className="text-xs font-semibold text-indigo-400">
                      Status: {proj.status} ({proj.progressPercentage}%)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{proj.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Strengths */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Core Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {strengthsData.map((str) => (
                <div
                  key={str.id}
                  className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-xs font-bold">{str.title}</h4>
                    <span className="text-[10px] text-indigo-400 font-bold">{str.level}%</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-2">{str.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {str.traits.map((t) => (
                      <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies & Creative Pursuits */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Hobbies & Creative Pursuits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {hobbiesData.slice(0, 3).map((hob) => (
                <div
                  key={hob.id}
                  className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                  <h4 className="text-xs font-bold mb-1">{hob.title}</h4>
                  <p className="text-[11px] text-slate-400">{hob.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
