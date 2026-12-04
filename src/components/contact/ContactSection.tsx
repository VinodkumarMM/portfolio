'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  FileDown,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
} from 'lucide-react';
import { profile } from '@/data/profile';
import { BUDGET_RANGES, INQUIRY_TYPES } from '@/lib/validations';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ContactSection() {
  const [formStartedAt, setFormStartedAt] = useState<number>(0);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[0]);
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message?: string;
    referenceId?: string;
    deliveryMode?: string;
  }>({ type: 'idle' });

  useEffect(() => {
    setFormStartedAt(Date.now());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          inquiryType,
          budget,
          message,
          websiteTrap,
          formStartedAt,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Please check the highlighted fields and try again.',
        });
      } else {
        setStatus({
          type: 'success',
          message: data.message,
          referenceId: data.referenceId,
          deliveryMode: data.deliveryMode,
        });
        setFullName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        setFormStartedAt(Date.now());
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please email vinodvk9505@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-void overflow-hidden">
      <div className="absolute -bottom-32 left-1/3 w-[520px] h-[520px] rounded-full bg-electric/10 blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Contact — Let's Build Something"
          title="EVERY GREAT PRODUCT STARTS WITH AN IDEA."
          description="Have a business idea, a software requirement, a SaaS concept, or an interest in learning technology? Let's connect and turn it into something meaningful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Founder Contact Card & Resume Download */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <span className="font-mono text-xs text-cyanGlow uppercase tracking-widest">
                  Direct Founder Access
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {profile.fullName}
                </h3>
                <p className="text-sm text-electric font-medium">
                  Founder &amp; CTO, {profile.companyName}
                </p>
              </div>

              <div className="space-y-3.5 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-void/75 border border-slate-800 hover:border-electric/50 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyanGlow shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">Email</p>
                    <p className="text-slate-100">{profile.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.companyPhone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-void/75 border border-slate-800 hover:border-electric/50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyanGlow shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">Company Phone</p>
                    <p className="text-slate-100">{profile.companyPhone}</p>
                  </div>
                </a>

                <a
                  href={profile.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-void/75 border border-slate-800 hover:border-electric/50 transition-colors"
                >
                  <Globe className="w-4 h-4 text-cyanGlow shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">
                      Company Website
                    </p>
                    <p className="text-slate-100">zeonytechnologies.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-void/75 border border-slate-800">
                  <MapPin className="w-4 h-4 text-cyanGlow shrink-0" />
                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">Location</p>
                    <p className="text-slate-100">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links & Resume */}
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-midnight border border-slate-700 hover:border-electric text-xs font-medium text-white transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-electric" />
                    LinkedIn
                  </a>

                  {profile.githubUrl ? (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-midnight border border-slate-700 hover:border-electric text-xs font-medium text-white transition-all"
                    >
                      <Github className="w-4 h-4 text-electric" />
                      GitHub
                    </a>
                  ) : (
                    <span
                      title={profile.githubPlaceholderLabel}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-void/70 border border-dashed border-slate-700 text-xs font-mono text-slate-400"
                    >
                      <Github className="w-4 h-4 text-slate-500" />
                      GitHub (Editable in profile.ts)
                    </span>
                  )}
                </div>

                <a
                  href="/api/resume"
                  download="Vinod-Kumar-MM-Founder-CTO-Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-cobalt via-electric to-cyanGlow text-slate-950 font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_28px_rgba(56,189,248,0.28)]"
                >
                  <FileDown className="w-4 h-4" />
                  Download Updated Resume (PDF)
                </a>
              </div>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Anti-spam honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="websiteTrap">Leave this field blank</label>
                <input
                  id="websiteTrap"
                  name="websiteTrap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteTrap}
                  onChange={(e) => setWebsiteTrap(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization or Startup"
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-xs font-mono text-slate-300 mb-1.5"
                  >
                    Inquiry Type *
                  </label>
                  <select
                    id="inquiryType"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white"
                  >
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Project Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Project / Inquiry Details *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals, product vision, timeline, or workshop requirements..."
                  className="w-full rounded-xl bg-void/90 border border-slate-800 focus:border-electric focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-500 resize-y"
                />
              </div>

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-500/10 border border-rose-400/40 p-3.5 flex items-start gap-2.5 text-xs text-rose-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'success' && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-500/10 border border-emerald-400/40 p-4 flex items-start gap-3 text-xs text-emerald-100"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{status.message}</p>
                    {status.referenceId && (
                      <p className="font-mono text-[11px] text-emerald-300/90 mt-1">
                        Reference ID: {status.referenceId} ({status.deliveryMode})
                      </p>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cobalt to-electric text-white font-semibold text-sm hover:brightness-110 disabled:opacity-60 transition-all shadow-[0_0_28px_rgba(56,189,248,0.3)]"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
