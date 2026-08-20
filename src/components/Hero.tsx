import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  Phone,
  Mail,
  Copy,
  Check,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Code2,
  Brain,
  Layers,
  FileText,
  MapPin,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ darkMode, onOpenResume }) => {
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <section
      id="hero-section"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Background ambient glow shapes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Introduction Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Institution & Status Badge */}
            <div className="inline-flex flex-wrap items-center gap-2">
              <div
                id="hero-caias-badge"
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                  darkMode
                    ? 'bg-slate-900/90 border-indigo-500/30 text-indigo-300'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-indigo-500" />
                <span>1st Year BCA • CAIAS Bengaluru</span>
              </div>

              <div
                id="hero-status-pill"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                  darkMode
                    ? 'bg-slate-900 border-emerald-500/30 text-emerald-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Building Upcoming Projects</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-['Space_Grotesk'] leading-[1.1]">
                Hello, I'm{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
              <p
                className={`text-xl sm:text-2xl font-medium ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Aspiring Software Developer & Computer Applications Enthusiast
              </p>
            </div>

            {/* Description / Mission */}
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Currently studying in my <span className="font-semibold text-indigo-400">1st Year of BCA at Christ Academy Institute for Advanced Studies (CAIAS)</span>. 
              I am focused on building real-world software applications, expanding my algorithmic problem-solving skills, and mastering modern full-stack web technologies.
            </p>

            {/* Direct Contact Pills (Phone & Email with 1-Click Copy & Dial) */}
            <div className="flex flex-wrap gap-3 pt-2">
              {/* Phone Pill */}
              <div
                id="hero-phone-container"
                className={`flex items-center rounded-xl p-1 border transition-all ${
                  darkMode
                    ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                    : 'bg-white border-slate-200 text-slate-800 shadow-sm'
                }`}
              >
                <a
                  id="hero-call-link"
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center gap-2 px-3 py-1.5 hover:text-indigo-400 transition-colors text-sm font-semibold"
                  title="Click to Call"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>{personalInfo.phone}</span>
                </a>
                <button
                  id="hero-copy-phone-btn"
                  onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    copiedType === 'phone'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : darkMode
                      ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-400 border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200'
                  }`}
                  title="Copy Phone Number"
                >
                  {copiedType === 'phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Email Pill */}
              <div
                id="hero-email-container"
                className={`flex items-center rounded-xl p-1 border transition-all ${
                  darkMode
                    ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                    : 'bg-white border-slate-200 text-slate-800 shadow-sm'
                }`}
              >
                <a
                  id="hero-email-link"
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 px-3 py-1.5 hover:text-indigo-400 transition-colors text-sm font-semibold"
                  title="Click to Send Email"
                >
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>{personalInfo.email}</span>
                </a>
                <button
                  id="hero-copy-email-btn"
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    copiedType === 'email'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : darkMode
                      ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-400 border-slate-700'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200'
                  }`}
                  title="Copy Email Address"
                >
                  {copiedType === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Location Badge */}
              <div
                id="hero-location-badge"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border ${
                  darkMode
                    ? 'bg-slate-900/50 border-slate-800/80 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Bengaluru, India</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                id="hero-cta-projects"
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02] active:scale-98"
              >
                <span>Explore Upcoming Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-cta-strengths"
                href="#strengths"
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  darkMode
                    ? 'border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200'
                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 shadow-sm'
                }`}
              >
                <Brain className="w-4 h-4 text-cyan-400" />
                <span>Strengths & Hobbies</span>
              </a>

              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  darkMode
                    ? 'border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300'
                    : 'border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Resume / CV</span>
              </button>
            </div>
          </div>

          {/* Interactive Spotlight Profile Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-spotlight-card"
              className={`relative rounded-2xl p-6 sm:p-7 border backdrop-blur-xl transition-all shadow-xl ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 text-slate-100 shadow-indigo-950/40'
                  : 'bg-white/90 border-slate-200 text-slate-900 shadow-slate-200/80'
              }`}
            >
              {/* Card Header with Avatar & Active Status */}
              <div className="flex items-start justify-between pb-5 border-b border-slate-800/40">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white text-2xl font-bold font-['Space_Grotesk'] shadow-md shadow-indigo-500/30">
                      CK
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold font-['Space_Grotesk']">
                      Chirag K
                    </h2>
                    <p className="text-xs text-indigo-400 font-medium">
                      BCA 1st Year @ CAIAS
                    </p>
                    <p className="text-xs text-slate-400">
                      Bengaluru, Karnataka
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    2025 – 2028
                  </span>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="py-5 space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-indigo-400" /> College
                  </span>
                  <span className="font-semibold text-right max-w-[200px] truncate" title="Christ Academy Institute for Advanced Studies">
                    CAIAS, Bengaluru
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-cyan-400" /> Current Focus
                  </span>
                  <span className="font-semibold text-indigo-300">
                    C / C++, DSA & Web Dev
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-400" /> Major Project
                  </span>
                  <span className="font-semibold text-emerald-400">
                    CAIAS Student Companion
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-amber-400" /> Direct Phone
                  </span>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="font-mono font-bold text-amber-300 hover:underline"
                  >
                    +91 {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Interactive Quick Message CTA on WhatsApp */}
              <div className="pt-4 border-t border-slate-800/40 flex items-center justify-between gap-3">
                <a
                  id="hero-whatsapp-direct"
                  href={`https://wa.me/918867370314?text=${encodeURIComponent(
                    "Hi Chirag! I checked your portfolio and would like to connect."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Message</span>
                </a>

                <a
                  id="hero-email-direct"
                  href={`mailto:${personalInfo.email}`}
                  className={`inline-flex items-center justify-center p-2 rounded-xl border text-xs font-semibold transition-all ${
                    darkMode
                      ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                      : 'border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                  title="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
