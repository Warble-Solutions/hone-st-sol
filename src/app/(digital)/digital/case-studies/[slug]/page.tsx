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
      {/* Dark Studio Split Case Header WITH Cover Photography */}
      <section className="relative bg-[#070B14] bg-studio-grid text-white border-b border-white/10 overflow-hidden py-16 sm:py-22">
        <div className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#28c2ff]/12 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#e16922]/12 blur-[110px]" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <Link
            href={getDigitalSiteUrl('/case-studies')}
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-slate-400 hover:text-[#28c2ff] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#ff8c42]">
                  Case {cs.num} &bull; {cs.category} &bull; {cs.sector}
                </span>
                <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-[1.08]">
                  {cs.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cs.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-2xl bg-[#0D1424]/90 border border-white/10 backdrop-blur-sm"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {m.label}
                    </span>
                    <strong className="text-base sm:text-lg font-display font-black text-[#28c2ff] mt-1 block">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <OpenProposalButton
                  serviceSlug={cs.relatedServiceSlug}
                  label={`Plan a Similar ${cs.category} Project`}
                  variant="orange"
                  className="text-xs uppercase tracking-wider px-6 py-3.5"
                />
                {relatedService && (
                  <Link
                    href={getDigitalSiteUrl(`/${relatedService.slug}`)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-display font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Explore {relatedService.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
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

      {/* Case Breakdown */}
      <section className="py-18 sm:py-22 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-7 space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#e16922]">
              Client Objective
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{cs.objective}</p>
          </div>
          <div className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-7 space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7]">
              Key Challenge
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{cs.challenge}</p>
          </div>
          <div className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-7 space-y-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              Our Execution
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {cs.solutionSummary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 space-y-4 shadow-sm">
            <h2 className="text-xl font-display font-black text-slate-950">What We Delivered</h2>
            <ul className="space-y-3">
              {cs.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0D1424] text-white rounded-2xl border border-slate-800 p-7 sm:p-8 space-y-4 shadow-lg">
            <h2 className="text-xl font-display font-black text-white">Key Outcomes</h2>
            <ul className="space-y-3">
              {cs.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#28c2ff] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            {relatedService && (
              <div className="pt-4 border-t border-white/10">
                <Link
                  href={getDigitalSiteUrl(`/${relatedService.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#28c2ff] hover:text-white transition-colors"
                >
                  <span>Explore {relatedService.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Project Enquiry */}
        <div className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-8 sm:p-10 space-y-6">
          <div className="space-y-1.5">
            <span className="eyebrow-orange">Start Your Project</span>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              Discuss a Similar {cs.category} Project
            </h2>
          </div>
          <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form...</div>}>
            <ContactForm
              defaultSubject={`Case Study Enquiry: ${cs.category}`}
              sourceSite="digital.honestsol.com"
            />
          </Suspense>
        </div>

        {/* Other Case Studies WITH Cover Thumbnails */}
        <div className="pt-4 space-y-5">
          <h3 className="text-xl font-display font-black text-slate-950">More Case Studies</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherCases.map((oc) => (
              <Link
                key={oc.slug}
                href={getDigitalSiteUrl(`/case-studies/${oc.slug}`)}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-slate-300 hover:shadow-md transition-all overflow-hidden group"
              >
                <div className="relative h-36 w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={oc.coverImage}
                    alt={oc.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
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
