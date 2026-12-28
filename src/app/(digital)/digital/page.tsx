import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, FileDown } from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import DigitalHeroBanner from '@/components/DigitalHeroBanner';
import DigitalServicesStage from '@/components/DigitalServicesStage';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_CASE_STUDIES } from '@/data/digital-services';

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
      {/* 1. FULL-BLEED CINEMATIC 4-SLIDE HERO BANNER */}
      <DigitalHeroBanner />

      {/* 2. INTERACTIVE SPLIT STAGE (4 CORE PRACTICES) */}
      <DigitalServicesStage />

      {/* 3. DARK EDITORIAL CASE STUDIES */}
      <section
        id="case-studies"
        className="py-20 lg:py-24 bg-[#070B14] text-white border-y border-white/10 scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-black text-white tracking-[-0.03em] leading-[1.08]">
                Selected Client Work
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Real engagements across renewable energy, retail L&amp;D, and corporate web engineering.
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
            {/* Left 6 Cols: Featured Spotlight */}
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

                <div className="p-7 sm:p-8 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight group-hover:text-[#28c2ff] transition-colors">
                    {featuredCase.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                    {featuredCase.solutionSummary}
                  </p>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-400">
                  {featuredCase.sector}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff] group-hover:text-[#ff8c42] transition-colors">
                  <span>Read Case</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Right 6 Cols: 3 Compact Rows */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {otherCases.map((cs) => (
                <Link
                  key={cs.slug}
                  href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
                  className="bento-dark rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-5 flex-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
                >
                  <div className="relative h-36 sm:h-28 sm:w-44 rounded-xl overflow-hidden bg-[#070B14] shrink-0">
                    <Image
                      src={cs.coverImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-display font-extrabold uppercase tracking-wider"
                        style={{ color: cs.accent === '#e16922' ? '#ff8c42' : '#28c2ff' }}
                      >
                        {cs.category}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-white leading-snug group-hover:text-[#28c2ff] transition-colors">
                      {cs.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Minimal Brochure Download Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-lg sm:text-xl font-display font-black text-white">
              Need a Shareable PDF Overview for Leadership?
            </h3>
            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-display font-bold text-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
            >
              <FileDown className="w-4 h-4 text-[#0284c7]" aria-hidden="true" />
              <span>Download Brochure</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. CLIENTS + FAQS + MAIN SITE BRIDGE */}
      <ClientTicker heading="Organizations We Serve" />

      <div id="faqs" className="scroll-mt-20">
        <FAQAccordion
          faqs={digitalFaqs}
          title="Digital Solutions FAQs"
          subtitle="Quick answers on AI safety, Google and AI search, full ownership, and interactive LMS courses"
        />
      </div>

      <OtherServicesSection exclude="digital-solutions" fromDigitalSubdomain />
    </div>
  );
}
