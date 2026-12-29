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
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const { openProposalModal } = useProposalModal();
  const active = DIGITAL_SERVICES[activeIdx];
  const activeCap = active.capabilities[activeCapIdx] ?? active.capabilities[0];
  const isOrange = active.accent === '#e16922';

  const selectService = (idx: number) => {
    setActiveIdx(idx);
    setActiveCapIdx(0);
  };

  return (
    <section id="services-breakdown" className="py-18 lg:py-24 bg-white scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-display font-black text-slate-950 tracking-[-0.03em] leading-[1.08]">
              Four Core Digital Practices
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Select a specialty or click any deliverable to preview details
            </p>
          </div>
          <OpenProposalButton label="Scope a Project" variant="dark" />
        </div>

        {/* DESKTOP: 5 / 7 Matched-Height Editorial Split Stage (0px Layout Shift) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-10 items-stretch">
          {/* Left 5 Cols: Full-Height Matched Directory Panel */}
          <div className="lg:col-span-5 flex">
            <div
              role="tablist"
              aria-label="Core Digital Practices"
              className="w-full h-full rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_24px_60px_-24px_rgba(7,11,20,0.08)] flex flex-col divide-y divide-slate-200/90"
            >
              {DIGITAL_SERVICES.map((svc, idx) => {
                const selected = idx === activeIdx;
                const svcOrange = svc.accent === '#e16922';

                return (
                  <div
                    key={svc.slug}
                    className={`flex-1 flex transition-colors duration-150 ${
                      selected ? 'bg-[#f8fafc]' : 'bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={`practice-tab-${svc.slug}`}
                      aria-selected={selected}
                      aria-controls={`practice-panel-${svc.slug}`}
                      onClick={() => selectService(idx)}
                      className="w-full h-full text-left px-6 py-5 flex items-center gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7]"
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          selected
                            ? svcOrange
                              ? 'bg-action-orange text-white shadow-sm'
                              : 'bg-action-cyan text-white shadow-sm'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ServiceIcon name={svc.iconName} className="w-5 h-5" />
                      </span>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3
                            className={`text-lg xl:text-xl font-display font-black tracking-tight leading-snug transition-colors duration-150 ${
                              selected ? 'text-slate-950' : 'text-slate-700'
                            }`}
                          >
                            {svc.shortTitle}
                          </h3>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              selected
                                ? svcOrange
                                  ? 'text-ink-orange translate-x-0.5'
                                  : 'text-ink-cyan translate-x-0.5'
                                : 'text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-500 leading-snug line-clamp-2">
                          {svc.tagline}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Fixed-Height Architectural Preview Stage */}
          <div
            id={`practice-panel-${active.slug}`}
            role="tabpanel"
            aria-labelledby={`practice-tab-${active.slug}`}
            className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_24px_60px_-24px_rgba(7,11,20,0.14)]"
          >
            {/* Full-Bleed Studio Photograph */}
            <div className="relative h-[225px] xl:h-[245px] w-full bg-[#070B14] overflow-hidden">
              <Image
                key={active.studioImage}
                src={active.studioImage}
                alt={active.title}
                fill
                sizes="58vw"
                preload={activeIdx === 0}
                className="object-cover swap-fade"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-6 xl:px-7">
                <h3 className="text-2xl xl:text-[28px] font-display font-black text-white tracking-tight leading-tight">
                  {active.title}
                </h3>
              </div>
            </div>

            {/* 6 Single-Line Selectable Deliverables + Fixed-Height Preview Strip */}
            <div className="p-6 xl:p-7 space-y-5">
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {active.capabilities.map((cap, capIdx) => {
                  const selected = capIdx === activeCapIdx;
                  return (
                    <button
                      key={cap.title}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveCapIdx(capIdx)}
                      className={`w-full px-3 py-2 rounded-xl border text-left flex items-center gap-2.5 min-w-0 cursor-pointer transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                        selected
                          ? isOrange
                            ? 'bg-[#fef4ee] border-[#e16922]/35 text-slate-950'
                            : 'bg-[#eefaff] border-[#0284c7]/35 text-slate-950'
                          : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-display font-bold whitespace-nowrap truncate">
                        {cap.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Fixed-Height Detail Preview Strip (Zero Vertical Shift) */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 h-[76px] flex flex-col justify-center overflow-hidden">
                <div key={`${active.slug}-${activeCap.title}`} className="swap-fade space-y-0.5">
                  <span
                    className={`text-[12px] font-display font-extrabold uppercase tracking-wider block ${
                      isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                    }`}
                  >
                    {activeCap.title}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {activeCap.summary}
                  </p>
                </div>
              </div>
            </div>

            {/* Integrated Action Footer */}
            <div className="px-6 xl:px-7 py-4 bg-[#f8fafc] border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={getDigitalSiteUrl(`/${active.slug}`)}
                className={`btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  isOrange
                    ? 'bg-action-orange hover:bg-action-orange-hover focus-visible:ring-[#e16922]'
                    : 'bg-action-cyan hover:bg-[#0369a1] focus-visible:ring-[#0284c7]'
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

        {/* MOBILE & TABLET (< lg): Zero-Shift Pill Selector + Single Preview Card */}
        <div className="lg:hidden space-y-5">
          <div
            role="tablist"
            aria-label="Core Digital Practices"
            className="grid grid-cols-2 gap-2"
          >
            {DIGITAL_SERVICES.map((svc, idx) => {
              const selected = idx === activeIdx;
              const svcOrange = svc.accent === '#e16922';
              return (
                <button
                  key={svc.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectService(idx)}
                  className={`btn-press px-3.5 py-3 rounded-xl border text-left flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                    selected
                      ? svcOrange
                        ? 'bg-action-orange border-[#e16922] text-white'
                        : 'bg-action-cyan border-[#0284c7] text-white'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  <ServiceIcon name={svc.iconName} className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-display font-bold leading-tight">
                    {svc.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
            <div className="relative h-48 sm:h-56 w-full bg-[#070B14]">
              <Image
                key={active.studioImage}
                src={active.studioImage}
                alt={active.title}
                fill
                sizes="100vw"
                className="object-cover swap-fade"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-xl font-display font-black text-white leading-tight">
                  {active.title}
                </h3>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {active.capabilities.map((cap, capIdx) => {
                  const selected = capIdx === activeCapIdx;
                  return (
                    <button
                      key={cap.title}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveCapIdx(capIdx)}
                      className={`w-full px-3 py-2 rounded-lg border text-left flex items-center gap-2 text-xs font-display font-bold cursor-pointer ${
                        selected
                          ? isOrange
                            ? 'bg-[#fef4ee] border-[#e16922]/35 text-slate-950'
                            : 'bg-[#eefaff] border-[#0284c7]/35 text-slate-950'
                          : 'bg-transparent border-transparent text-slate-800'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{cap.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-3 min-h-[82px] flex flex-col justify-center">
                <div key={`${active.slug}-m-${activeCap.title}`} className="swap-fade space-y-0.5">
                  <span
                    className={`text-[12px] font-display font-extrabold uppercase tracking-wider block ${
                      isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                    }`}
                  >
                    {activeCap.title}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeCap.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Link
                  href={getDigitalSiteUrl(`/${active.slug}`)}
                  className={`btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white font-display font-bold text-sm ${
                    isOrange ? 'bg-action-orange' : 'bg-action-cyan'
                  }`}
                >
                  <span>Explore {active.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openProposalModal(active.slug)}
                  className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-100 text-slate-900 font-display font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>Request Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
