import React, { useState } from 'react';
import { hobbiesData } from '../data/portfolioData';
import { Hobby } from '../types';
import {
  Code,
  BookOpen,
  Gamepad2,
  Headphones,
  Activity,
  Heart,
  Sparkles,
  Smile,
  Compass,
} from 'lucide-react';

interface HobbiesProps {
  darkMode: boolean;
}

export const Hobbies: React.FC<HobbiesProps> = ({ darkMode }) => {
  const [selectedHobby, setSelectedHobby] = useState<Hobby>(hobbiesData[0]);

  const iconMap: Record<string, React.ReactNode> = {
    Code: <Code className="w-5 h-5 text-indigo-400" />,
    BookOpen: <BookOpen className="w-5 h-5 text-cyan-400" />,
    Gamepad2: <Gamepad2 className="w-5 h-5 text-purple-400" />,
    Headphones: <Headphones className="w-5 h-5 text-pink-400" />,
    Activity: <Activity className="w-5 h-5 text-emerald-400" />,
  };

  return (
    <section id="hobbies" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-pink-500/10 text-pink-400 border border-pink-500/20 mb-3">
            <Heart className="w-3.5 h-3.5" />
            <span>Beyond The Classroom</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            My Hobbies &{' '}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Creative Pursuits
            </span>
          </h2>
          <p
            className={`mt-2 text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            How I recharge, spark new ideas, stay physically active, and maintain creative curiosity outside of my BCA coursework.
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hobbiesData.map((hobby) => (
            <div
              key={hobby.id}
              id={`hobby-card-${hobby.id}`}
              className={`rounded-2xl p-6 border flex flex-col justify-between transition-all hover:scale-[1.01] hover:border-pink-500/40 ${
                darkMode
                  ? 'bg-slate-900/60 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div>
                {/* Header with Icon & Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
                    {iconMap[hobby.iconName] || <Sparkles className="w-5 h-5 text-pink-400" />}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {hobby.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold font-['Space_Grotesk'] mb-2">
                  {hobby.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {hobby.description}
                </p>

                {/* Favorite Aspect Quote */}
                <div className={`p-3 rounded-xl border mb-4 ${darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-pink-50/50 border-pink-200/50 text-slate-700'}`}>
                  <p className="text-[11px] font-semibold text-pink-400 mb-0.5">Why I Enjoy It:</p>
                  <p className="text-xs italic leading-relaxed">"{hobby.favoriteAspect}"</p>
                </div>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {hobby.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] px-2 py-0.5 rounded-md font-medium border ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Stat Footnote */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                  <span className="text-slate-400">{hobby.statLabel}</span>
                  <span className="font-bold text-pink-400">{hobby.statValue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
