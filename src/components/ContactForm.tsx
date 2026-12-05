'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, CheckCircle2, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function ContactForm({
  defaultSubject = '',
}: {
  defaultSubject?: string;
}) {
  const searchParams = useSearchParams();
  const programParam = searchParams.get('program') || defaultSubject;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(programParam);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (programParam) {
      setSubject(programParam);
    }
  }, [programParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      subject || 'Enquiry — Hone ST Solutions'
    )}&body=${encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
    )}`;

    return (
      <div className="p-8 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-display font-bold text-emerald-950">
          Thank You for Reaching Out
        </h3>
        <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
          We have noted your enquiry{subject ? ` regarding "${subject}"` : ''}. Our team will connect with you shortly, or you can also send this directly via email or call us at{' '}
          <strong>{SITE_CONFIG.contact.phones[0]}</strong>.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-3 rounded-full bg-white border border-emerald-300 text-emerald-900 text-xs font-bold hover:bg-emerald-100/50 transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-700 mb-1.5 block">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700 mb-1.5 block">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98240 04696"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-700 mb-1.5 block">
            Your Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700 mb-1.5 block">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Corporate Training / Gita Chanting / Consulting"
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700 mb-1.5 block">
          Your Message (Optional)
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can add value to you or your organization..."
          className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
        />
      </div>

      <button
        type="submit"
        className="w-full py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>Submit Enquiry</span>
      </button>
    </form>
  );
}
