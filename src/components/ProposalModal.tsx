'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Loader2,
  Send,
  Phone,
  Sparkles,
} from 'lucide-react';
import { DIGITAL_SERVICES } from '@/data/digital-services';
import { SITE_CONFIG } from '@/lib/site-config';

interface ProposalModalProps {
  isOpen: boolean;
  initialServiceSlug?: string;
  onClose: () => void;
}

const timelines = [
  'Immediate (Within 2 Weeks)',
  'This Month',
  'Next 1–3 Months',
  'Exploring Options',
];

export default function ProposalModal({
  isOpen,
  initialServiceSlug,
  onClose,
}: ProposalModalProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    DIGITAL_SERVICES[0].shortTitle,
  ]);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrorMsg('');
    if (initialServiceSlug) {
      const match = DIGITAL_SERVICES.find((s) => s.slug === initialServiceSlug);
      if (match) {
        setSelectedServices([match.shortTitle]);
      }
    }
  }, [isOpen, initialServiceSlug]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (title: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(title)) {
        return prev.length > 1 ? prev.filter((item) => item !== title) : prev;
      }
      return [...prev, title];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization: company,
          subject: `Proposal Request: ${selectedServices.join(', ')}`,
          message: `Services Requested: ${selectedServices.join(', ')}\nTarget Timeline: ${timeline}\n\nProject Brief:\n${notes || 'Please share a tailored proposal and schedule a quick discovery call.'}`,
          sourceSite: 'digital.honestsol.com',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit request');
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send proposal request right now');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#070B14]/80 backdrop-blur-md overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proposal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="studio-panel-swap relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Dark Obsidian Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#070B14] text-white flex items-start justify-between gap-4 shrink-0 border-b border-white/10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hone ST Digital Solutions</span>
            </div>
            <h2
              id="proposal-modal-title"
              className="text-xl sm:text-2xl font-display font-black leading-snug"
            >
              Get a Tailored Digital Proposal
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close proposal modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {submitted ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  Proposal Request Received
                </span>
                <h3 className="text-2xl font-display font-black text-slate-950">
                  We&rsquo;ll Be in Touch Shortly
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Our digital team has received the request for{' '}
                  <strong>{selectedServices.join(', ')}</strong> and will reach out with a tailored plan.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.contact.phonesHref[0]}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#e16922]" />
                  <span>Call {SITE_CONFIG.contact.phones[0]}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-3 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Multi-select Services */}
              <div className="space-y-2.5">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block">
                  1. Select Required Services *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DIGITAL_SERVICES.map((svc) => {
                    const active = selectedServices.includes(svc.shortTitle);
                    return (
                        <button
                        key={svc.slug}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(svc.shortTitle)}
                        className={`btn-press px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 text-xs sm:text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                          active
                            ? 'bg-[#070B14] border-[#070B14] text-white shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#28c2ff]' : 'text-slate-300'
                          }`}
                        />
                        <span className="truncate">{svc.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <label htmlFor="proposal-timeline" className="text-xs font-bold text-slate-700 mb-1.5 block">
                  2. Target Timeline
                </label>
                <select
                  id="proposal-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                >
                  {timelines.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="proposal-name" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    id="proposal-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
                <div>
                  <label htmlFor="proposal-company" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Company / Brand
                  </label>
                  <input
                    id="proposal-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization Name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="proposal-phone" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Phone Number *
                  </label>
                  <input
                    id="proposal-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98240 04696"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
                <div>
                  <label htmlFor="proposal-email" className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Work Email *
                  </label>
                  <input
                    id="proposal-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proposal-notes" className="text-xs font-bold text-slate-700 mb-1.5 block">
                  Goals or Current Website URL (Optional)
                </label>
                <textarea
                  id="proposal-notes"
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share project goals, website URL, or target outcomes…"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-press w-full py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] disabled:opacity-60 text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#e16922]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e16922] focus-visible:ring-offset-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Request…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Request Tailored Proposal</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
