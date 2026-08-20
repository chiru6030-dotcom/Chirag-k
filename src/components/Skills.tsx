import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import {
  Code2,
  FileCode,
  Terminal,
  FileJson,
  Shield,
  Globe,
  Layout,
  Sparkles,
  Atom,
  Layers,
  GitBranch,
  Database,
  Binary,
  Wrench,
  Cpu,
} from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  const iconMap: Record<string, React.ReactNode> = {
    FileCode: <FileCode className="w-4 h-4 text-blue-400" />,
    Code2: <Code2 className="w-4 h-4 text-indigo-400" />,
    Terminal: <Terminal className="w-4 h-4 text-emerald-400" />,
    FileJson: <FileJson className="w-4 h-4 text-yellow-400" />,
    Shield: <Shield className="w-4 h-4 text-cyan-400" />,
    Globe: <Globe className="w-4 h-4 text-orange-400" />,
    Layout: <Layout className="w-4 h-4 text-blue-400" />,
    Sparkles: <Sparkles className="w-4 h-4 text-pink-400" />,
    Atom: <Atom className="w-4 h-4 text-cyan-400" />,
    Layers: <Layers className="w-4 h-4 text-purple-400" />,
    GitBranch: <GitBranch className="w-4 h-4 text-red-400" />,
    Database: <Database className="w-4 h-4 text-amber-400" />,
    Binary: <Binary className="w-4 h-4 text-indigo-400" />,
    Wrench: <Wrench className="w-4 h-4 text-emerald-400" />,
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            Programming &{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p
            className={`mt-2 text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Languages, frontend libraries, developer tools, and computing concepts I practice daily through academic coursework at CAIAS and personal software builds.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.title}
              id={`skill-category-card-${catIdx}`}
              className={`rounded-2xl p-6 border transition-all ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/60">
                <h3 className="font-bold text-base font-['Space_Grotesk']">
                  {category.title}
                </h3>
                <span className="text-[11px] font-semibold text-slate-400">
                  {category.skills.length} competencies
                </span>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 font-medium">
                        <div className="p-1 rounded-md bg-slate-800 text-slate-300">
                          {iconMap[skill.icon] || <Code2 className="w-3.5 h-3.5" />}
                        </div>
                        <span className={darkMode ? 'text-slate-200' : 'text-slate-800'}>
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-indigo-400">
                        {skill.level}
                      </span>
                    </div>

                    {/* Proficiency Bar */}
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
