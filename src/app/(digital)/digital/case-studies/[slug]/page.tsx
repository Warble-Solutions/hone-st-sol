import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  DIGITAL_CASE_STUDIES,
  getDigitalCaseStudyBySlug,
  getDigitalServiceBySlug,
} from '@/data/digital-services';
import CinematicBanner from '@/components/CinematicBanner';
import {
  CaseStudyNarrativeCards,
  CaseStudyDeliverablesAndOutcomes,
} from '@/components/CaseStudyExpandableBreakdown';
import ContactForm from '@/components/ContactForm';
import { getDigitalSiteUrl } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return DIGITAL_CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getDigitalCaseStudyBySlug(slug);
  if (!cs) return { title: 'Case Study Not Found' };

  return pageMetadata({
    site: 'digital',
    title: cs.title,
    description: cs.objective,
    path: `/case-studies/${cs.slug}`,
    type: 'article',
    image: { url: cs.coverImage, alt: cs.title },
  });
}

export default async function DigitalCaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getDigitalCaseStudyBySlug(slug);
  if (!cs) notFound();

  const relatedService = getDigitalServiceBySlug(cs.relatedServiceSlug);
  const otherCases = DIGITAL_CASE_STUDIES.filter((c) => c.slug !== cs.slug);

  return (
    <div className="bg-white min-h-screen">
      {/* Clean Dark Architectural Studio Case Banner */}
      <CinematicBanner
        variant="studio"
        label={`${cs.category} · ${cs.sector}`}
        labelColor={cs.accent === '#e16922' ? 'orange' : 'cyan'}
        titlePrefix={cs.title}
        highlightColor={cs.accent === '#e16922' ? 'orange' : 'cyan'}
        subtitle={cs.shortSummary}
        ctaType="proposal"
        ctaLabel="Plan a Similar Project"
        proposalServiceSlug={cs.relatedServiceSlug}
        backLink={{ label: 'Back to Case Studies', href: getDigitalSiteUrl('/case-studies') }}
      />

      {/* Case Breakdown Ledger */}
      <section className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl bg-slate-50 border border-slate-200/90 p-5">
          {cs.metrics.map((m, i) => (
            <div key={m.label} className={i > 0 ? 'pt-3 sm:pt-0 sm:pl-6' : 'pb-3 sm:pb-0 sm:pr-6'}>
              <span className="text-[12px] font-bold uppercase tracking-wider text-slate-500 block">
                {m.label}
              </span>
              <strong className="text-base sm:text-lg font-display font-black text-slate-950 mt-0.5 block">
                {m.value}
              </strong>
            </div>
          ))}
        </div>
        <CaseStudyNarrativeCards
          objectiveHeadline={cs.objectiveHeadline}
          objective={cs.objective}
          challengeHeadline={cs.challengeHeadline}
          challenge={cs.challenge}
          solutionHeadline={cs.solutionHeadline}
          solutionSummary={cs.solutionSummary}
        />

        {/* Visual Delivery Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-xs group">
            <Image
              src={cs.coverImage}
              alt={cs.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[#ff8c42] block">
                {cs.sector}
              </span>
              <p className="text-sm font-display font-bold text-white leading-snug mt-0.5">
                {cs.title}
              </p>
            </div>
          </div>

          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-xs group">
            <Image
              src={cs.secondaryImage}
              alt={cs.secondaryCaption}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[#28c2ff] block">
                Execution Visual
              </span>
              <p className="text-sm font-display font-bold text-white leading-snug mt-0.5">
                {cs.secondaryCaption}
              </p>
            </div>
          </div>
        </div>

        <CaseStudyDeliverablesAndOutcomes
          deliverables={cs.deliverables}
          outcomes={cs.outcomes}
          relatedServiceHref={
            relatedService ? getDigitalSiteUrl(`/${relatedService.slug}`) : undefined
          }
          relatedServiceTitle={relatedService?.shortTitle}
        />

        {/* Project Enquiry (5/7 Visual Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-sm">
            <Image
              src={cs.secondaryImage}
              alt={cs.secondaryCaption}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/92 via-[#070B14]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white space-y-2">
              <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[#28c2ff] block">
                {cs.category}
              </span>
              <h3 className="text-xl font-display font-black leading-snug">
                Plan a Similar Engagement
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Our Ahmedabad engineering team reviews every scope brief within one business day
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-slate-50/70 border border-slate-200/90 p-8 sm:p-10 space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                Discuss a Similar {cs.category} Project
              </h2>
              <p className="text-sm text-slate-600">
                Share current project goals and our team will prepare a focused scope
              </p>
            </div>
            <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form…</div>}>
              <ContactForm
                defaultSubject={`Case Study Enquiry: ${cs.category}`}
                sourceSite="digital.honestsol.com"
              />
            </Suspense>
          </div>
        </div>

        {/* Other Case Studies */}
        <div className="pt-4 space-y-5">
          <h3 className="text-2xl font-display font-black text-slate-950">More Case Studies</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherCases.map((oc) => (
              <Link
                key={oc.slug}
                href={getDigitalSiteUrl(`/case-studies/${oc.slug}`)}
                className="rounded-2xl bg-white border border-slate-200/90 card-clean overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <div className="relative h-36 w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={oc.coverImage}
                    alt={oc.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-[12px] font-extrabold uppercase tracking-wider text-ink-orange block">
                    {oc.category}
                  </span>
                  <h4 className="text-sm font-display font-bold text-slate-950 group-hover:text-ink-cyan leading-snug transition-colors">
                    {oc.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
