'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import type {
  DigitalExpandablePoint,
  DigitalServiceCapability,
} from '@/data/digital-services';
import OpenProposalButton from './OpenProposalButton';

export function ExpandableOverviewAndProblems({
  overviewTitle,
  overviewShort,
  overviewParagraphs,
  painPointsSolved,
  accent,
}: {
  overviewTitle: string;
  overviewShort: string;
  overviewParagraphs: string[];
  painPointsSolved: DigitalExpandablePoint[];
  accent: '#e16922' | '#0284c7';
}) {
  const [overviewTab, setOverviewTab] = useState<'brief' | 'details'>('brief');
  const [activePainIdx, setActivePainIdx] = useState(0);
  const activePain = painPointsSolved[activePainIdx] ?? painPointsSolved[0];
  const isOrange = accent === '#e16922';

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-[-0.025em] leading-[1.1]">
            {overviewTitle}
          </h2>
        </div>

        {/* Fixed-Height Brief / Approach Switcher (Zero Vertical Shift) */}
        <div className="space-y-3">
          <div
            className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/80"
            role="tablist"
            aria-label="Overview depth"
          >
            <button
              type="button"
              role="tab"
              aria-selected={overviewTab === 'brief'}
              onClick={() => setOverviewTab('brief')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                overviewTab === 'brief'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quick Summary
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={overviewTab === 'details'}
              onClick={() => setOverviewTab('details')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                overviewTab === 'details'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Our Approach
            </button>
          </div>

          <div className="min-h-[108px]">
            <p
              key={overviewTab}
              className="swap-fade text-sm sm:text-base text-slate-600 leading-relaxed"
            >
              {overviewTab === 'brief' ? overviewShort : overviewParagraphs[0]}
            </p>
          </div>
        </div>
      </div>

      {/* Zero-Shift Problems Solved: 2x2 Crisp Chips + Fixed-Height Detail Strip */}
      <div className="pt-5 border-t border-slate-200/90 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-display font-extrabold uppercase tracking-wider text-ink-cyan">
            Problems Solved
          </h3>
          <span className="text-[12px] font-medium text-slate-500">
            Select to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {painPointsSolved.map((pain, idx) => {
            const selected = idx === activePainIdx;
            return (
              <button
                key={pain.title}
                type="button"
                aria-pressed={selected}
                onClick={() => setActivePainIdx(idx)}
                className={`px-3.5 py-3 rounded-xl border text-left flex items-center gap-2.5 cursor-pointer transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                  selected
                    ? isOrange
                      ? 'bg-[#fef4ee] border-[#e16922]/45 text-slate-950'
                      : 'bg-[#eefaff] border-[#0284c7]/45 text-slate-950'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 text-slate-800'
                }`}
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0"
                  style={{ color: accent }}
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-display font-bold leading-snug">
                  {pain.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fixed-Height Detail Box (Zero Shift) */}
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3.5 min-h-[104px] flex flex-col justify-center">
          <div key={activePain.title} className="swap-fade space-y-0.5">
            <span
              className={`text-[12px] font-display font-extrabold uppercase tracking-wider block ${
                isOrange ? 'text-ink-orange' : 'text-ink-cyan'
              }`}
            >
              {activePain.title}
            </span>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {activePain.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExpandableCapabilityCards({
  serviceSlug,
  shortTitle,
  capabilities,
}: {
  serviceSlug: string;
  shortTitle: string;
  capabilities: DigitalServiceCapability[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = capabilities[activeIdx] ?? capabilities[0];
  const accentColor = activeIdx % 2 === 0 ? 'var(--color-ink-orange)' : 'var(--color-ink-cyan)';

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-black text-slate-950 tracking-[-0.03em] leading-[1.08]">
            What We Deliver Under {shortTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Select any module on the left to inspect its full scope on the right
          </p>
        </div>

        <OpenProposalButton
          serviceSlug={serviceSlug}
          label={`Customize ${shortTitle}`}
          variant="dark"
        />
      </div>

      {/* Zero-Shift Master-Detail Split: 7 Cols Crisp 2x3 Selector + 5 Cols Fixed-Height Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          role="tablist"
          aria-label={`${shortTitle} capabilities`}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
        >
          {capabilities.map((cap, idx) => {
            const selected = idx === activeIdx;
            const itemAccent = idx % 2 === 0 ? '#e16922' : '#0284c7';

            return (
              <button
                key={cap.title}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={`p-5 rounded-2xl border text-left flex flex-col justify-between gap-2 cursor-pointer transition-[background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                  selected
                    ? 'bg-white border-slate-900 shadow-[0_14px_30px_-18px_rgba(15,23,42,0.22)]'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: itemAccent }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-base font-display font-black text-slate-950 leading-snug">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-snug">
                        {cap.hook}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-0.5 transition-[transform,color] duration-150 ${
                      selected
                        ? 'text-slate-950 translate-x-0.5'
                        : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 5 Cols: Fixed-Height Studio Inspector Card (0px Vertical Shift) */}
        <div
          role="tabpanel"
          className="lg:col-span-5 rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.16)] flex flex-col justify-between gap-6 min-h-[428px]"
        >
          <div key={active.title} className="swap-fade space-y-5">
            <div className="space-y-2">
              <span
                className="text-[12px] font-display font-extrabold uppercase tracking-wider block"
                style={{ color: accentColor }}
              >
                Module Details
              </span>
              <h3 className="text-2xl font-display font-black text-slate-950 leading-snug">
                {active.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {active.summary}
              </p>
            </div>

            <ul className="space-y-3 pt-4 border-t border-slate-100">
              {active.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: accentColor }}
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <OpenProposalButton
              serviceSlug={serviceSlug}
              label={`Scope ${active.title}`}
              variant={activeIdx % 2 === 0 ? 'orange' : 'cyan'}
              fullWidth
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExpandableProcessSteps({
  steps,
}: {
  steps: { step: string; title: string; detail: string }[];
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = steps[activeStepIdx] ?? steps[0];

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Execution milestones"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
      >
        {steps.map((st, idx) => {
          const selected = idx === activeStepIdx;
          const accent = idx % 2 === 0 ? '#ff8c42' : '#28c2ff';
          return (
            <button
              key={st.step}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveStepIdx(idx)}
              className={`px-4 py-3.5 rounded-2xl border text-left flex items-center gap-3 cursor-pointer transition-[background-color,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                selected
                  ? 'bg-white/[0.1] border-[#28c2ff]/60'
                  : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
              }`}
            >
              <span
                className="w-6 h-6 rounded-full border border-white/20 bg-[#0D1424] text-[12px] font-mono font-bold flex items-center justify-center shrink-0 tabular-nums"
                style={{ color: accent }}
              >
                {st.step}
              </span>
              <span className="text-sm font-display font-bold text-white leading-snug">
                {st.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Fixed-Height Step Detail Card (Zero Vertical Shift) */}
      <div className="rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4 min-h-[92px] flex flex-col justify-center">
        <div key={activeStep.step} className="swap-fade space-y-1">
          <span className="text-[12px] font-display font-extrabold uppercase tracking-wider text-[#28c2ff] block">
            Step {activeStep.step} &bull; {activeStep.title}
          </span>
          <p className="text-sm text-slate-200 leading-relaxed">
            {activeStep.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ExpandableDeliverablesCard({
  deliverables,
  accent,
  serviceSlug,
  shortTitle,
}: {
  deliverables: DigitalExpandablePoint[];
  accent: '#e16922' | '#0284c7';
  serviceSlug: string;
  shortTitle: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = deliverables[activeIdx] ?? deliverables[0];
  const isOrange = accent === '#e16922';

  return (
    <div className="rounded-3xl bg-white text-slate-950 p-7 sm:p-8 shadow-2xl space-y-5">
      <div className="space-y-1 pb-4 border-b border-slate-100">
        <h3 className="text-2xl font-display font-black text-slate-950">
          Deliverables Checklist
        </h3>
        <p className="text-xs text-slate-500">
          Select any item to view details below
        </p>
      </div>

      <ul className="space-y-1.5">
        {deliverables.map((item, idx) => {
          const selected = idx === activeIdx;
          return (
            <li key={item.title}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIdx(idx)}
                className={`w-full px-3 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                  selected
                    ? isOrange
                      ? 'bg-[#fef4ee] border-[#e16922]/35 text-slate-950'
                      : 'bg-[#eefaff] border-[#0284c7]/35 text-slate-950'
                    : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-800'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: accent }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-display font-bold">
                    {item.title}
                  </span>
                </span>
                <ArrowRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                    selected ? 'text-slate-900 translate-x-0.5' : 'text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </li>
          );
        })}
      </ul>

      {/* Fixed-Height Detail Strip (Zero Vertical Shift) */}
      <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 min-h-[96px] flex flex-col justify-center">
        <div key={active.title} className="swap-fade space-y-0.5">
          <span
            className={`text-[12px] font-display font-extrabold uppercase tracking-wider block ${
              isOrange ? 'text-ink-orange' : 'text-ink-cyan'
            }`}
          >
            {active.title}
          </span>
          <p className="text-xs text-slate-600 leading-relaxed">
            {active.detail}
          </p>
        </div>
      </div>

      <div className="pt-1 space-y-2.5">
        <OpenProposalButton
          serviceSlug={serviceSlug}
          label={`Request ${shortTitle} Proposal`}
          variant="orange"
          fullWidth
        />
        <p className="text-center text-xs text-slate-500">
          Response within 1 business day from our Ahmedabad team
        </p>
      </div>
    </div>
  );
}
