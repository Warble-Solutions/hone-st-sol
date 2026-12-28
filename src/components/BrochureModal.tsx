'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  FileDown,
  ExternalLink,
  CheckCircle2,
  Loader2,
  FileText,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export type BrochureId = 'corporate' | 'digital';

interface BrochureMeta {
  id: BrochureId;
  title: string;
  badge: string;
  pdfUrl: string;
  fileName: string;
  sourceSite: string;
  interests: string[];
}

export const BROCHURE_CATALOG: Record<BrochureId, BrochureMeta> = {
  corporate: {
    id: 'corporate',
    title: 'Hone ST Solutions Corporate Brochure',
    badge: 'Corporate Overview PDF',
    pdfUrl: SITE_CONFIG.brochures.corporate,
    fileName: 'Hone-ST-Corporate-Brochure.pdf',
    sourceSite: 'honestsol.com',
    interests: [
      'Business Consulting',
      'Corporate Training',
      'Bhagavad Gita Programs',
      'Training Centre Booking',
      'General Company Overview',
    ],
  },
  digital: {
    id: 'digital',
    title: 'Digital Transformation Brochure',
    badge: 'Hone ST Digital Solutions PDF',
    pdfUrl: SITE_CONFIG.brochures.digital,
    fileName: 'Hone-ST-Digital-Transformation-Brochure.pdf',
    sourceSite: 'digital.honestsol.com',
    interests: [
      'AI Agents & Automation',
      'SEO, AEO & GEO',
      'Web, App & Software',
      'LMS & Content Digitization',
      'General Digital Overview',
    ],
  },
};

export default function BrochureModal({
  isOpen,
  brochureId,
  onClose,
}: {
  isOpen: boolean;
  brochureId: BrochureId;
  onClose: () => void;
}) {
  const brochure = BROCHURE_CATALOG[brochureId];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('');
  const [interest, setInterest] = useState(brochure.interests[0]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setInterest(BROCHURE_CATALOG[brochureId].interests[0]);
      setErrorMsg('');
      setUnlocked(false);
    }
  }, [isOpen, brochureId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = brochure.pdfUrl;
    link.download = brochure.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject: `Brochure Download: ${brochure.title}`,
          message: `Downloaded ${brochure.title}. Primary Interest: ${interest}${
            city.trim() ? ` | City: ${city.trim()}` : ''
          }`,
          sourceSite: brochure.sourceSite,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to process request right now');
      }

      setUnlocked(true);
      triggerDownload();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to submit details right now'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isDigital = brochureId === 'digital';

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="studio-panel-swap relative w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Obsidian Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#070B14] text-white flex items-start justify-between gap-4 shrink-0 border-b border-white/10">
          <div className="space-y-1">
            <div
              className={`inline-flex items-center gap-1.5 text-[11px] font-display font-extrabold uppercase tracking-widest ${
                isDigital ? 'text-[#28c2ff]' : 'text-[#ff8c42]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{brochure.badge}</span>
            </div>
            <h2
              id="brochure-modal-title"
              className="text-xl sm:text-2xl font-display font-black leading-snug"
            >
              {brochure.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
            aria-label="Close brochure download modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {unlocked ? (
            <div className="py-5 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  Brochure Ready
                </span>
                <h3 className="text-2xl font-display font-black text-slate-950">
                  Download Started
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  <strong>{brochure.title}</strong> is downloading now. Use the buttons below to open it in a new tab or download again.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={triggerDownload}
                  className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  <FileDown className="w-4 h-4" aria-hidden="true" />
                  <span>Download Again</span>
                </button>
                <a
                  href={brochure.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-display font-bold text-xs uppercase tracking-wider"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Enter brief contact details below for instant PDF access.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="brochure-name"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    Full Name *
                  </label>
                  <input
                    id="brochure-name"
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
                  <label
                    htmlFor="brochure-phone"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="brochure-phone"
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="brochure-email"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    Email Address *
                  </label>
                  <input
                    id="brochure-email"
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
                <div>
                  <label
                    htmlFor="brochure-org"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="brochure-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization Name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="brochure-city"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    City
                  </label>
                  <input
                    id="brochure-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ahmedabad"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brochure-interest"
                    className="text-xs font-bold text-slate-700 mb-1.5 block"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="brochure-interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  >
                    {brochure.interests.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`btn-press w-full py-4 rounded-full disabled:opacity-60 text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isDigital
                    ? 'bg-[#0284c7] hover:bg-[#0369a1] focus-visible:ring-[#0284c7]'
                    : 'bg-[#e16922] hover:bg-[#c95919] focus-visible:ring-[#e16922]'
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Preparing PDF…</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-4 h-4" aria-hidden="true" />
                    <span>Download Brochure PDF</span>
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
