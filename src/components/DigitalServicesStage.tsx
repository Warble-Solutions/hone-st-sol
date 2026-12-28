'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bot,
  Globe,
  Search,
  Layers,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';
import OpenProposalButton from './OpenProposalButton';
import { useProposalModal } from './ProposalModalProvider';
import { getDigitalSiteUrl } from '@/lib/site-config';
import {
  DIGITAL_SERVICES,
  type DigitalServiceItem,
} from '@/data/digital-services';

function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: DigitalServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
  }
}

export default function DigitalServicesStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { openProposalModal } = useProposalModal();
  const active = DIGITAL_SERVICES[activeIdx];
  const isOrange = active.accent === '#e16922';

  return (
    <section id="services-breakdown" className="py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-display font-black text-slate-950 tracking-[-0.03em] leading-[1.08]">
              Four Specialized Practices Built to Ship Together
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-[60ch]">
              Select any practice to see real business outcomes, key deliverables, and everything included, or open its full service page.
            </p>
          </div>
          <OpenProposalButton label="Scope a Project" variant="dark" />
        </div>

        {/* DESKTOP: Asymmetric 5 / 7 Editorial Split Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Left 5 Cols: Clean Hairline Directory */}
          <div className="lg:col-span-5 space-y-6">
            <div
              role="tablist"
              aria-label="Core Digital Practices"
              className="border-y border-slate-200 divide-y divide-slate-200"
            >
              {DIGITAL_SERVICES.map((svc, idx) => {
                const selected = idx === activeIdx;
                const svcOrange = svc.accent === '#e16922';

                return (
                  <div
                    key={svc.slug}
                    className={`transition-colors duration-150 ${
                      selected ? 'bg-[#f8fafc]' : 'bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={`practice-tab-${svc.slug}`}
                      aria-selected={selected}
                      aria-controls={`practice-panel-${svc.slug}`}
                      onClick={() => setActiveIdx(idx)}
                      className="w-full text-left px-5 py-6 flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7]"
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          selected
                            ? svcOrange
                              ? 'bg-[#e16922] text-white shadow-sm'
                              : 'bg-[#0284c7] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ServiceIcon name={svc.iconName} className="w-5 h-5" />
                      </span>

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`text-xl font-display font-black tracking-tight leading-snug transition-colors duration-150 ${
                              selected ? 'text-slate-950' : 'text-slate-700'
                            }`}
                          >
                            {svc.shortTitle}
                          </h3>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              selected
                                ? svcOrange
                                  ? 'text-[#e16922] translate-x-0.5'
                                  : 'text-[#0284c7] translate-x-0.5'
                                : 'text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        <p
                          className={`text-sm leading-relaxed transition-colors duration-150 ${
                            selected ? 'text-slate-600' : 'text-slate-500 line-clamp-1'
                          }`}
                        >
                          {selected
                            ? svc.tagline
                            : svc.platformsAndFormats.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                    </button>

                    {/* Direct Landing Page Link (Always Present for SEO & Quick Jump on Active) */}
                    <div
                      className={`px-5 pb-4 pl-[80px] ${
                        selected ? 'block' : 'sr-only'
                      }`}
                    >
                      <Link
                        href={getDigitalSiteUrl(`/${svc.slug}`)}
                        className={`inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded ${
                          svcOrange
                            ? 'text-[#e16922] hover:text-[#b85016]'
                            : 'text-[#0284c7] hover:text-[#0369a1]'
                        }`}
                      >
                        <span>Open full service page</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-3 px-1 text-xs text-slate-500 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Every project is handed over in the client’s name with full ownership of all files and straightforward post-launch support
              </span>
            </div>
          </div>

          {/* Right 7 Cols: Single Commanding Architectural Preview Stage */}
          <div
            key={active.slug}
            id={`practice-panel-${active.slug}`}
            role="tabpanel"
            aria-labelledby={`practice-tab-${active.slug}`}
            className="lg:col-span-7 studio-panel-swap rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_24px_60px_-24px_rgba(7,11,20,0.14)]"
          >
            {/* Full-Bleed Studio Photograph + Headline Overlay */}
            <div className="relative h-[215px] xl:h-[230px] w-full bg-[#070B14] overflow-hidden">
              <Image
                src={active.studioImage}
                alt={active.title}
                fill
                sizes="58vw"
                priority={activeIdx === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/45 to-transparent" />

              {/* Top-Right Verified Outcome Pill */}
              {active.outcomes[0] && (
                <div className="absolute top-5 right-5 px-3.5 py-2 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-white/15 text-right">
                  <div
                    className={`text-sm font-display font-black leading-none ${
                      isOrange ? 'text-[#ff8c42]' : 'text-[#28c2ff]'
                    }`}
                  >
                    {active.outcomes[0].metric}
                  </div>
                  <div className="text-[11px] text-slate-300 font-medium mt-1">
                    {active.outcomes[0].label}
                  </div>
                </div>
              )}

              {/* Bottom Title & Tagline */}
              <div className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-6 xl:px-7 xl:pb-6 flex items-end justify-between gap-4">
                <div className="space-y-1 max-w-xl">
                  <h3 className="text-2xl xl:text-[27px] font-display font-black text-white tracking-tight leading-tight">
                    {active.title}
                  </h3>
                  <p className="text-xs xl:text-sm text-slate-200 leading-relaxed">
                    {active.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Stack Strip + 6-Module Engineering Specification Matrix */}
            <div className="p-6 xl:p-7 space-y-5">
              {/* Platforms & Formats Strip */}
              <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-slate-100">
                {active.platformsAndFormats.map((platform) => (
                  <span
                    key={platform}
                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              {/* 6 Capability Modules (Clean 2-Column Editorial List, No Mid-Sentence Truncation) */}
              <div className="grid grid-cols-2 gap-x-7 gap-y-3.5">
                {active.capabilities.map((cap) => (
                  <div key={cap.title} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isOrange ? 'text-[#e16922]' : 'text-[#0284c7]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-display font-bold text-slate-900 leading-snug">
                      {cap.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Integrated Action Footer */}
            <div className="px-6 xl:px-7 py-4 bg-[#f8fafc] border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={getDigitalSiteUrl(`/${active.slug}`)}
                className={`btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isOrange
                    ? 'bg-[#e16922] hover:bg-[#c95919] focus-visible:ring-[#e16922]'
                    : 'bg-[#0284c7] hover:bg-[#0369a1] focus-visible:ring-[#0284c7]'
                }`}
              >
                <span>Explore {active.shortTitle}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => openProposalModal(active.slug)}
                className="btn-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-display font-bold text-xs uppercase tracking-wider cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
              >
                <span>Request Scope</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< lg): Native Inline Expandable Hairline Accordion */}
        <div className="lg:hidden border-y border-slate-200 divide-y divide-slate-200">
          {DIGITAL_SERVICES.map((svc, idx) => {
            const expanded = idx === activeIdx;
            const svcOrange = svc.accent === '#e16922';

            return (
              <div key={svc.slug} className="bg-white">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`mobile-practice-${svc.slug}`}
                  onClick={() => setActiveIdx(idx)}
                  className="w-full py-5 flex items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-150 ${
                        expanded
                          ? svcOrange
                            ? 'bg-[#e16922] text-white'
                            : 'bg-[#0284c7] text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ServiceIcon name={svc.iconName} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-display font-black text-slate-950 leading-snug">
                        {svc.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {svc.platformsAndFormats.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-slate-900' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div
                    id={`mobile-practice-${svc.slug}`}
                    className="studio-panel-swap pb-6 space-y-5"
                  >
                    <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden bg-[#070B14]">
                      <Image
                        src={svc.studioImage}
                        alt={svc.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <p className="text-xs sm:text-sm font-medium text-white leading-snug">
                          {svc.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {svc.platformsAndFormats.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {svc.capabilities.map((cap) => (
                        <li key={cap.title} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              svcOrange ? 'text-[#e16922]' : 'text-[#0284c7]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{cap.title}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                      <Link
                        href={getDigitalSiteUrl(`/${svc.slug}`)}
                        className={`btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white font-display font-bold text-sm ${
                          svcOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                        }`}
                      >
                        <span>Explore {svc.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openProposalModal(svc.slug)}
                        className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-100 text-slate-900 font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
                      >
                        <span>Request Scope</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
