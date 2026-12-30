import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, CheckCircle2, Phone, Mail } from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import DigitalHeroBanner from '@/components/DigitalHeroBanner';
import DigitalServicesStage from '@/components/DigitalServicesStage';
import { DigitalHeroShowcase } from '@/components/DigitalVisualShowcase';
import OpenProposalButton from '@/components/OpenProposalButton';
import BrochureDownloadButton from '@/components/BrochureDownloadButton';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';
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
    a: 'We handle full instructional design, interactive e-training course development, hands-on practice simulations, English and regional Indian language localization, LMS-ready delivery, and digital handbook conversion.',
  },
];

export const metadata: Metadata = pageMetadata({
  site: 'digital',
  description:
    'Practical digital solutions by Hone ST Solutions: AI Agents & Workflow Automation, SEO/AEO/GEO Search Visibility, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
  path: '/',
});

export default function DigitalHomePage() {
  const [featuredCase, ...otherCases] = DIGITAL_CASE_STUDIES;

  return (
    <div className="bg-white min-h-screen">
      {/* 1. FULL-BLEED CINEMATIC 4-SLIDE HERO BANNER */}
      <DigitalHeroBanner />

      {/* 2. INTERACTIVE SPLIT STAGE (4 CORE PRACTICES) */}
      <DigitalServicesStage />

      {/* 3. INTERACTIVE STUDIO PREVIEW STAGE (LIVE PLAYABLE DEMOS) */}
      <section className="py-20 lg:py-26 bg-studio-stage text-white border-y border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-display font-extrabold uppercase tracking-[0.2em] text-[#28c2ff] block">
                  Interactive Previews
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-black text-white tracking-[-0.03em] leading-[1.08]">
                  See Every Digital Practice in Action
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Click through sample previews of automated WhatsApp workflows, Google and AI search citations, custom operations portals, and multilingual LMS courses
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {[
                  '100% ownership in the client company name',
                  'Private business data kept strictly confidential',
                  'Direct Ahmedabad team with ongoing AMC care',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#ff8c42] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <OpenProposalButton label="Get a Tailored Proposal" variant="orange" />
                <a
                  href="#project-enquiry"
                  className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white font-display font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
                >
                  <span>Direct Enquiry</span>
                  <ArrowRight className="w-4 h-4 text-[#28c2ff]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <DigitalHeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISUAL DELIVERY SNAPSHOTS (4 SPECIALTIES IN ACTION) */}
      <section className="py-18 lg:py-22 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-[-0.03em]">
                Inside Our Digital Delivery
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Real systems across automated WhatsApp pipelines, AI search visibility, mobile ops portals, and multilingual LMS courses
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                src: '/images/digital-work/digital-craft-strategy.jpg',
                tag: 'AI Automation',
                title: 'Workflow Mapping & Planning',
                href: getDigitalSiteUrl('/ai-automation'),
                accent: '#ff8c42',
              },
              {
                src: '/images/digital-work/digital-hero-skyline.jpg',
                tag: 'SEO, AEO & GEO',
                title: 'Google & AI Search Reach',
                href: getDigitalSiteUrl('/seo-aeo-geo'),
                accent: '#28c2ff',
              },
              {
                src: '/images/digital-work/digital-hero-studio.jpg',
                tag: 'Web & Software',
                title: 'Dedicated Engineering Studio',
                href: getDigitalSiteUrl('/web-app-software'),
                accent: '#ff8c42',
              },
              {
                src: '/images/digital-work/digital-craft-audio.jpg',
                tag: 'LMS & E-Training',
                title: 'Multilingual Voiceover Studio',
                href: getDigitalSiteUrl('/lms-content-digitization'),
                accent: '#28c2ff',
              },
            ].map((item) => (
              <Link
                key={item.src}
                href={item.href}
                className="group relative aspect-[16/11] rounded-2xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-xs block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 space-y-0.5">
                  <span
                    className="text-[12px] font-display font-extrabold uppercase tracking-wider block"
                    style={{ color: item.accent }}
                  >
                    {item.tag}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-display font-bold text-white leading-snug">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-white/70 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DARK EDITORIAL CASE STUDIES */}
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
                Real client work across renewable energy, retail L&amp;D, and custom platforms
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
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[12px] font-semibold text-[#28c2ff]">
                    {featuredCase.category}
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white leading-tight group-hover:text-[#28c2ff] transition-colors">
                    {featuredCase.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                    {featuredCase.shortSummary}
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
                        className="text-[12px] font-display font-extrabold uppercase tracking-wider"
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
            <BrochureDownloadButton
              brochureId="digital"
              label="Download Brochure"
              variant="white"
              className="py-3 shrink-0"
            />
          </div>
        </div>
      </section>

      {/* 6. CLIENTS + FAQS */}
      <ClientTicker heading="Organizations We Serve" />

      <div id="faqs" className="scroll-mt-20">
        <FAQAccordion
          faqs={digitalFaqs}
          title="Digital Solutions FAQs"
          subtitle="Quick answers on AI safety, Google and AI search, full ownership, and interactive LMS courses"
        />
      </div>

      {/* 7. DIRECT DIGITAL ENQUIRY (5/7 VISUAL SPLIT) */}
      <section
        id="project-enquiry"
        className="py-20 lg:py-24 bg-paper-dots border-t border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-md">
              <Image
                src="/images/digital-work/digital-hero-automation.jpg"
                alt="Hone ST Digital Solutions headquarters and engineering studio"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff] block">
                    Ahmedabad Engineering Team
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-black leading-snug">
                    Ready to Scope a Project?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Every project brief goes straight to our delivery leads with a clear scope and timeline within one business day
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-2.5 text-xs sm:text-sm font-semibold">
                  <a
                    href={SITE_CONFIG.contact.phonesHref[0]}
                    className="flex items-center gap-2.5 text-slate-100 hover:text-[#ff8c42] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#ff8c42] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.phones[0]}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="flex items-center gap-2.5 text-slate-100 hover:text-[#28c2ff] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#28c2ff] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-display font-black text-slate-950">
                  Start a Digital Project
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Share goals for AI automation, Google and AI search, custom software, or interactive LMS courses
                </p>
              </div>

              <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form…</div>}>
                <ContactForm
                  defaultSubject="Digital Solutions Enquiry"
                  sourceSite="digital.honestsol.com"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <OtherServicesSection exclude="digital-solutions" fromDigitalSubdomain />
    </div>
  );
}
