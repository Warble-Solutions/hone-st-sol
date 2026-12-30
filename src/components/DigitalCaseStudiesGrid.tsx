'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getDigitalSiteUrl } from '@/lib/site-config';
import {
  DIGITAL_CASE_STUDIES,
  type DigitalCaseStudy,
} from '@/data/digital-services';
import OpenProposalButton from './OpenProposalButton';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-automation', label: 'AI Automation' },
  { id: 'seo-aeo-geo', label: 'SEO, AEO & GEO' },
  { id: 'web-app-software', label: 'Web & Software' },
  { id: 'lms-content-digitization', label: 'LMS & E-Training' },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]['id'];

function FeaturedSpotlight({ cs }: { cs: DigitalCaseStudy }) {
  const [tab, setTab] = useState<'overview' | 'deliverables'>('overview');
  const isOrange = cs.accent === '#e16922';

  return (
    <article className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_24px_60px_-28px_rgba(7,11,20,0.14)] grid grid-cols-1 lg:grid-cols-12 group">
      {/* Left 6 Cols: Full-Bleed Photography */}
      <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-[#070B14] overflow-hidden">
        <Image
          src={cs.coverImage}
          alt={cs.title}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-[#070B14]/20 to-transparent" />
        <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-[12px] font-display font-extrabold uppercase tracking-wider ${
              isOrange
                ? 'bg-action-orange text-white'
                : 'bg-[#28c2ff] text-slate-950'
            }`}
          >
            Featured Case
          </span>
          <span className="px-3 py-1 rounded-full bg-[#070B14]/80 backdrop-blur-md border border-white/15 text-[12px] font-semibold text-white">
            {cs.sector}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff]">
            {cs.category}
          </span>
        </div>
      </div>

      {/* Right 6 Cols: Crisp Brief + Fixed-Height In-Place Tab Swap (0px Shift) */}
      <div className="lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-display font-black text-slate-950 tracking-tight leading-[1.12]">
            {cs.title}
          </h2>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label="Case study view"
            className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'overview'}
              onClick={() => setTab('overview')}
              className={`px-4 py-1.5 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                tab === 'overview'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'deliverables'}
              onClick={() => setTab('deliverables')}
              className={`px-4 py-1.5 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                tab === 'deliverables'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Deliverables ({cs.deliverables.length})
            </button>
          </div>

          {/* Fixed-Height Swappable Content Box (0px Shift) */}
          <div className="min-h-[168px] flex flex-col justify-center">
            {tab === 'overview' ? (
              <div key="overview" className="swap-fade space-y-5">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {cs.shortSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 py-4">
                  {cs.metrics.map((m, idx) => (
                    <div
                      key={m.label}
                      className={
                        idx === 0
                          ? 'pb-3 sm:pb-0 sm:pr-4'
                          : idx === 1
                          ? 'py-3 sm:py-0 sm:px-4'
                          : 'pt-3 sm:pt-0 sm:pl-4'
                      }
                    >
                      <span className="text-[12px] font-bold uppercase tracking-wider text-slate-500 block">
                        {m.label}
                      </span>
                      <strong className="text-xs sm:text-sm font-display font-extrabold text-slate-950 mt-0.5 block">
                        {m.value}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div key="deliverables" className="swap-fade space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {cs.solutionSummary}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-1">
                  {cs.deliverables.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-800 font-semibold"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
            className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14] hover:bg-action-orange text-white font-display font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e16922]"
          >
            <span>Read Full Case Study</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <OpenProposalButton
            serviceSlug={cs.relatedServiceSlug}
            label="Request Similar Scope"
            variant="white"
            className="text-xs uppercase tracking-wider px-5 py-3.5 bg-slate-100 hover:bg-slate-200 border border-slate-200"
          />
        </div>
      </div>
    </article>
  );
}

function EditorialCaseRow({ cs }: { cs: DigitalCaseStudy }) {
  const [tab, setTab] = useState<'overview' | 'deliverables'>('overview');
  const isOrange = cs.accent === '#e16922';

  return (
    <article className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center group">
      {/* Left 4 Cols: Studio Photo */}
      <Link
        href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
        className="lg:col-span-4 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#070B14] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
      >
        <Image
          src={cs.coverImage}
          alt={cs.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/75 via-transparent to-transparent" />
        <span className="absolute bottom-3.5 left-4 text-[12px] font-display font-extrabold uppercase tracking-wider text-white">
          {cs.sector}
        </span>
      </Link>

      {/* Middle 5 Cols: Crisp Title + Fixed-Height In-Place Tab Swap (0px Shift) */}
      <div className="lg:col-span-5 space-y-3.5">
        <span
          className={`text-xs font-display font-extrabold uppercase tracking-wider block ${
            isOrange ? 'text-ink-orange' : 'text-ink-cyan'
          }`}
        >
          {cs.category}
        </span>
        <h3 className="text-2xl font-display font-black text-slate-950 tracking-tight leading-snug">
          <Link
            href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
            className="hover:text-ink-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded"
          >
            {cs.title}
          </Link>
        </h3>

        <div
          role="tablist"
          aria-label={`${cs.title} details`}
          className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/80"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'overview'}
            onClick={() => setTab('overview')}
            className={`px-3.5 py-1 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
              tab === 'overview'
                ? 'bg-white text-slate-950 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Summary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'deliverables'}
            onClick={() => setTab('deliverables')}
            className={`px-3.5 py-1 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
              tab === 'deliverables'
                ? 'bg-white text-slate-950 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Deliverables ({cs.deliverables.length})
          </button>
        </div>

        {/* Fixed-Height Content Box (0px Shift) */}
        <div className="min-h-[76px] flex flex-col justify-center">
          {tab === 'overview' ? (
            <p key="summary" className="swap-fade text-sm text-slate-600 leading-relaxed">
              {cs.shortSummary}
            </p>
          ) : (
            <ul key="deliverables" className="swap-fade grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
              {cs.deliverables.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-2 text-xs text-slate-700 font-semibold"
                >
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Right 3 Cols: Metrics Ledger + Direct Actions */}
      <div className="lg:col-span-3 lg:border-l lg:border-slate-200 lg:pl-7 space-y-5">
        <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
          {cs.metrics.map((m) => (
            <div key={m.label}>
              <span className="text-[12px] font-bold uppercase tracking-wider text-slate-500 block">
                {m.label}
              </span>
              <strong className="text-xs sm:text-sm font-display font-extrabold text-slate-950 block mt-0.5">
                {m.value}
              </strong>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap lg:flex-col gap-2.5 pt-1">
          <Link
            href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
            className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#070B14] hover:bg-action-orange text-white font-display font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e16922]"
          >
            <span>Read Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <OpenProposalButton
            serviceSlug={cs.relatedServiceSlug}
            label="Similar Scope"
            variant="white"
            className="text-xs uppercase tracking-wider px-5 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 justify-center"
          />
        </div>
      </div>
    </article>
  );
}

export default function DigitalCaseStudiesGrid() {
  const [filter, setFilter] = useState<FilterId>('all');

  const visibleCases =
    filter === 'all'
      ? DIGITAL_CASE_STUDIES
      : DIGITAL_CASE_STUDIES.filter((cs) => cs.relatedServiceSlug === filter);

  const [leadCase, ...restCases] = visibleCases;

  return (
    <section className="py-16 sm:py-22 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
      {/* Interactive Specialty Filter Rail */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter case studies by practice"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.id)}
                className={`btn-press px-4 py-2 rounded-full text-xs font-display font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                  active
                    ? 'bg-[#070B14] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          Showing {visibleCases.length} of {DIGITAL_CASE_STUDIES.length} engagements
        </span>
      </div>

      {/* Editorial Showcase: Featured Spotlight + Clean Hairline Rows */}
      <div key={filter} className="swap-fade space-y-12">
        {leadCase && <FeaturedSpotlight cs={leadCase} />}

        {restCases.length > 0 && (
          <div className="border-t border-slate-200 divide-y divide-slate-200">
            {restCases.map((cs) => (
              <EditorialCaseRow key={cs.slug} cs={cs} />
            ))}
          </div>
        )}
      </div>

      {/* Quiet Service Bridge */}
      <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Need a custom AI automation workflow or private enterprise walkthrough?
        </p>
        <Link
          href={getDigitalSiteUrl('/contact')}
          className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider text-ink-cyan hover:text-ink-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded"
        >
          <span>Schedule a Capabilities Walkthrough</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
