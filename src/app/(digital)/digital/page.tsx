import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  FileDown,
} from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import DigitalHeroBanner from '@/components/DigitalHeroBanner';
import DigitalServicesStage from '@/components/DigitalServicesStage';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_CASE_STUDIES } from '@/data/digital-services';

const proofLedger = [
  {
    code: '01',
    title: 'Built Around Measurable Output',
    desc: 'Every engagement starts with the concrete bottleneck to fix: faster lead handling, cleaner search visibility, custom business software, or trackable LMS completion',
    accent: '#e16922',
  },
  {
    code: '02',
    title: 'Deep Focus Across 4 Specialties',
    desc: 'Instead of spreading thin across generic agency chores, our Ahmedabad team focuses exclusively on AI workflows, Google and AI search growth, custom software, and interactive LMS courses',
    accent: '#0284c7',
  },
  {
    code: '03',
    title: 'Full Ownership & Post-Launch Care',
    desc: 'Everything is delivered in the client company name with complete file and account ownership, backed by straightforward Annual Maintenance Contracts (AMC) whenever operations expand',
    accent: '#e16922',
  },
];

const digitalFaqs = [
  {
    q: 'What types of AI agents and automations are built for businesses?',
    a: 'We build practical WhatsApp and website enquiry assistants, CRM and spreadsheet follow-up automations, private company document search assistants, and automated daily reporting with clear human handoff.',
  },
  {
    q: 'How do AEO and GEO work alongside traditional Google SEO?',
    a: 'Traditional SEO helps company pages rank higher on Google Search. AEO (Answer Engine Optimization) formats clear buyer answers for top featured boxes and voice searches, while GEO (Generative Engine Optimization) helps ChatGPT, Perplexity, and Gemini accurately understand and recommend a brand.',
  },
  {
    q: 'Are custom business software builds backed by maintenance after launch?',
    a: 'Yes. Alongside corporate websites and mobile apps, we build custom web portals, admin dashboards, and internal business software, backed by Annual Maintenance Contracts (AMC) for updates, security, and backups.',
  },
  {
    q: 'What does LMS & Content Digitization cover?',
    a: 'We handle full instructional design, interactive e-learning course development, hands-on practice simulations, English and regional Indian language localization, LMS-ready delivery, and digital handbook conversion.',
  },
];

export default function DigitalHomePage() {
  const [featuredCase, ...otherCases] = DIGITAL_CASE_STUDIES;

  return (
    <div className="bg-white min-h-screen">
      {/* 1. ARCHITECTURAL DARK STAGE HERO WITH SYNCED STUDIO PHOTOGRAPHY */}
      <DigitalHeroBanner />

      {/* 2. ARCHITECTURAL PROOF LEDGER (Borderless Hairline Rail on Subtle Paper Dots) */}
      <section className="bg-paper-dots border-b border-slate-200/90 py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
            {proofLedger.map((item, idx) => (
              <div
                key={item.code}
                className={`space-y-2.5 ${
                  idx === 0
                    ? 'pb-6 md:pb-0 md:pr-8'
                    : idx === 1
                    ? 'py-6 md:py-0 md:px-8'
                    : 'pt-6 md:pt-0 md:pl-8'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-xs font-mono font-bold tabular-nums"
                    style={{ color: item.accent }}
                  >
                    {item.code}
                  </span>
                  <h2 className="text-lg sm:text-xl font-display font-black text-slate-950 tracking-tight">
                    {item.title}
                  </h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed max-w-[44ch]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE EDITORIAL SPLIT STAGE (4 CORE PRACTICES) */}
      <DigitalServicesStage />

      {/* 4. DARK EDITORIAL CASE STUDIES (Featured Spotlight + 3 Stacked Horizontal Rows) */}
      <section
        id="case-studies"
        className="py-20 lg:py-26 bg-studio-stage text-white border-y border-white/10 scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-display font-black text-white tracking-[-0.03em] leading-[1.08]">
                Selected Client Work
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Real engagements across renewable energy, enterprise retail L&amp;D, and corporate web engineering.
              </p>
            </div>

            <Link
              href={getDigitalSiteUrl('/case-studies')}
              className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-display font-bold text-xs uppercase tracking-wider shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#28c2ff]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 6 Cols: Featured Case Study Spotlight */}
            <Link
              href={getDigitalSiteUrl(`/case-studies/${featuredCase.slug}`)}
              className="lg:col-span-6 bento-dark rounded-3xl overflow-hidden flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={featuredCase.coverImage}
                    alt={featuredCase.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D] via-[#090F1D]/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[11px] font-semibold text-[#28c2ff]">
                    {featuredCase.category}
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-4">
                  <span className="text-xs font-semibold text-slate-400 block">
                    {featuredCase.sector}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight group-hover:text-[#28c2ff] transition-colors">
                    {featuredCase.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {featuredCase.solutionSummary}
                  </p>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {featuredCase.metrics.slice(0, 2).map((m) => (
                    <span
                      key={m.label}
                      className="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-semibold text-slate-200"
                    >
                      {m.value}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff] group-hover:text-[#ff8c42] transition-colors">
                  <span>Read Case</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Right 6 Cols: 3 Sleek Horizontal Editorial Rows */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {otherCases.map((cs) => (
                <Link
                  key={cs.slug}
                  href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
                  className="bento-dark rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-5 flex-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
                >
                  <div className="relative h-40 sm:h-32 sm:w-44 rounded-xl overflow-hidden bg-[#070B14] shrink-0">
                    <Image
                      src={cs.coverImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-display font-extrabold uppercase tracking-wider"
                        style={{ color: cs.accent === '#e16922' ? '#ff8c42' : '#28c2ff' }}
                      >
                        {cs.category}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-slate-500 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-white leading-snug group-hover:text-[#28c2ff] transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {cs.objective}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Integrated Capabilities Brochure Footer Line (No nested box) */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-display font-black text-white">
                Need a Shareable Overview for Leadership?
              </h3>
              <p className="text-sm text-slate-400">
                Download our Digital Transformation Brochure PDF or request a tailored project scope.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.brochures.digital}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
              >
                <FileDown className="w-4 h-4 text-[#0284c7]" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENTS + FAQS + BRIDGE BACK TO MAIN SITE */}
      <ClientTicker heading="Organizations We Serve" />

      <div id="faqs" className="scroll-mt-20">
        <FAQAccordion
          faqs={digitalFaqs}
          title="Digital Solutions FAQs"
          subtitle="Clear, straightforward answers on AI safety, Google and AI search, full ownership, and interactive LMS courses"
        />
      </div>

      <OtherServicesSection exclude="digital-solutions" fromDigitalSubdomain />
    </div>
  );
}
