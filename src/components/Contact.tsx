import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState<'phone' | 'email' | null>(null);

  const quickTemplates = [
    'I would like to collaborate on a software project.',
    'Regarding an internship / student developer opportunity.',
    'CAIAS student / peer project discussion.',
    'Just wanted to connect and say hello!',
  ];

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    // Save to localStorage for demo persistence
    const stored = JSON.parse(localStorage.getItem('chirag_portfolio_messages') || '[]');
    stored.push({
      ...formData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('chirag_portfolio_messages', JSON.stringify(stored));

    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: 'Project Collaboration',
        message: '',
      });
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-['Space_Grotesk']">
            Connect With{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h2>
          <p
            className={`mt-2 text-base ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Feel free to reach out for student project collaborations, coding hackathons, internship discussions, or general inquiries.
          </p>
        </div>

        {/* Contact Cards & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card (8867370314) */}
            <div
              id="contact-phone-card"
              className={`p-6 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Direct Phone
                </span>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Phone / Mobile Number
              </h3>
              <a
                href={`tel:${personalInfo.phone}`}
                className="text-xl sm:text-2xl font-mono font-bold hover:text-emerald-400 transition-colors block mb-4"
              >
                +91 {personalInfo.phone}
              </a>

              <div className="flex flex-wrap gap-2">
                <a
                  id="contact-call-btn"
                  href={`tel:${personalInfo.phone}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>

                <a
                  id="contact-whatsapp-btn"
                  href={`https://wa.me/918867370314?text=${encodeURIComponent(
                    "Hi Chirag! I came across your portfolio and would like to connect."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    darkMode
                      ? 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300'
                      : 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <button
                  id="contact-copy-phone-btn"
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className={`p-2 rounded-xl border transition-all ${
                    copiedType === 'phone'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : darkMode
                      ? 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                      : 'border-slate-200 bg-slate-100 text-slate-700'
                  }`}
                  title="Copy Phone"
                >
                  {copiedType === 'phone' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Email Card (chiru6030@gmail.com) */}
            <div
              id="contact-email-card"
              className={`p-6 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Email Address
                </span>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Personal & Developer Email
              </h3>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg sm:text-xl font-semibold hover:text-indigo-400 transition-colors block mb-4 truncate"
              >
                {personalInfo.email}
              </a>

              <div className="flex gap-2">
                <a
                  id="contact-email-link-btn"
                  href={`mailto:${personalInfo.email}`}
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Email</span>
                </a>

                <button
                  id="contact-copy-email-btn"
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className={`p-2 rounded-xl border transition-all ${
                    copiedType === 'email'
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      : darkMode
                      ? 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                      : 'border-slate-200 bg-slate-100 text-slate-700'
                  }`}
                  title="Copy Email"
                >
                  {copiedType === 'email' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* College & Location Badge Card */}
            <div
              id="contact-college-card"
              className={`p-5 rounded-2xl border ${
                darkMode
                  ? 'bg-slate-900/50 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-['Space_Grotesk'] text-slate-200">
                    {personalInfo.college}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    1st Year BCA • Bengaluru, Karnataka
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-container"
              className={`p-6 sm:p-8 rounded-2xl border ${
                darkMode
                  ? 'bg-slate-900/70 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
              }`}
            >
              <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-2">
                Send a Direct Message
              </h3>
              <p className={`text-xs sm:text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Have a question or proposal? Drop a message here and Chirag will respond promptly.
              </p>

              {/* Quick Template Chips */}
              <div className="mb-6">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Quick Select Topics:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {quickTemplates.map((template, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, message: template })}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition-all text-left ${
                        formData.message === template
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300'
                          : darkMode
                          ? 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
                          : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {template}
                    </button>
                  ))}
                </div>
              </div>

              {submitted ? (
                <div
                  id="contact-success-banner"
                  className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center space-y-2 animate-fadeIn"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h4 className="text-base font-bold">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-300">
                    Thank you for reaching out, {formData.name || 'Friend'}! Chirag will review your message shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-input-name"
                        type="text"
                        required
                        placeholder="e.g. Alex Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          darkMode
                            ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                            : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                        Your Email *
                      </label>
                      <input
                        id="contact-input-email"
                        type="email"
                        required
                        placeholder="e.g. alex@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          darkMode
                            ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                            : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                      Subject / Topic
                    </label>
                    <select
                      id="contact-select-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-100'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      <option value="Project Collaboration">Project Collaboration & Ideas</option>
                      <option value="CAIAS Student Discussion">CAIAS Student / Academic Inquiry</option>
                      <option value="Internship / Opportunity">Internship & Developer Opportunities</option>
                      <option value="General Question">General Networking & Say Hello</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-textarea-message"
                      required
                      rows={4}
                      placeholder="Write your note or project idea here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none ${
                        darkMode
                          ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Chirag</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
