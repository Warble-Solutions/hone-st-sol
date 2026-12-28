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
  AlertCircle,
} from 'lucide-react';
import {
  DIGITAL_SERVICES,
  DIGITAL_CASE_STUDIES,
  getDigitalServiceBySlug,
  getDigitalCaseStudyBySlug,
} from '@/data/digital-services';
import CinematicBanner from '@/components/CinematicBanner';
import { DigitalServiceHeroVisual } from '@/components/DigitalVisualShowcase';
import OpenProposalButton from '@/components/OpenProposalButton';
import FAQAccordion from '@/components/FAQAccordion';
import ContactForm from '@/components/ContactForm';
import { DIGITAL_SITE_ORIGIN, getDigitalSiteUrl } from '@/lib/site-config';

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

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `${DIGITAL_SITE_ORIGIN}/${service.slug}`,
    },
  };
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
      {/* 1. CLEAN FULL-BLEED CINEMATIC HERO BANNER */}
      <CinematicBanner
        image={service.studioImage}
        imageAlt={service.title}
        label="Hone ST Digital Solutions"
        labelColor={service.accent === '#e16922' ? 'orange' : 'cyan'}
        titlePrefix={service.shortTitle}
        subtitle={service.tagline}
        ctaType="proposal"
        ctaLabel="Get a Proposal"
        proposalServiceSlug={service.slug}
        backLink={{ label: 'All Digital Solutions', href: getDigitalSiteUrl('/') }}
      />

      {/* 2. INTERACTIVE PREVIEW + CONCISE OVERVIEW */}
      <section className="py-18 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Concise Overview Copy + Bottlenecks */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-[-0.025em] leading-[1.1]">
                {service.overviewTitle}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.overviewParagraphs[0]}
              </p>

              <div className="pt-4 border-t border-slate-200/90 space-y-3.5">
                <h3 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#0284c7]">
                  Problems Solved
                </h3>
                <div className="space-y-2.5">
                  {service.painPointsSolved.map((pain) => (
                    <div key={pain} className="flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm font-semibold text-slate-800 leading-snug">
                        {pain}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Live Product Preview */}
            <div className="lg:col-span-7">
              <DigitalServiceHeroVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SWISS 3x2 HAIRLINE ARCHITECTURAL CAPABILITY MATRIX */}
      <section className="py-20 lg:py-26 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-black text-slate-950 tracking-[-0.03em] leading-[1.08]">
                What We Deliver Under {service.shortTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[62ch]">
                Engage us for a single focused capability or combine any of the six modules below into a unified scope.
              </p>
            </div>
            <OpenProposalButton
              serviceSlug={service.slug}
              label={`Customize ${service.shortTitle}`}
              variant="dark"
            />
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden shadow-xs">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="bg-white p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <h3 className="text-xl font-display font-black text-slate-950 leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cap.summary}</p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {cap.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: idx % 2 === 0 ? '#e16922' : '#0284c7' }}
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONNECTED EXECUTION TIMELINE + DELIVERABLES LEDGER */}
      <section className="py-20 lg:py-26 bg-studio-stage text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 7 Cols: Connected 4-Step Vertical Rail + Ideal For */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-2.5">
                <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-[-0.03em]">
                  From First Call to Production Handover
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-[58ch]">
                  Clear milestones, live staging checks, and documented ownership at every step.
                </p>
              </div>

              <div className="relative pl-8 space-y-6">
                <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/15" aria-hidden="true" />
                {service.processSteps.map((st, idx) => (
                  <div key={st.step} className="relative space-y-1.5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[32px] top-1 w-6 h-6 rounded-full border border-white/20 bg-[#0D1424] text-[10px] font-mono font-bold flex items-center justify-center tabular-nums"
                      style={{ color: idx % 2 === 0 ? '#ff8c42' : '#28c2ff' }}
                    >
                      {st.step}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-black text-white">
                      {st.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-[58ch]">
                      {st.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Ideal For Inline Section */}
              <div className="pt-8 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff]">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Who Uses This Service Most</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.idealFor.map((profile) => (
                    <div
                      key={profile}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{profile}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Crisp White Deliverables Ledger */}
            <div className="lg:col-span-5 rounded-3xl bg-white text-slate-950 p-8 sm:p-10 shadow-2xl space-y-6">
              <div className="space-y-1.5 pb-4 border-b border-slate-100">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                  Deliverables Checklist
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Everything included when a project ships
                </p>
              </div>

              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-slate-800"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: service.accent }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-3">
                <OpenProposalButton
                  serviceSlug={service.slug}
                  label={`Request ${service.shortTitle} Proposal`}
                  variant="orange"
                  fullWidth
                />
                <p className="text-center text-xs text-slate-500">
                  Response within 1 business day from our Ahmedabad engineering team
                </p>
              </div>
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
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[11px] font-semibold text-[#ff8c42]">
                {relatedCase.sector}
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white leading-snug">
                {relatedCase.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[60ch]">
                {relatedCase.solutionSummary}
              </p>
              <div className="grid grid-cols-3 divide-x divide-white/10 pt-2 border-t border-white/10">
                {relatedCase.metrics.map((m, idx) => (
                  <div key={m.label} className={idx > 0 ? 'pl-4' : 'pr-4'}>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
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

      {/* 7. DIRECT ENQUIRY + OTHER 3 DIGITAL SPECIALTIES */}
      <section id="service-enquiry" className="py-20 bg-paper-dots border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-black text-slate-950">
                Discuss {service.shortTitle} Scope
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Share a few lines about project goals or paste a website link, and our team will respond within one business day.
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
      </section>

      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Explore Our Other 3 Core Specialties
            </h2>
            <Link
              href={getDigitalSiteUrl('/')}
              className="text-xs font-display font-bold uppercase tracking-wider text-[#0284c7] hover:text-[#e16922] transition-colors"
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
                    <span className="text-base font-display font-bold text-slate-950 group-hover:text-[#0284c7] transition-colors block leading-snug">
                      {item.shortTitle}
                    </span>
                    <span className="text-xs text-slate-500 line-clamp-2 block leading-relaxed">
                      {item.tagline}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#e16922] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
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
