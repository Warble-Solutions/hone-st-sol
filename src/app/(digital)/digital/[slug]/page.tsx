import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Building2,
} from 'lucide-react';
import {
  DIGITAL_SERVICES,
  DIGITAL_CASE_STUDIES,
  getDigitalServiceBySlug,
  getDigitalCaseStudyBySlug,
} from '@/data/digital-services';
import CinematicBanner from '@/components/CinematicBanner';
import { DigitalServiceHeroVisual } from '@/components/DigitalVisualShowcase';
import {
  ExpandableOverviewAndProblems,
  ExpandableCapabilityCards,
  ExpandableProcessSteps,
  ExpandableDeliverablesCard,
} from '@/components/DigitalServiceInteractiveSections';
import FAQAccordion from '@/components/FAQAccordion';
import ContactForm from '@/components/ContactForm';
import { getDigitalSiteUrl } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return DIGITAL_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getDigitalServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return pageMetadata({
    site: 'digital',
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    path: `/${service.slug}`,
  });
}

export default async function DigitalServiceLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getDigitalServiceBySlug(slug);
  if (!service) notFound();

  const relatedCase =
    (service.relatedCaseStudySlug
      ? getDigitalCaseStudyBySlug(service.relatedCaseStudySlug)
      : undefined) || DIGITAL_CASE_STUDIES[0];
  const otherServices = DIGITAL_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. CLEAN DARK ARCHITECTURAL STUDIO HERO BANNER */}
      <CinematicBanner
        variant="studio"
        studioTheme={service.studioTheme}
        label="Hone ST Digital Solutions"
        labelColor={service.accent === '#e16922' ? 'orange' : 'cyan'}
        titlePrefix={service.shortTitle}
        highlightColor={service.accent === '#e16922' ? 'orange' : 'cyan'}
        subtitle={service.tagline}
        ctaType="proposal"
        ctaLabel="Get a Proposal"
        proposalServiceSlug={service.slug}
        backLink={{ label: 'All Digital Solutions', href: getDigitalSiteUrl('/') }}
      />

      {/* 2. INTERACTIVE PREVIEW + CRISP CLICK-TO-EXPAND OVERVIEW & PROBLEMS */}
      <section className="py-18 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Crisp Overview Copy + Click-to-Expand Problems */}
            <div className="lg:col-span-5">
              <ExpandableOverviewAndProblems
                overviewTitle={service.overviewTitle}
                overviewShort={service.overviewShort}
                overviewParagraphs={service.overviewParagraphs}
                painPointsSolved={service.painPointsSolved}
                accent={service.accent}
              />
            </div>

            {/* Interactive Live Product Preview */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <DigitalServiceHeroVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CLICK-TO-EXPAND 6-MODULE CAPABILITY GRID */}
      <section className="py-20 lg:py-24 bg-slate-50/50 border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <ExpandableCapabilityCards
            serviceSlug={service.slug}
            shortTitle={service.shortTitle}
            capabilities={service.capabilities}
          />

          {/* 3-Visual Service Showcase Strip */}
          <div className="pt-10 border-t border-slate-200/80 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-display font-black text-slate-950 tracking-tight">
                {service.shortTitle} in Action
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                Visual Delivery Snapshots
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.galleryImages.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-xs group"
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-[#070B14]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-xs sm:text-sm font-display font-bold text-white leading-snug">
                      {img.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONNECTED EXECUTION TIMELINE + CLICK-TO-EXPAND DELIVERABLES */}
      <section className="py-20 lg:py-24 bg-studio-stage text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 7 Cols: Connected 4-Step Interactive Rail + Crisp Ideal-For Tags */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-[-0.03em]">
                  From First Call to Handover
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-[54ch]">
                  Select any milestone to see how each phase runs
                </p>
              </div>

              <ExpandableProcessSteps steps={service.processSteps} />

              {/* Crisp Ideal-For Tag Chips */}
              <div className="pt-6 border-t border-white/10 space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff]">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Built For</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.idealFor.map((profile) => (
                    <span
                      key={profile}
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs sm:text-sm font-semibold text-slate-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{profile}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Crisp Click-to-Expand Deliverables Card */}
            <div className="lg:col-span-5">
              <ExpandableDeliverablesCard
                deliverables={service.deliverables}
                accent={service.accent}
                serviceSlug={service.slug}
                shortTitle={service.shortTitle}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. RELATED CASE STUDY SPLIT SPOTLIGHT */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="studio-panel rounded-3xl text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#070B14]">
              <Image
                src={relatedCase.coverImage}
                alt={relatedCase.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A101F]/80 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[12px] font-semibold text-[#ff8c42]">
                {relatedCase.sector}
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white leading-snug">
                {relatedCase.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[60ch]">
                {relatedCase.shortSummary}
              </p>
              <div className="grid grid-cols-3 divide-x divide-white/10 pt-2 border-t border-white/10">
                {relatedCase.metrics.map((m, idx) => (
                  <div key={m.label} className={idx > 0 ? 'pl-4' : 'pr-4'}>
                    <span className="text-[12px] uppercase tracking-wider text-slate-400 block">
                      {m.label}
                    </span>
                    <strong className="text-xs sm:text-sm font-display font-bold text-[#28c2ff] mt-0.5 block">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href={getDigitalSiteUrl(`/case-studies/${relatedCase.slug}`)}
                  className="btn-press inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#28c2ff] hover:bg-[#0ea5e9] text-slate-950 font-display font-black text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101F]"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SERVICE FAQS */}
      <FAQAccordion
        faqs={service.faqs}
        title={`${service.shortTitle} FAQs`}
        subtitle="Straightforward answers on timelines, ownership, deliverables, and ongoing support"
      />

      {/* 7. DIRECT ENQUIRY (5/7 VISUAL SPLIT) + OTHER 3 DIGITAL SPECIALTIES */}
      <section id="service-enquiry" className="py-20 bg-paper-dots border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-md">
              <Image
                src={service.enquiryImage.src}
                alt={service.enquiryImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white space-y-3">
                <span
                  className="text-xs font-display font-extrabold uppercase tracking-wider block"
                  style={{ color: service.accent === '#e16922' ? '#ff8c42' : '#28c2ff' }}
                >
                  Ahmedabad Digital Engineering Team
                </span>
                <h3 className="text-2xl font-display font-black leading-snug">
                  Scoped &amp; Delivered With 100% Ownership
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Direct review by project leads within one business day, backed by clear milestones and ongoing post-launch care
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-display font-black text-slate-950">
                  Discuss {service.shortTitle} Scope
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Share a few lines about project goals or paste a website link, and our team will respond within one business day
                </p>
              </div>

              <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form…</div>}>
                <ContactForm
                  defaultSubject={`Digital Enquiry: ${service.title}`}
                  sourceSite="digital.honestsol.com"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Explore Our Other 3 Core Specialties
            </h2>
            <Link
              href={getDigitalSiteUrl('/')}
              className="text-xs font-display font-bold uppercase tracking-wider text-ink-cyan hover:text-ink-orange transition-colors"
            >
              Back to Digital Overview &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={getDigitalSiteUrl(`/${item.slug}`)}
                className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <div className="relative h-44 w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={item.studioImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/75 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex items-start justify-between gap-3 flex-1">
                  <div className="min-w-0 space-y-1">
                    <span className="text-base font-display font-bold text-slate-950 group-hover:text-ink-cyan transition-colors block leading-snug">
                      {item.shortTitle}
                    </span>
                    <span className="text-xs text-slate-500 line-clamp-2 block leading-relaxed">
                      {item.tagline}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-ink-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
