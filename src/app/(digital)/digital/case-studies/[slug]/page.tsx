import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  DIGITAL_CASE_STUDIES,
  getDigitalCaseStudyBySlug,
  getDigitalServiceBySlug,
} from '@/data/digital-services';
import ContactForm from '@/components/ContactForm';
import OpenProposalButton from '@/components/OpenProposalButton';
import { DIGITAL_SITE_ORIGIN, getDigitalSiteUrl } from '@/lib/site-config';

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

  return {
    title: cs.title,
    description: cs.objective,
    alternates: {
      canonical: `${DIGITAL_SITE_ORIGIN}/case-studies/${cs.slug}`,
    },
  };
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
      {/* Architectural Dark Stage Split Case Header with Atmospheric Backdrop */}
      <section className="bg-[#070B14] text-white border-b border-white/10 py-16 sm:py-22 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <Image
            src={cs.coverImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25 blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/96 via-[#070B14]/86 to-[#070B14]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/55" />
        </div>
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8 relative z-10">
          <Link
            href={getDigitalSiteUrl('/case-studies')}
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-slate-400 hover:text-[#28c2ff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] rounded-md"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#ff8c42]">
                  {cs.category} &bull; {cs.sector}
                </span>
                <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-[-0.03em] leading-[1.06]">
                  {cs.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-y border-white/10 py-4">
                {cs.metrics.map((m, i) => (
                  <div key={m.label} className={i > 0 ? 'pt-3 sm:pt-0 sm:pl-5' : 'pb-3 sm:pb-0 sm:pr-5'}>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {m.label}
                    </span>
                    <strong className="text-base sm:text-lg font-display font-black text-[#28c2ff] mt-0.5 block">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <OpenProposalButton
                  serviceSlug={cs.relatedServiceSlug}
                  label="Plan a Similar Project"
                  variant="orange"
                  className="text-xs uppercase tracking-wider px-6 py-3.5"
                />
                {relatedService && (
                  <Link
                    href={getDigitalSiteUrl(`/${relatedService.slug}`)}
                    className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14]/70 hover:bg-white/[0.14] backdrop-blur-md text-white border border-white/20 font-display font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
                  >
                    <span>Explore {relatedService.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-white/15 bg-[#0D1424] shadow-2xl">
                <Image
                  src={cs.coverImage}
                  alt={cs.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Breakdown Ledger */}
      <section className="py-18 sm:py-22 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-y border-slate-200 py-8">
          <div className="pb-6 md:pb-0 md:pr-8 space-y-2.5">
            <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#e16922]">
              Client Objective
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{cs.objective}</p>
          </div>
          <div className="py-6 md:py-0 md:px-8 space-y-2.5">
            <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#0284c7]">
              Key Challenge
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{cs.challenge}</p>
          </div>
          <div className="pt-6 md:pt-0 md:pl-8 space-y-2.5">
            <span className="text-xs font-display font-extrabold uppercase tracking-wider text-emerald-600">
              Our Execution
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {cs.solutionSummary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-xl font-display font-black text-slate-950">What We Delivered</h2>
            <ul className="space-y-3">
              {cs.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="studio-panel text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="text-xl font-display font-black text-white">Key Outcomes</h2>
              <ul className="space-y-3">
                {cs.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#28c2ff] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            {relatedService && (
              <div className="pt-4 border-t border-white/10">
                <Link
                  href={getDigitalSiteUrl(`/${relatedService.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#28c2ff] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] rounded"
                >
                  <span>Explore {relatedService.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Project Enquiry */}
        <div className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-8 sm:p-10 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Discuss a Similar {cs.category} Project
            </h2>
            <p className="text-sm text-slate-600">
              Share current project goals and our team will prepare a focused scope.
            </p>
          </div>
          <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form…</div>}>
            <ContactForm
              defaultSubject={`Case Study Enquiry: ${cs.category}`}
              sourceSite="digital.honestsol.com"
            />
          </Suspense>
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
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#e16922] block">
                    {oc.category}
                  </span>
                  <h4 className="text-sm font-display font-bold text-slate-950 group-hover:text-[#0284c7] leading-snug transition-colors">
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
