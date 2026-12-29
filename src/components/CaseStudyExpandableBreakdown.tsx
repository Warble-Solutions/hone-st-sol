'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { DigitalExpandablePoint } from '@/data/digital-services';

export function CaseStudyNarrativeCards({
  objectiveHeadline,
  objective,
  challengeHeadline,
  challenge,
  solutionHeadline,
  solutionSummary,
}: {
  objectiveHeadline: string;
  objective: string;
  challengeHeadline: string;
  challenge: string;
  solutionHeadline: string;
  solutionSummary: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  const items = [
    {
      label: 'Client Objective',
      color: 'var(--color-ink-orange)',
      headline: objectiveHeadline,
      detail: objective,
    },
    {
      label: 'Key Challenge',
      color: 'var(--color-ink-cyan)',
      headline: challengeHeadline,
      detail: challenge,
    },
    {
      label: 'Our Execution',
      color: '#047857',
      headline: solutionHeadline,
      detail: solutionSummary,
    },
  ];

  const active = items[activeIdx] ?? items[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-display font-black text-slate-950">
          Engagement Summary
        </h2>
        <span className="text-xs font-medium text-slate-500">
          Select a stage to read details
        </span>
      </div>

      {/* 3 Equal-Height Selector Tabs */}
      <div
        role="tablist"
        aria-label="Engagement summary stages"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {items.map((item, idx) => {
          const selected = idx === activeIdx;
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIdx(idx)}
              className={`p-5 sm:p-6 rounded-2xl border text-left flex items-start justify-between gap-3 cursor-pointer transition-[background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                selected
                  ? 'bg-white border-slate-900 shadow-[0_14px_30px_-18px_rgba(15,23,42,0.2)]'
                  : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
              }`}
            >
              <div className="space-y-1.5 min-w-0">
                <span
                  className="text-[12px] font-display font-extrabold uppercase tracking-wider block"
                  style={{ color: item.color }}
                >
                  {item.label}
                </span>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-950 leading-snug">
                  {item.headline}
                </h3>
              </div>
              <ArrowRight
                className={`w-4 h-4 shrink-0 mt-1 transition-[transform,color] duration-150 ${
                  selected ? 'text-slate-950 translate-x-0.5' : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Fixed-Height Reader Panel (Zero Vertical Shift) */}
      <div
        role="tabpanel"
        className="rounded-2xl bg-slate-50 border border-slate-200/90 px-6 py-5 min-h-[144px] flex flex-col justify-center"
      >
        <div key={active.label} className="swap-fade space-y-1.5">
          <span
            className="text-[12px] font-display font-extrabold uppercase tracking-wider block"
            style={{ color: active.color }}
          >
            {active.label} &bull; {active.headline}
          </span>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-[78ch]">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyDeliverablesAndOutcomes({
  deliverables,
  outcomes,
  relatedServiceHref,
  relatedServiceTitle,
}: {
  deliverables: DigitalExpandablePoint[];
  outcomes: DigitalExpandablePoint[];
  relatedServiceHref?: string;
  relatedServiceTitle?: string;
}) {
  const [activeDeliverableIdx, setActiveDeliverableIdx] = useState(0);
  const [activeOutcomeIdx, setActiveOutcomeIdx] = useState(0);

  const activeDeliverable = deliverables[activeDeliverableIdx] ?? deliverables[0];
  const activeOutcome = outcomes[activeOutcomeIdx] ?? outcomes[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {/* Left White Card: Deliverables (Fixed Height, Zero Shift) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between gap-5 shadow-xs">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-display font-black text-slate-950">
              What We Delivered
            </h2>
            <span className="text-[12px] font-medium text-slate-500">
              Select to inspect
            </span>
          </div>

          <ul className="space-y-1.5">
            {deliverables.map((d, idx) => {
              const selected = idx === activeDeliverableIdx;
              return (
                <li key={d.title}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveDeliverableIdx(idx)}
                    className={`w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                      selected
                        ? 'bg-[#eefaff] border-[#0284c7]/35 text-slate-950'
                        : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-ink-cyan shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-display font-bold truncate">
                        {d.title}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                        selected ? 'text-ink-cyan translate-x-0.5' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Fixed-Height Detail Box (Zero Shift) */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3.5 min-h-[82px] flex flex-col justify-center">
          <div key={activeDeliverable.title} className="swap-fade space-y-0.5">
            <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-ink-cyan block">
              {activeDeliverable.title}
            </span>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeDeliverable.detail}
            </p>
          </div>
        </div>
      </div>

      {/* Right Dark Card: Key Outcomes (Fixed Height, Zero Shift) */}
      <div className="studio-panel text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-display font-black text-white">
              Key Outcomes
            </h2>
            <span className="text-[12px] font-medium text-slate-500">
              Select to inspect
            </span>
          </div>

          <ul className="space-y-1.5">
            {outcomes.map((o, idx) => {
              const selected = idx === activeOutcomeIdx;
              return (
                <li key={o.title}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveOutcomeIdx(idx)}
                    className={`w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                      selected
                        ? 'bg-white/[0.1] border-[#28c2ff]/50 text-white'
                        : 'bg-transparent border-transparent hover:bg-white/[0.04] text-slate-200'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-[#28c2ff] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-display font-bold truncate">
                        {o.title}
                      </span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                        selected ? 'text-[#28c2ff] translate-x-0.5' : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4">
          {/* Fixed-Height Dark Detail Box (Zero Shift) */}
          <div className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3.5 min-h-[82px] flex flex-col justify-center">
            <div key={activeOutcome.title} className="swap-fade space-y-0.5">
              <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[#28c2ff] block">
                {activeOutcome.title}
              </span>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeOutcome.detail}
              </p>
            </div>
          </div>

          {relatedServiceHref && relatedServiceTitle && (
            <div className="pt-3 border-t border-white/10">
              <Link
                href={relatedServiceHref}
                className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#28c2ff] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] rounded"
              >
                <span>Explore {relatedServiceTitle}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
