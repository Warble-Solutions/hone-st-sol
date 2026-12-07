import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, FileDown } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact Digital Team',
  description:
    'Get in touch with Hone ST Digital Solutions for Website & App Development, SEO, Google Ads, Social Media, Email Marketing, and Content Digitalization.',
};

export default function DigitalContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Dark Studio Header */}
      <section className="relative bg-[#070B14] bg-studio-grid text-white border-b border-white/10 overflow-hidden py-16 sm:py-22">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#28c2ff]/12 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#e16922]/12 blur-[110px]" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#28c2ff]">
              <span className="w-2 h-2 rounded-full bg-[#28c2ff]" />
              Start a Conversation
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-[1.06]">
              Contact <span className="text-[#28c2ff]">Hone ST Digital Solutions</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Reach out for Website and App Development, SEO, Google Ads, Social Media, Email Marketing, Brochures, Video Editing, or Content Digitalization.
            </p>
          </div>

          <a
            href={SITE_CONFIG.brochures.digital}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
          >
            <FileDown className="w-4 h-4 text-[#28c2ff]" />
            <span>Download Digital Brochure</span>
          </a>
        </div>
      </section>

      {/* Crisp White Contact Grid */}
      <section className="py-18 sm:py-22 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#0D1424] text-white border border-slate-800 shadow-lg space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#28c2ff]">
                  Reach Us Directly
                </span>
                <h2 className="text-2xl font-display font-black text-white">
                  Direct Contact Details
                </h2>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#e16922]/20 text-[#ff8c42] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Mobile Numbers
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[0]}
                    className="block text-base font-display font-bold text-white hover:text-[#ff8c42] transition-colors mt-0.5"
                  >
                    {SITE_CONFIG.contact.phones[0]}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[1]}
                    className="block text-base font-display font-bold text-white hover:text-[#ff8c42] transition-colors"
                  >
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#28c2ff]/15 text-[#28c2ff] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="block text-base font-display font-bold text-white hover:text-[#28c2ff] transition-colors mt-0.5"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#e16922]/20 text-[#ff8c42] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Ahmedabad Office
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mt-0.5 font-medium">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50/70 border border-slate-200/90">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 mb-2">
                Send a Digital Project Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Tell us what you are working on and when you would like to launch. Our team will get back to you within 1 business day.
              </p>

              <Suspense fallback={<div className="py-12 text-sm text-slate-500">Loading form...</div>}>
                <ContactForm
                  defaultSubject="Digital Solutions Enquiry"
                  sourceSite="digital.honestsol.com"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
