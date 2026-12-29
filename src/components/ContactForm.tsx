'use client';

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Loader2, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function ContactForm({
  defaultSubject = '',
  sourceSite = 'honestsol.com',
}: {
  defaultSubject?: string;
  sourceSite?: string;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const programParam = params.get('program');
    if (programParam) {
      setSubject(programParam);
    } else if (defaultSubject) {
      setSubject(defaultSubject);
    }
  }, [defaultSubject]);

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
          organization,
          subject: subject || 'Website Enquiry',
          message: message || `Enquiry regarding ${subject || 'Hone ST Solutions'}`,
          sourceSite,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry');
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send message right now');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-display font-bold text-emerald-950">
          Enquiry Received
        </h3>
        <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
          We have received the enquiry{subject ? ` regarding "${subject}"` : ''}. Our team will connect shortly, or reach us directly at{' '}
          <strong>{SITE_CONFIG.contact.phones[0]}</strong>.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.contact.phonesHref[0]}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {SITE_CONFIG.contact.phones[0]}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="px-5 py-3 rounded-full bg-white border border-emerald-300 text-emerald-900 text-xs font-bold hover:bg-emerald-100/50 transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const isDigital = sourceSite.toLowerCase().includes('digital');
  const subjectPlaceholder = isDigital
    ? 'AI Automation / SEO, AEO & GEO / Web Software / LMS Course'
    : 'Business Consulting / Training Centre Booking / Corporate Training';
  const messagePlaceholder = isDigital
    ? 'Share workflow goals, current website URL, or training modules to build...'
    : 'Share brief details about organizational or program requirements...';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="text-xs font-bold text-slate-700 mb-1.5 block">
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-xs font-bold text-slate-700 mb-1.5 block">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98240 04696"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="text-xs font-bold text-slate-700 mb-1.5 block">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          />
        </div>
        <div>
          <label htmlFor="contact-org" className="text-xs font-bold text-slate-700 mb-1.5 block">
            Organization (Optional)
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company / Institution"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="text-xs font-bold text-slate-700 mb-1.5 block">
          Subject *
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={subjectPlaceholder}
          className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="text-xs font-bold text-slate-700 mb-1.5 block">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
          className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
        />
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-press w-full py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] disabled:opacity-60 text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e16922] focus-visible:ring-offset-2"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
