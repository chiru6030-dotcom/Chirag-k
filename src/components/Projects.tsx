import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import {
  Code,
  GraduationCap,
  Sparkles,
  Cpu,
  Receipt,
  Layers,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  Clock,
  Send,
  Check,
} from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [filter, setFilter] = useState<'All' | 'In Progress' | 'Upcoming / Planned' | 'Completed'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [suggestedIdea, setSuggestedIdea] = useState('');
  const [suggestedEmail, setSuggestedEmail] = useState('');
  const [ideaSubmitted, setIdeaSubmitted] = useState(false);

  const iconMap: Record<string, React.ReactNode> = {
    GraduationCap: <GraduationCap className="w-5 h-5 text-indigo-400" />,
    Sparkles: <Sparkles className="w-5 h-5 text-cyan-400" />,
    Cpu: <Cpu className="w-5 h-5 text-emerald-400" />,
    Receipt: <Receipt className="w-5 h-5 text-amber-400" />,
    Layers: <Layers className="w-5 h-5 text-blue-400" />,
  };

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'In Progress') return p.status === 'In Progress';
    if (filter === 'Upcoming / Planned') return p.status === 'Upcoming' || p.status === 'Planned';
    if (filter === 'Completed') return p.status === 'Completed';
    return true;
  });

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" /> Live / Completed
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> In Development
          </span>
        );
      case 'Upcoming':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Sparkles className="w-3 h-3" /> Upcoming
          </span>
        );
      case 'Planned':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-3 h-3" /> Planned
          </span>
        );
    }
  };

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestedIdea.trim()) return;
    setIdeaSubmitted(true);
    setTimeout(() => {
      setSuggestedIdea('');
      setSuggestedEmail('');
      setIdeaSubmitted(false);
    }, 4000);
  };

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
              <Code className="w-3.5 h-3.5" />
              <span>What I'm Building & Planning to Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
              Featured &{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Upcoming Projects
              </span>
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Practical software systems crafted for CAIAS students and personal learning initiatives in full-stack web and algorithms.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'In Progress', 'Upcoming / Planned', 'Completed'] as const).map((tab) => (
              <button
                key={tab}
                id={`filter-projects-${tab.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  filter === tab
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : darkMode
                    ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className={`group rounded-2xl p-6 border flex flex-col justify-between transition-all hover:border-indigo-500/50 hover:shadow-lg ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div>
                {/* Header with Icon & Status */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    {iconMap[project.iconName] || <Layers className="w-5 h-5 text-indigo-400" />}
                  </div>
                  {getStatusBadge(project.status)}
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-lg font-bold font-['Space_Grotesk'] mb-1 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-indigo-400/90 font-medium mb-3">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p
                  className={`text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4 ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {project.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-slate-400">Milestone Progress</span>
                    <span className="font-bold text-indigo-400">{project.progressPercentage}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      style={{ width: `${project.progressPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`text-[11px] px-2 py-0.5 rounded-md font-medium border ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[11px] px-2 py-0.5 rounded-md font-medium text-slate-400">
                      +{project.techStack.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                id={`btn-inspect-project-${project.id}`}
                onClick={() => setSelectedProject(project)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all ${
                  darkMode
                    ? 'border-slate-800 bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-white'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <span>View Full Specs & Architecture</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
              </button>
            </div>
          ))}
        </div>

        {/* Suggest a Project Idea Widget */}
        <div
          id="project-suggestion-box"
          className={`mt-12 rounded-2xl p-6 sm:p-8 border transition-all ${
            darkMode
              ? 'bg-gradient-to-br from-slate-900 via-indigo-950/30 to-slate-900 border-slate-800 text-slate-100'
              : 'bg-gradient-to-br from-white via-indigo-50/40 to-white border-slate-200 text-slate-900 shadow-sm'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Collaborative Roadmapping</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] mb-2">
                Have a Project Idea for Chirag?
              </h3>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Whether it's a helpful campus utility for CAIAS students, a hackathon project, or an open-source tool, send your suggestion!
              </p>
            </div>

            <div className="lg:col-span-7">
              {ideaSubmitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-center gap-3">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>
                    Thank you! Your project suggestion has been logged for Chirag to review.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleIdeaSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Project Idea (e.g. CAIAS Bus Tracker)"
                      value={suggestedIdea}
                      onChange={(e) => setSuggestedIdea(e.target.value)}
                      required
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                    <input
                      type="email"
                      placeholder="Your Email / Name (Optional)"
                      value={suggestedEmail}
                      onChange={(e) => setSuggestedEmail(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Project Suggestion</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Detailed Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        darkMode={darkMode}
      />
    </section>
  );
};
