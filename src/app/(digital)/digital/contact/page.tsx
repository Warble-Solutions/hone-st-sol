import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, FileDown, ArrowUpRight, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_SERVICES } from '@/data/digital-services';

export const metadata: Metadata = {
  title: 'Contact Digital Team',
  description:
    'Get in touch with Hone ST Digital Solutions for AI Agents & Automation, SEO/AEO/GEO, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
};

const onboardingSteps = [
  {
    step: '01',
    title: 'Same-Day Team Review',
    detail: 'Every brief goes straight to our Ahmedabad project leads, never a generic call script',
  },
  {
    step: '02',
    title: 'Clear Scope & Timeline',
    detail: 'Receive a practical deliverables breakdown, realistic timeline, and fixed milestone estimate',
  },
  {
    step: '03',
    title: 'Full Ownership & AMC Care',
    detail: 'Every project is handed over in the client’s name with complete file ownership and dependable ongoing support',
  },
];

export default function DigitalContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Architectural Dark Stage Header with Studio Backdrop */}
      <section className="bg-[#070B14] text-white border-b border-white/10 py-16 sm:py-22 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <Image
            src="/images/digital-work/web-app-office.jpg"
            alt="Hone ST Digital Solutions engineering team in Ahmedabad"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/84 to-[#070B14]/62" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/55" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="studio-enter inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#070B14]/70 backdrop-blur-md border border-white/15 text-xs font-display font-bold text-[#28c2ff]" style={{ '--enter-delay': '0ms' } as React.CSSProperties}>
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Response Within 1 Business Day</span>
            </div>
            <h1 className="studio-enter text-4xl sm:text-5xl lg:text-[56px] font-display font-black text-white tracking-[-0.03em] leading-[1.05]" style={{ '--enter-delay': '40ms' } as React.CSSProperties}>
              Contact <span className="text-[#28c2ff]">Hone ST Digital Solutions</span>
            </h1>
            <p className="studio-enter text-base sm:text-lg text-slate-200 max-w-[60ch] leading-relaxed" style={{ '--enter-delay': '100ms' } as React.CSSProperties}>
              Reach out for AI Agents &amp; Workflow Automation, SEO / AEO / GEO, Web, App &amp; Custom Software, or Interactive LMS &amp; Content Digitization.
            </p>
          </div>

          <a
            href={SITE_CONFIG.brochures.digital}
            target="_blank"
            rel="noreferrer"
            className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14]/70 hover:bg-white/[0.14] backdrop-blur-md text-white border border-white/20 font-display font-bold text-xs uppercase tracking-wider shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
          >
            <FileDown className="w-4 h-4 text-[#28c2ff]" aria-hidden="true" />
            <span>Download Digital Brochure</span>
          </a>
        </div>
      </section>

      {/* Balanced 5 / 7 Contact & Engineering Onboarding Grid */}
      <section className="py-16 sm:py-22 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Cols: Direct Contact + What Happens Next */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl studio-panel text-white space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-display font-black text-white">
                  Direct Contact Details
                </h2>
                <p className="text-xs text-slate-400">
                  Monday to Saturday, 9:30 AM to 6:30 PM IST
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#e16922]/20 text-[#ff8c42] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Mobile Numbers
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[0]}
                    className="block text-base font-display font-bold text-white hover:text-[#ff8c42] transition-colors mt-0.5 tabular-nums"
                  >
                    {SITE_CONFIG.contact.phones[0]}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[1]}
                    className="block text-base font-display font-bold text-white hover:text-[#ff8c42] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#28c2ff]/15 text-[#28c2ff] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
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
                  <MapPin className="w-5 h-5" aria-hidden="true" />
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

            {/* Balanced Second Block: What Happens Next + Specialty Quick Links */}
            <div className="p-7 rounded-3xl bg-paper-dots border border-slate-200/90 space-y-5">
              <h3 className="text-base font-display font-black text-slate-950">
                What Happens Next
              </h3>

              <div className="space-y-4 divide-y divide-slate-200/80">
                {onboardingSteps.map((item, idx) => (
                  <div key={item.step} className={idx > 0 ? 'pt-4 flex items-start gap-3.5' : 'flex items-start gap-3.5'}>
                    <span
                      className="text-xs font-mono font-bold tabular-nums mt-0.5 shrink-0"
                      style={{ color: idx % 2 === 0 ? '#e16922' : '#0284c7' }}
                    >
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-sm font-display font-bold text-slate-950">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
                <span className="text-[11px] font-display font-extrabold uppercase tracking-wider text-slate-500 block">
                  Explore a Core Specialty First
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DIGITAL_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={getDigitalSiteUrl(`/${svc.slug}`)}
                      className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0284c7] text-xs font-display font-bold text-slate-800 hover:text-[#0284c7] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                    >
                      <span className="truncate">{svc.shortTitle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Scoped Digital Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50/70 border border-slate-200/90">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 mb-2">
                Send a Digital Project Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Share project goals and target launch timing. Our Ahmedabad team responds within 1 business day.
              </p>

              <Suspense fallback={<div className="py-12 text-sm text-slate-500">Loading form…</div>}>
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
