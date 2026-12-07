import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight, FileDown } from 'lucide-react';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_CASE_STUDIES } from '@/data/digital-services';
import OpenProposalButton from '@/components/OpenProposalButton';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Explore real business outcomes delivered by Hone ST Digital Solutions across SEO Optimization, Website Development, and Email Marketing.',
};

export default function DigitalCaseStudiesPage() {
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
              Proven Client Work
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-[1.06]">
              Client Work Across <span className="text-[#28c2ff]">Search, Web &amp; Email</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              See how Hone ST Digital Solutions has helped companies improve search rankings, launch responsive websites, and stay connected with B2B buyers over email.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <OpenProposalButton
              label="Get a Proposal"
              variant="orange"
              className="text-xs uppercase tracking-wider px-6 py-3.5"
            />
            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-display font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#28c2ff]" />
              <span>Digital Brochure</span>
            </a>
          </div>
        </div>
      </section>

      {/* Crisp White Case Studies Grid */}
      <section className="py-18 sm:py-24 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DIGITAL_CASE_STUDIES.map((cs) => (
            <div
              key={cs.slug}
              className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={cs.coverImage}
                    alt={cs.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[11px] font-mono font-bold text-white">
                    CASE {cs.num}
                  </span>
                  <span className="absolute bottom-4 left-4 text-xs font-extrabold uppercase tracking-wider text-[#ff8c42]">
                    {cs.category} &bull; {cs.sector}
                  </span>
                </div>

                <div className="p-7 sm:p-9 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 leading-snug tracking-tight">
                    {cs.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{cs.objective}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {cs.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-2xl bg-[#0D1424] text-white border border-slate-800"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                          {m.label}
                        </span>
                        <strong className="text-xs sm:text-sm font-display font-extrabold text-[#28c2ff] mt-1 block">
                          {m.value}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2.5 pt-3 border-t border-slate-100">
                    {cs.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 sm:px-9 pb-8 pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14] hover:bg-[#e16922] text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <OpenProposalButton
                  serviceSlug={cs.relatedServiceSlug}
                  label="Request Similar Results"
                  variant="white"
                  className="text-xs uppercase tracking-wider px-5 py-3.5 bg-slate-100 hover:bg-slate-200 border border-slate-200"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
