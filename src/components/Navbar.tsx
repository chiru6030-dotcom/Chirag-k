import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Menu, X, Phone, Mail, FileText, Sun, Moon, Sparkles, GraduationCap } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode, onOpenResume }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About & College', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Strengths', href: '#strengths' },
    { name: 'Hobbies', href: '#hobbies' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScroll = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-md border-b ${
        darkMode
          ? 'bg-slate-950/85 border-slate-800/80 text-slate-100'
          : 'bg-white/90 border-slate-200/90 text-slate-900 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          id="nav-brand-logo"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white font-bold font-['Space_Grotesk'] text-lg shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            CK
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-base sm:text-lg font-['Space_Grotesk']">
                {personalInfo.name}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                1st Year BCA
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              CAIAS, Bengaluru
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav-menu" className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.name}
              id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => handleScroll(link.href)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                darkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Resume button */}
          <button
            id="nav-btn-resume"
            onClick={onOpenResume}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              darkMode
                ? 'border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200'
                : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>Resume</span>
          </button>

          {/* Quick Contact CTA */}
          <a
            id="nav-btn-contact-quick"
            href={`tel:${personalInfo.phone}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-600/30 transition-all active:scale-95"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{personalInfo.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>

          {/* Theme Toggle */}
          <button
            id="nav-btn-theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Theme"
            className={`p-2 rounded-lg border transition-colors ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-yellow-400 hover:bg-slate-800'
                : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            id="nav-btn-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className={`md:hidden p-2 rounded-lg border ${
              darkMode
                ? 'border-slate-800 bg-slate-900 text-slate-300'
                : 'border-slate-200 bg-slate-100 text-slate-700'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`md:hidden px-4 pt-2 pb-6 border-b space-y-2 ${
            darkMode
              ? 'bg-slate-950 border-slate-800 text-slate-200'
              : 'bg-white border-slate-200 text-slate-800'
          }`}
        >
          <div className="p-2 mb-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>1st Year BCA • Christ Academy (CAIAS)</span>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.name}
              id={`mobile-nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => handleScroll(link.href)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600/10 hover:text-indigo-400 transition-colors"
            >
              {link.name}
            </button>
          ))}

          <div className="pt-2 flex flex-col gap-2">
            <button
              id="mobile-nav-resume-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg border border-indigo-500/30 text-indigo-400 bg-indigo-500/5"
            >
              <FileText className="w-4 h-4" />
              View Printable Resume
            </button>
            <a
              id="mobile-nav-call-btn"
              href={`tel:${personalInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white"
            >
              <Phone className="w-4 h-4" />
              Call Chirag: {personalInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
