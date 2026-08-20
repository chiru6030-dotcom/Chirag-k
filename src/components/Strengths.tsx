import React, { useState } from 'react';
import { strengthsData } from '../data/portfolioData';
import { Strength } from '../types';
import {
  Brain,
  Zap,
  Flame,
  Users,
  Palette,
  ShieldCheck,
  Award,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface StrengthsProps {
  darkMode: boolean;
}

export const Strengths: React.FC<StrengthsProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeStrength, setActiveStrength] = useState<Strength>(strengthsData[0]);

  const iconMap: Record<string, React.ReactNode> = {
    Brain: <Brain className="w-5 h-5 text-indigo-400" />,
    Zap: <Zap className="w-5 h-5 text-amber-400" />,
    Flame: <Flame className="w-5 h-5 text-rose-400" />,
    Users: <Users className="w-5 h-5 text-emerald-400" />,
    Palette: <Palette className="w-5 h-5 text-cyan-400" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-blue-400" />,
  };

  const categories = ['All', 'Analytical', 'Technical', 'Execution', 'Interpersonal'];

  const filteredStrengths = strengthsData.filter((s) => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  return (
    <section id="strengths" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Core Competencies & Mindset</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            My Key{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Strengths & Abilities
            </span>
          </h2>
          <p
            className={`mt-2 text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            The fundamental cognitive, technical, and interpersonal attributes that drive my daily learning at CAIAS and software engineering pursuits.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-strength-${cat.toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : darkMode
                  ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid & Active Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Strengths Cards List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredStrengths.map((strength) => {
              const isSelected = activeStrength.id === strength.id;
              return (
                <div
                  key={strength.id}
                  id={`strength-card-${strength.id}`}
                  onClick={() => setActiveStrength(strength)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? darkMode
                        ? 'bg-indigo-950/40 border-indigo-500 shadow-md shadow-indigo-950/50'
                        : 'bg-indigo-50/80 border-indigo-500 shadow-md shadow-indigo-100'
                      : darkMode
                      ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-100'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                      {iconMap[strength.iconName] || <Brain className="w-5 h-5 text-indigo-400" />}
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {strength.category}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold font-['Space_Grotesk'] mb-1">
                    {strength.title}
                  </h3>

                  <p
                    className={`text-xs line-clamp-2 leading-relaxed mb-3 ${
                      darkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {strength.description}
                  </p>

                  {/* Progress / Confidence Meter */}
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-400">Proficiency / Depth</span>
                      <span className="font-bold text-indigo-400">{strength.level}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                        style={{ width: `${strength.level}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Strength Detailed Deep Dive Card */}
          <div
            id="strength-spotlight-details"
            className={`lg:col-span-5 rounded-2xl p-6 sm:p-7 border sticky top-24 transition-all ${
              darkMode
                ? 'bg-slate-900/80 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900 shadow-md'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                {iconMap[activeStrength.iconName] || <Brain className="w-6 h-6 text-indigo-400" />}
              </div>
              <div>
                <span className="text-xs font-semibold text-indigo-400">
                  {activeStrength.category} Strength Focus
                </span>
                <h3 className="text-lg font-bold font-['Space_Grotesk']">
                  {activeStrength.title}
                </h3>
              </div>
            </div>

            <p
              className={`text-sm leading-relaxed mb-5 ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {activeStrength.description}
            </p>

            {/* Core Traits Badges */}
            <div className="mb-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Demonstrated Behavioral Traits
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeStrength.traits.map((trait) => (
                  <span
                    key={trait}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium border ${
                      darkMode
                        ? 'bg-slate-950 border-slate-800 text-slate-200'
                        : 'bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Practical Application at CAIAS */}
            <div
              className={`p-4 rounded-xl border ${
                darkMode
                  ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Real-World Context & Application</span>
              </div>
              <p className="text-xs leading-relaxed">
                "{activeStrength.realLifeExample}"
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
