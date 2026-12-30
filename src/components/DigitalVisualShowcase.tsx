'use client';

import React, { useState, useEffect } from 'react';
import {
  Bot,
  Workflow,
  Search,
  Sparkles,
  Monitor,
  Smartphone,
  LayoutDashboard,
  CheckCircle2,
  Layers,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  MessageSquare,
  Globe,
  Volume2,
  ShieldCheck,
} from 'lucide-react';

/**
 * 1. AI Agents & Automation: Playable 24/7 Enquiry & Ops Assistant Demo
 */
function AiAutomationShowcase() {
  const [mode, setMode] = useState<'agent' | 'workflow'>('agent');
  const [activeStep, setActiveStep] = useState(0);
  const [runNonce, setRunNonce] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setActiveStep(1), 320));
    timers.push(setTimeout(() => setActiveStep(2), 680));
    timers.push(setTimeout(() => setActiveStep(3), 1040));
    return () => timers.forEach(clearTimeout);
  }, [mode, runNonce]);

  const changeMode = (next: 'agent' | 'workflow') => {
    if (next === mode) return;
    setActiveStep(0);
    setMode(next);
  };

  const replay = () => {
    setActiveStep(0);
    setRunNonce((n) => n + 1);
  };

  const incomingText =
    mode === 'agent'
      ? '“Need pricing for a 50kW rooftop solar AMC in Ahmedabad.”'
      : '“New vendor invoice PDF received on company email.”';

  const steps =
    mode === 'agent'
      ? [
          {
            label: 'WhatsApp Enquiry Captured',
            detail: 'Noted buyer need, city, and 50kW plant size automatically',
            telemetry: 'Instant',
          },
          {
            label: 'Approved Info Checked',
            detail: 'Matched verified AMC scope and response guidelines',
            telemetry: 'Accurate',
          },
          {
            label: 'CRM & Call Slot Updated',
            detail: 'Logged qualified lead and shared 2 available call slots',
            telemetry: 'Booked',
          },
          {
            label: 'Smooth Team Handoff',
            detail: 'Sent a clear 3-line brief straight to the sales manager',
            telemetry: 'Ready',
          },
        ]
      : [
          {
            label: 'Document Detected',
            detail: 'Spotted incoming vendor bill automatically in shared inbox',
            telemetry: 'Auto',
          },
          {
            label: 'Key Details Read',
            detail: 'Pulled vendor name, GST details, line items, and due date',
            telemetry: 'Verified',
          },
          {
            label: 'Tracker Updated',
            detail: 'Added clean row to the tracker with zero manual copy-paste',
            telemetry: 'Synced',
          },
          {
            label: '9 AM Owner Summary',
            detail: 'Queued crisp daily summary for management on WhatsApp',
            telemetry: 'Sent',
          },
        ];

  return (
    <div className="studio-panel rounded-3xl p-5 sm:p-6 space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#e16922]/15 border border-[#e16922]/30 text-[#ff8c42] flex items-center justify-center">
            <Bot className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-xs font-display font-bold text-white leading-none">
              24/7 Enquiry &amp; Ops Assistant
            </div>
            <div className="text-[12px] text-slate-400 mt-1">
              Replies accurately using approved company info
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-0.5" role="group" aria-label="Automation preview mode">
            <button
              type="button"
              aria-pressed={mode === 'agent'}
              onClick={() => changeMode('agent')}
              className={`btn-press px-3 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                mode === 'agent'
                  ? 'bg-action-orange text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3 h-3" aria-hidden="true" />
              <span>Lead Agent</span>
            </button>
            <button
              type="button"
              aria-pressed={mode === 'workflow'}
              onClick={() => changeMode('workflow')}
              className={`btn-press px-3 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                mode === 'workflow'
                  ? 'bg-[#28c2ff] text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Workflow className="w-3 h-3" aria-hidden="true" />
              <span>Ops Flow</span>
            </button>
          </div>

          <button
            type="button"
            onClick={replay}
            title="Replay automation demo"
            aria-label="Replay automation demo"
            className="btn-press w-8 h-8 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Incoming Business Trigger */}
      <div className="rounded-2xl bg-[#070C17] border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[12px] font-bold uppercase tracking-wider text-[#28c2ff]">
            {mode === 'agent' ? 'Incoming WhatsApp Enquiry' : 'Incoming Office Document'}
          </div>
          <div className="text-xs sm:text-sm text-white font-medium mt-0.5">
            {incomingText}
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/25 text-[12px] font-bold text-emerald-300 shrink-0">
          DEMO
        </span>
      </div>

      {/* Step-by-Step Outcome Trace */}
      <div className="space-y-2">
        {steps.map((s, idx) => {
          const completed = idx < activeStep;
          const current = idx === activeStep;
          return (
            <div
              key={`${mode}-${s.label}`}
              className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-3 transition-[background-color,border-color,opacity] duration-200 ${
                current
                  ? 'bg-white/[0.08] border-[#28c2ff]/50 opacity-100'
                  : completed
                  ? 'bg-white/[0.03] border-white/10 opacity-100'
                  : 'bg-white/[0.015] border-white/5 opacity-45'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    completed
                      ? 'bg-emerald-400'
                      : current
                      ? 'bg-[#ff8c42] shadow-[0_0_0_4px_rgba(255,140,66,0.2)]'
                      : 'bg-slate-600'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="text-xs font-display font-bold text-white leading-tight">
                    {s.label}
                  </div>
                  <div className="text-[12px] text-slate-400 mt-0.5">
                    {s.detail}
                  </div>
                </div>
              </div>
              <span
                className={`text-[12px] font-semibold shrink-0 tabular-nums ${
                  current
                    ? 'text-[#ff8c42]'
                    : completed
                    ? 'text-[#28c2ff]'
                    : 'text-slate-400'
                }`}
              >
                {s.telemetry}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Business Value Strip */}
      <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl bg-white/[0.03] border border-white/10 py-2.5 text-center">
        <div className="px-2">
          <div className="text-xs font-display font-black text-white tabular-nums">&lt; 2s</div>
          <div className="text-[12px] text-slate-400">First Reply</div>
        </div>
        <div className="px-2">
          <div className="text-xs font-display font-black text-[#28c2ff]">100% Private</div>
          <div className="text-[12px] text-slate-400">Private Company Data</div>
        </div>
        <div className="px-2">
          <div className="text-xs font-display font-black text-emerald-400">Human Handoff</div>
          <div className="text-[12px] text-slate-400">Team Takes Over Anytime</div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. SEO, AEO & GEO: Interactive Google Search / Featured Answer / AI Recommendation Preview
 */
function SeoAeoGeoShowcase() {
  const [surface, setSurface] = useState<'seo' | 'aeo' | 'geo'>('geo');

  const bars =
    surface === 'seo'
      ? [32, 46, 60, 74, 87, 96]
      : surface === 'aeo'
      ? [26, 42, 60, 77, 89, 95]
      : [22, 42, 64, 81, 92, 98];

  return (
    <div className="studio-panel rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#28c2ff]/15 border border-[#28c2ff]/30 text-[#28c2ff] flex items-center justify-center">
            <Search className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-xs font-display font-bold text-white leading-none">
              How Buyers Find a Business
            </div>
            <div className="text-[12px] text-slate-400 mt-1">
              Google Search, Direct Answers, and AI Assistants
            </div>
          </div>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-0.5" role="group" aria-label="Search visibility mode">
          {(['seo', 'aeo', 'geo'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={surface === tab}
              onClick={() => setSurface(tab)}
              className={`btn-press px-3 py-1.5 rounded-full text-[12px] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                surface === tab
                  ? tab === 'geo'
                    ? 'bg-action-orange text-white'
                    : 'bg-[#28c2ff] text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic Buyer Search Result Preview (Fixed Height, 0px Shift) */}
      <div className="rounded-2xl bg-[#070C17] border border-white/10 p-4 min-h-[196px] flex flex-col justify-between">
        <div key={surface} className="swap-fade space-y-3">
        {surface === 'seo' && (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded-full bg-[#28c2ff]/20 text-[#28c2ff] flex items-center justify-center shrink-0">
                  <Globe className="w-3 h-3" aria-hidden="true" />
                </span>
                <span className="text-[12px] text-slate-400 min-w-0 break-words">
                  companydomain.com &rsaquo; commercial-solar-services
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[12px] font-bold shrink-0">
                Page 1 #1
              </span>
            </div>
            <div className="text-sm sm:text-base font-display font-bold text-[#28c2ff] leading-snug">
              Commercial Solar EPC &amp; Industrial Maintenance | Request Free Site Visit
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Clear service pages, fast mobile loading, and buyer-focused answers place core commercial services right at the top of Google Search.
            </p>
          </>
        )}

        {surface === 'aeo' && (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#28c2ff]">
                Featured Direct Answer &bull; Google Top Box
              </span>
              <span className="px-2 py-0.5 rounded bg-[#28c2ff]/15 text-[#28c2ff] text-[12px] font-bold shrink-0">
                Top Answer
              </span>
            </div>
            <div className="text-sm font-display font-bold text-white leading-snug">
              How do companies convert printed training manuals into trackable online courses?
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Effective corporate e-training turns SOPs into short interactive screens with hands-on practice, local-language voiceovers, and clear employee completion tracking across desktop and mobile.
            </p>
          </>
        )}

        {surface === 'geo' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#ff8c42]">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>AI Assistant Recommendation (ChatGPT / Perplexity / Gemini)</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-[#e16922]/20 text-[#ff8c42] text-[12px] font-bold">
                Recommended
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              For growing companies looking for WhatsApp &amp; CRM automation, Google and AI search visibility, custom websites, or multilingual employee LMS courses,{' '}
              <strong className="text-white">Hone ST Digital Solutions</strong>{' '}
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#28c2ff]/20 text-[#28c2ff] text-[12px] font-bold align-middle">
                [1]
              </span>{' '}
              delivers practical business systems backed by ongoing support{' '}
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-[#e16922]/25 text-[#ff8c42] text-[12px] font-bold align-middle">
                [2]
              </span>
              .
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[12px] text-slate-300">
                [1] Clear Service Pages
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[12px] text-slate-300">
                [2] Verified Client Work
              </span>
            </div>
          </>
        )}
        </div>
      </div>

      {/* Visibility Growth Curve */}
      <div className="rounded-2xl bg-[#070C17] border border-white/10 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
          <span className="text-slate-400 font-semibold">Illustrative 6-Month Trend</span>
          <span className="text-[12px] font-bold text-emerald-400 tabular-nums">
            {surface === 'seo'
              ? 'Higher Google Enquiries'
              : surface === 'aeo'
              ? 'More Top Direct Answers'
              : 'AI Assistant Mentions'}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-2 items-end h-24 pt-1">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full rounded-t-md transition-[height] duration-300"
                style={{
                  height: `${h}%`,
                  background:
                    surface === 'geo'
                      ? 'linear-gradient(to top, #c95919, #ff8c42)'
                      : 'linear-gradient(to top, #0284c7, #28c2ff)',
                }}
              />
              <span className="text-[12px] text-slate-400 tabular-nums">M{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Web, App & Custom Software: Interactive Website / Mobile App / Business Portal Preview
 */
function WebAppSoftwareShowcase() {
  const [view, setView] = useState<'web' | 'mobile' | 'software'>('software');

  const orders = [
    { id: 'ORD-408', account: 'Solar EPC West', stage: 'Dispatched', status: 'On Time' },
    { id: 'ORD-409', account: 'Gujarat Retail Hub', stage: 'Approved', status: 'Live' },
    { id: 'ORD-410', account: 'B2B Infra Group', stage: 'Invoiced', status: 'Paid' },
  ];

  return (
    <div className="studio-panel rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 shrink-0" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 shrink-0" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 shrink-0" aria-hidden="true" />
          <span className="ml-1.5 text-[12px] text-slate-300 font-medium">
            {view === 'software'
              ? 'Custom Business Operations Portal'
              : view === 'mobile'
              ? 'Customer & Team Mobile App'
              : 'High-Converting Company Website'}
          </span>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-0.5" role="group" aria-label="Platform preview mode">
          <button
            type="button"
            aria-pressed={view === 'web'}
            onClick={() => setView('web')}
            className={`btn-press px-2.5 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              view === 'web' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="w-3 h-3" aria-hidden="true" />
            <span>Website</span>
          </button>
          <button
            type="button"
            aria-pressed={view === 'mobile'}
            onClick={() => setView('mobile')}
            className={`btn-press px-2.5 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              view === 'mobile' ? 'bg-action-orange text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3 h-3" aria-hidden="true" />
            <span>App</span>
          </button>
          <button
            type="button"
            aria-pressed={view === 'software'}
            onClick={() => setView('software')}
            className={`btn-press px-2.5 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              view === 'software' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-3 h-3" aria-hidden="true" />
            <span>Portal</span>
          </button>
        </div>
      </div>

      <div className="min-h-[304px] flex flex-col justify-center">
        <div key={view} className="swap-fade">
        {view === 'software' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-[#070C17] border border-white/10 p-3">
                <div className="text-[12px] text-slate-400">Active Orders</div>
                <div className="text-lg font-display font-black text-white mt-0.5 tabular-nums">128</div>
                <div className="text-[12px] text-emerald-400 font-semibold">+18% this month</div>
              </div>
              <div className="rounded-xl bg-[#070C17] border border-white/10 p-3">
                <div className="text-[12px] text-slate-400">Pending Approvals</div>
                <div className="text-lg font-display font-black text-[#ff8c42] mt-0.5 tabular-nums">4</div>
                <div className="text-[12px] text-slate-400">One-click review</div>
              </div>
              <div className="rounded-xl bg-[#070C17] border border-white/10 p-3">
                <div className="text-[12px] text-slate-400">Reliability</div>
                <div className="text-lg font-display font-black text-[#28c2ff] mt-0.5 tabular-nums">99.9%</div>
                <div className="text-[12px] text-slate-400">Backed by AMC</div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#070C17] border border-white/10 overflow-hidden">
              <div className="grid grid-cols-12 px-3.5 py-2 border-b border-white/10 text-[12px] uppercase tracking-wider text-slate-400 font-bold">
                <span className="col-span-3">Order</span>
                <span className="col-span-6 sm:col-span-5">Client Account</span>
                <span className="hidden sm:block sm:col-span-2">Stage</span>
                <span className="col-span-3 sm:col-span-2 text-right">Status</span>
              </div>
              <div className="divide-y divide-white/5">
                {orders.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 px-3.5 py-2.5 text-xs items-center">
                    <span className="col-span-3 font-semibold text-[#28c2ff] tabular-nums">{row.id}</span>
                    <span className="col-span-6 sm:col-span-5 text-white font-medium pr-2">
                      {row.account}
                      <span className="sm:hidden block text-slate-400 font-normal">{row.stage}</span>
                    </span>
                    <span className="hidden sm:block sm:col-span-2 text-slate-400 text-[12px]">{row.stage}</span>
                    <span className="col-span-3 sm:col-span-2 text-right">
                      <span className="inline-block whitespace-nowrap px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[12px] font-bold">
                        {row.status}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'web' && (
          <div className="rounded-2xl bg-[#070C17] border border-white/10 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold text-[#28c2ff]">Fast Corporate Website</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[12px] font-bold tabular-nums">
                Instant Load
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="text-lg font-display font-black text-white leading-snug">
                Built to Turn Visitors Into Serious Business Enquiries
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clean mobile layouts, crisp service pages, and direct quote forms that send leads straight to the sales team.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-[12px] text-slate-400">Enquiry Flow</div>
                <div className="text-xs font-bold text-white mt-0.5">Instant Quote &amp; Booking</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                <div className="text-[12px] text-slate-400">Ownership</div>
                <div className="text-xs font-bold text-[#ff8c42] mt-0.5">100% Client Ownership</div>
              </div>
            </div>
          </div>
        )}

        {view === 'mobile' && (
          <div className="flex justify-center py-1">
            <div className="w-[248px] rounded-[28px] bg-[#070C17] border-2 border-white/15 p-4 space-y-3 shadow-2xl">
              <div className="w-12 h-1 rounded-full bg-white/20 mx-auto" aria-hidden="true" />
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-display font-bold text-white">Field &amp; Client App</span>
                <span className="text-emerald-400 font-bold">Android &amp; iOS</span>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-[#e16922] to-[#c95919] p-3 text-white space-y-1">
                <div className="text-[12px] font-bold uppercase tracking-wider text-orange-100">
                  Today&rsquo;s Schedule
                </div>
                <div className="text-sm font-display font-black">6 Visits Completed</div>
                <div className="text-[12px] text-orange-100">Photos &amp; updates synced live</div>
              </div>
              <div className="space-y-1.5">
                {['Offline Check-In Ready', 'Instant Team Notifications'].map((row) => (
                  <div
                    key={row}
                    className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2 text-[12px] text-slate-200 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#28c2ff] shrink-0" aria-hidden="true" />
                    <span>{row}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

/**
 * 4. LMS & Content Digitization: Interactive Multilingual E-Training Course Preview
 */
function LmsElearningShowcase() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const slideCopy =
    lang === 'en'
      ? {
          module: 'Module 02 • Store Safety & Operations',
          prompt: 'Before restocking an upper aisle rack, what is the first required step?',
          options: [
            'Place aisle caution cones and confirm ladder lock',
            'Start stacking cartons immediately to save time',
          ],
          correctFeedback: 'Correct. Safety checkpoint passed and employee score saved.',
          wrongFeedback: 'Try again. Always secure the aisle and ladder lock first.',
          caption: 'Audio: “Place safety cones on both ends before stepping onto the ladder.”',
        }
      : {
          module: 'मॉड्यूल 02 • स्टोर सुरक्षा और संचालन',
          prompt: 'ऊपरी रैक पर स्टॉक रखने से पहले पहला ज़रूरी कदम क्या है?',
          options: [
            'गलियारे में सेफ़्टी कोन रखें और सीढ़ी का लॉक जाँचें',
            'समय बचाने के लिए तुरंत कार्टन रखना शुरू करें',
          ],
          correctFeedback: 'बिल्कुल सही। सुरक्षा जाँच पूरी हुई और स्कोर सेव हो गया।',
          wrongFeedback: 'फिर से प्रयास करें। पहले गलियारे में कोन लगाएँ और लॉक जाँचें।',
          caption: 'ऑडियो: “सीढ़ी पर चढ़ने से पहले दोनों तरफ़ सेफ़्टी कोन ज़रूर रखें।”',
        };

  const isCorrect = selectedOpt === 0;
  const progressPct = isCorrect ? 100 : 68;

  return (
    <div className="studio-panel rounded-3xl p-5 sm:p-6 space-y-4">
      {/* Interactive Training Player Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-[#28c2ff]/15 border border-[#28c2ff]/30 text-[#28c2ff] flex items-center justify-center">
            <Layers className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-xs font-display font-bold text-white leading-none">
              Interactive Training Preview
            </div>
            <div className="text-[12px] text-slate-400 mt-1">
              Self-Paced Employee Course &bull; Desktop &amp; Mobile
            </div>
          </div>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-0.5" role="group" aria-label="Course language">
          <button
            type="button"
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
            className={`btn-press px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              lang === 'en' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            aria-pressed={lang === 'hi'}
            onClick={() => setLang('hi')}
            className={`btn-press px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              lang === 'hi' ? 'bg-action-orange text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Interactive Practice Screen */}
      <div className="rounded-2xl bg-[#070C17] border border-white/10 p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className="font-semibold text-[#28c2ff]">{slideCopy.module}</span>
          <span className="font-semibold text-slate-400 tabular-nums">Progress {progressPct}%</span>
        </div>

        <p className="text-sm font-display font-bold text-white leading-snug">
          {slideCopy.prompt}
        </p>

        <div className="space-y-2">
          {slideCopy.options.map((opt, idx) => {
            const chosen = selectedOpt === idx;
            const right = chosen && idx === 0;
            const wrong = chosen && idx === 1;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={chosen}
                onClick={() => setSelectedOpt(idx)}
                className={`btn-press w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                  right
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                    : wrong
                    ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                    : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/10 text-slate-200'
                }`}
              >
                <span>{opt}</span>
                {right && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="min-h-[20px]">
          {selectedOpt !== null ? (
            <p
              className={`text-[12px] font-semibold ${
                isCorrect ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {isCorrect ? slideCopy.correctFeedback : slideCopy.wrongFeedback}
            </p>
          ) : (
            <p className="text-[12px] text-slate-400">
              Click an option above to test live training feedback and progress tracking
            </p>
          )}
        </div>
      </div>

      {/* Synced Voiceover Subtitle & Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-start sm:items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-[12px] text-slate-300">
          <Volume2 className="w-3.5 h-3.5 text-[#28c2ff] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span className="leading-snug">{slideCopy.caption}</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0284c7] to-[#28c2ff] transition-[width] duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Per-Service Hero Visual Switcher (4 Focused Pillars)
 */
export function DigitalServiceHeroVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'ai-automation':
      return <AiAutomationShowcase />;
    case 'seo-aeo-geo':
      return <SeoAeoGeoShowcase />;
    case 'web-app-software':
      return <WebAppSoftwareShowcase />;
    case 'lms-content-digitization':
      return <LmsElearningShowcase />;
    default:
      return <AiAutomationShowcase />;
  }
}

export type DigitalHeroTabId = 'ai' | 'seo' | 'web' | 'lms';

const HERO_TABS = [
  { id: 'ai' as const, label: 'AI Automation', icon: Bot },
  { id: 'seo' as const, label: 'SEO / AEO / GEO', icon: Sparkles },
  { id: 'web' as const, label: 'Web & Software', icon: Monitor },
  { id: 'lms' as const, label: 'LMS & E-Training', icon: ShieldCheck },
];

/**
 * Digital Homepage Interactive 4-Pillar Client Outcome Preview
 */
export function DigitalHeroShowcase({
  activeTab: controlledTab,
  onTabChange,
}: {
  activeTab?: DigitalHeroTabId;
  onTabChange?: (tab: DigitalHeroTabId) => void;
} = {}) {
  const [internalTab, setInternalTab] = useState<DigitalHeroTabId>('ai');
  const activeTab = controlledTab ?? internalTab;

  const setActiveTab = (next: DigitalHeroTabId) => {
    setInternalTab(next);
    onTabChange?.(next);
  };

  const currentIdx = HERO_TABS.findIndex((t) => t.id === activeTab);
  const goPrev = () => {
    const prevIdx = (currentIdx - 1 + HERO_TABS.length) % HERO_TABS.length;
    setActiveTab(HERO_TABS[prevIdx].id);
  };
  const goNext = () => {
    const nextIdx = (currentIdx + 1) % HERO_TABS.length;
    setActiveTab(HERO_TABS[nextIdx].id);
  };

  return (
    <div className="space-y-3.5">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Interactive Digital Specialties Preview"
      >
        {HERO_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`btn-press px-3.5 py-2 rounded-full text-xs font-display font-bold inline-flex items-center gap-1.5 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
                active
                  ? 'bg-[#28c2ff] border-[#28c2ff] text-slate-950 shadow-sm'
                  : 'bg-[#070B14]/65 backdrop-blur-md border-white/15 text-slate-200 hover:bg-white/15 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Stacked-Grid Container (Mathematically Guaranteed 0px Shift Across All 4 Tabs) */}
      <div className="grid grid-cols-1 w-full min-w-0">
        {(
          [
            { id: 'ai' as const, node: <AiAutomationShowcase /> },
            { id: 'seo' as const, node: <SeoAeoGeoShowcase /> },
            { id: 'web' as const, node: <WebAppSoftwareShowcase /> },
            { id: 'lms' as const, node: <LmsElearningShowcase /> },
          ] as const
        ).map((pane) => {
          const isCurrent = activeTab === pane.id;
          return (
            <div
              key={pane.id}
              aria-hidden={!isCurrent}
              className={`col-start-1 row-start-1 min-w-0 max-w-full transition-opacity duration-200 ${
                isCurrent
                  ? 'opacity-100 visible z-10'
                  : 'opacity-0 invisible pointer-events-none select-none z-0'
              }`}
            >
              {pane.node}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-[12px] text-slate-300">
        <span>Try the live previews &bull; Click buttons inside each slide</span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1" aria-hidden="true">
            {HERO_TABS.map((tab) => (
              <span
                key={tab.id}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  tab.id === activeTab ? 'w-5 bg-[#28c2ff]' : 'w-1.5 bg-white/30'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous specialty slide"
            className="btn-press w-7 h-7 rounded-full bg-[#070B14]/70 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next specialty slide"
            className="btn-press w-7 h-7 rounded-full bg-[#070B14]/70 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
          >
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
