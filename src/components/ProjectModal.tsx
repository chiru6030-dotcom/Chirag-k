import React from 'react';
import { Project } from '../types';
import {
  X,
  Sparkles,
  Layers,
  GraduationCap,
  Cpu,
  Receipt,
  Calendar,
  CheckCircle2,
  ListOrdered,
  Lightbulb,
  ExternalLink,
  Github,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  darkMode: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, darkMode }) => {
  if (!project) return null;

  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="w-6 h-6 text-indigo-400" />,
    Sparkles: <Sparkles className="w-6 h-6 text-cyan-400" />,
    Cpu: <Cpu className="w-6 h-6 text-emerald-400" />,
    Receipt: <Receipt className="w-6 h-6 text-amber-400" />,
    Layers: <Layers className="w-6 h-6 text-blue-400" />,
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'In Progress':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'Upcoming':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'Planned':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <div
      id="project-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="project-detail-modal-content"
        className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl p-6 sm:p-8 transition-all ${
          darkMode
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="project-modal-close-btn"
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl border transition-colors ${
            darkMode
              ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300'
              : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
            {iconMap[project.iconName] || <Layers className="w-6 h-6 text-indigo-400" />}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                {project.status} ({project.progressPercentage}%)
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {project.category}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk']">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-indigo-400 font-medium">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-400">Development Progress</span>
            <span className="font-bold text-indigo-400">{project.progressPercentage}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${project.progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Main Description */}
        <div className="space-y-4 text-sm mb-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Project Overview
            </h4>
            <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
              {project.description}
            </p>
          </div>

          {/* Motivation / CAIAS Relevance */}
          <div className={`p-3.5 rounded-xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 mb-1">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Inspiration & Student Motivation</span>
            </div>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {project.motivation}
            </p>
          </div>

          {/* Planned Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Key Features & Architectural Modules
            </h4>
            <div className="space-y-2">
              {project.plannedFeatures.map((feat, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                    darkMode
                      ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                      : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Timeline & Role info */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
            <div>
              <span className="text-[11px] text-slate-400 block">Target Timeline</span>
              <span className="text-xs font-semibold text-slate-200">{project.timeline}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Role</span>
              <span className="text-xs font-semibold text-slate-200">{project.role}</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            id="project-modal-close-action"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
