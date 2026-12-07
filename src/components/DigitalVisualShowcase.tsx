'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Monitor,
  Smartphone,
  Search,
  TrendingUp,
  Mail,
  CheckCircle2,
  FileText,
  ScanLine,
  GraduationCap,
  MousePointerClick,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

/**
 * 1. Website & App Development: Interactive Desktop / Mobile Preview
 */
function WebsiteAppShowcase() {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-3xl bg-[#0D1424] border border-white/15 p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[11px] font-mono text-slate-400">
            yourcompany.com
          </span>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-1">
          <button
            type="button"
            onClick={() => setView('desktop')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              view === 'desktop' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setView('mobile')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              view === 'mobile' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="flex justify-center">
        <div
          className={`transition-all duration-300 rounded-2xl bg-gradient-to-br from-[#121D34] to-[#0B1222] border border-white/10 p-5 space-y-4 ${
            view === 'mobile' ? 'w-[260px]' : 'w-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="h-3 w-20 rounded bg-white/20" />
            <div className="px-3 py-1 rounded-full bg-[#e16922] text-[10px] font-bold text-white">
              Get Quote
            </div>
          </div>

          <div className={`grid gap-4 items-center ${view === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'}`}>
            <div className={`${view === 'desktop' ? 'col-span-7' : ''} space-y-2.5`}>
              <span className="inline-block px-2 py-0.5 rounded bg-[#28c2ff]/15 text-[#28c2ff] text-[10px] font-bold uppercase tracking-wider">
                Responsive Layout
              </span>
              <div className="text-base sm:text-lg font-display font-black text-white leading-tight">
                Fast, Clear Websites Built for Real Buyers
              </div>
              <div className="flex gap-2 pt-1">
                <span className="px-3 py-1.5 rounded-lg bg-[#e16922] text-[10px] font-bold text-white">
                  Request Callback
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/10 text-[10px] font-semibold text-slate-200">
                  Our Work
                </span>
              </div>
            </div>

            <div className={`${view === 'desktop' ? 'col-span-5' : ''} rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-2.5`}>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Load Speed</span>
                <strong className="text-emerald-400">0.8s</strong>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[96%] rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-slate-400">Mobile Check</span>
                <strong className="text-[#28c2ff]">99 / 100</strong>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[99%] rounded-full bg-[#28c2ff]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Summary Row */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-white">99.9%</div>
          <div className="text-[10px] font-semibold text-slate-400 mt-0.5">Uptime &amp; AMC</div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-[#28c2ff]">Mobile First</div>
          <div className="text-[10px] font-semibold text-slate-400 mt-0.5">Phones &amp; Laptops</div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-[#ff8c42]">Direct Forms</div>
          <div className="text-[10px] font-semibold text-slate-400 mt-0.5">Easy Enquiries</div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. SEO & Google Ads: Search Visibility & Clicks View
 */
function SeoAdsShowcase() {
  const [channel, setChannel] = useState<'seo' | 'ads'>('seo');

  const bars =
    channel === 'seo'
      ? [28, 36, 48, 62, 74, 88, 96]
      : [42, 55, 68, 72, 84, 91, 95];

  return (
    <div className="rounded-3xl bg-[#0D1424] border border-white/15 p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-white">
          <Search className="w-4 h-4 text-[#28c2ff]" />
          <span>Google Search &amp; Lead Growth</span>
        </div>

        <div className="inline-flex rounded-full bg-white/5 border border-white/10 p-1">
          <button
            type="button"
            onClick={() => setChannel('seo')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
              channel === 'seo' ? 'bg-[#28c2ff] text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Organic SEO
          </button>
          <button
            type="button"
            onClick={() => setChannel('ads')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
              channel === 'ads' ? 'bg-[#e16922] text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Google Ads
          </button>
        </div>
      </div>

      {/* Sample Search Result Card */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono text-slate-400">https://yourbusiness.com &rsaquo; services</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
            {channel === 'seo' ? 'Page 1 Organic' : 'Targeted Search Ad'}
          </span>
        </div>
        <div className="text-sm sm:text-base font-display font-bold text-[#28c2ff]">
          Industrial &amp; B2B Solutions Partner | Request a Quote
        </div>
        <p className="text-[11px] text-slate-300 leading-relaxed">
          Buyers searching for your exact product or service land directly on a dedicated service page with clear contact options.
        </p>
      </div>

      {/* Growth Bars */}
      <div className="p-4 rounded-2xl bg-[#080E1B] border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-semibold">Monthly Search Visits</span>
          <span className="text-emerald-400 font-display font-black inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            {channel === 'seo' ? 'Steady Organic Growth' : 'Filtered Buyer Clicks'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                className="w-full rounded-t-lg transition-all duration-500"
                style={{
                  height: `${h}%`,
                  background:
                    channel === 'seo'
                      ? 'linear-gradient(to top, #0284c7, #28c2ff)'
                      : 'linear-gradient(to top, #c95919, #ff8c42)',
                }}
              />
              <span className="text-[10px] font-mono text-slate-500">M{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Email Marketing: Segmented Follow-Up Sequence View
 */
function EmailMarketingShowcase() {
  const steps = [
    { day: 'Day 1', label: 'Intro & Capability Note', stat: '48% Opened' },
    { day: 'Day 4', label: 'Relevant Project Case Study', stat: '14% Clicked' },
    { day: 'Day 9', label: 'Direct Call / Quote Check-In', stat: 'Warm Replies' },
  ];

  return (
    <div className="rounded-3xl bg-[#0D1424] border border-white/15 p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-white">
          <Mail className="w-4 h-4 text-[#e16922]" />
          <span>Grouped B2B Email Follow-Up</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">
          Active Sequence
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Decision Makers', 'Past Clients', 'Website Enquiries', 'Expo Visitors'].map((seg, i) => (
          <span
            key={seg}
            className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
              i === 0
                ? 'bg-[#28c2ff]/15 border-[#28c2ff]/40 text-[#28c2ff]'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            {seg}
          </span>
        ))}
      </div>

      <div className="space-y-2.5">
        {steps.map((st, idx) => (
          <div
            key={st.day}
            className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-[#e16922]/20 text-[#ff8c42] text-[10px] font-mono font-bold">
                {st.day}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white">{st.label}</span>
            </div>
            <span className={`text-[11px] font-bold shrink-0 ${idx === 2 ? 'text-emerald-400' : 'text-[#28c2ff]'}`}>
              {st.stat}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center pt-1">
        <div className="p-3 rounded-xl bg-[#080E1B] border border-white/10">
          <div className="text-base font-display font-black text-white">Clean</div>
          <div className="text-[10px] text-slate-400">Inbox Setup</div>
        </div>
        <div className="p-3 rounded-xl bg-[#080E1B] border border-white/10">
          <div className="text-base font-display font-black text-[#28c2ff]">Mobile</div>
          <div className="text-[10px] text-slate-400">Readable Layout</div>
        </div>
        <div className="p-3 rounded-xl bg-[#080E1B] border border-white/10">
          <div className="text-base font-display font-black text-[#ff8c42]">Tracked</div>
          <div className="text-[10px] text-slate-400">Opens &amp; Clicks</div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Content Digitalization & LMS: Interactive 3-Stage Flow
 */
function ContentDigitalizationShowcase() {
  const [stage, setStage] = useState<0 | 1 | 2>(1);

  const stages = [
    {
      icon: FileText,
      title: 'Printed Files',
      tag: 'Step 01 • Intake',
      summary: 'Books, training manuals, SOP binders, and archival records scanned cleanly.',
      bullets: ['High-DPI page scanning', 'Folder & chapter indexing', 'Careful handling of originals'],
    },
    {
      icon: ScanLine,
      title: 'Searchable OCR',
      tag: 'Step 02 • Digitize',
      summary: 'Optical Character Recognition turns flat scans into keyword-searchable text files.',
      bullets: ['Instant keyword search', 'English, Hindi & Sanskrit support', 'Clean PDF & ePub output'],
    },
    {
      icon: GraduationCap,
      title: 'Online LMS',
      tag: 'Step 03 • E-Learning',
      summary: 'Turn classroom manuals and slides into structured online lessons with quizzes.',
      bullets: ['Chapter-wise online lessons', 'Short quizzes & progress checks', 'Works on phones & laptops'],
    },
  ];

  const active = stages[stage];
  const ActiveIcon = active.icon;

  return (
    <div className="rounded-3xl bg-[#0D1424] border border-white/15 p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="grid grid-cols-3 gap-2">
        {stages.map((s, idx) => {
          const Icon = s.icon;
          const isCurrent = stage === idx;
          return (
            <button
              key={s.title}
              type="button"
              onClick={() => setStage(idx as 0 | 1 | 2)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 ${
                isCurrent
                  ? 'bg-[#28c2ff] border-[#28c2ff] text-slate-950 shadow-md'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              <div className="text-xs font-display font-black leading-tight">{s.title}</div>
            </button>
          );
        })}
      </div>

      <div className="p-5 rounded-2xl bg-[#080E1B] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#28c2ff]">
            {active.tag}
          </span>
          <ActiveIcon className="w-5 h-5 text-[#ff8c42]" />
        </div>
        <h3 className="text-lg font-display font-black text-white">{active.title}</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{active.summary}</p>
        <ul className="space-y-2 pt-2 border-t border-white/10">
          {active.bullets.map((b) => (
            <li key={b} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * 5. SEO Blog Writing: Editorial Structure Preview
 */
function BlogWritingShowcase() {
  return (
    <div className="rounded-3xl bg-[#0D1424] border border-white/15 p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-white">
          <Sparkles className="w-4 h-4 text-[#28c2ff]" />
          <span>Search-Structured Article</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
          Human-Written
        </span>
      </div>

      <div className="p-5 rounded-2xl bg-[#080E1B] border border-white/10 space-y-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#ff8c42]">
          Industry Guide
        </span>
        <div className="text-base sm:text-lg font-display font-black text-white leading-snug">
          Practical Questions Commercial Buyers Ask Before Choosing an Engineering Partner
        </div>
        <div className="space-y-2 pt-1">
          <div className="h-2 w-full rounded bg-white/15" />
          <div className="h-2 w-11/12 rounded bg-white/10" />
          <div className="h-2 w-4/5 rounded bg-white/10" />
        </div>
        <div className="flex flex-wrap gap-1.5 pt-2">
          {['Buyer Search Terms', 'Plain English', 'Direct Enquiry Link'].map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-[#28c2ff]/15 text-[#28c2ff] text-[10px] font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-white">100%</div>
          <div className="text-[10px] text-slate-400">Original Copy</div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-[#28c2ff]">Clean</div>
          <div className="text-[10px] text-slate-400">H1 to H3 Structure</div>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-sm font-display font-black text-[#ff8c42]">Monthly</div>
          <div className="text-[10px] text-slate-400">Steady Schedule</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Natural Documentary Agency Photography Frame
 */
function CreativeStudioPhoto({
  src,
  alt,
  badge,
  statValue,
  statLabel,
}: {
  src: string;
  alt: string;
  badge: string;
  statValue: string;
  statLabel: string;
}) {
  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D1424] shadow-2xl">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/75 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/80 backdrop-blur-md border border-white/15 text-[11px] font-bold text-[#28c2ff]">
          {badge}
        </span>
        <div className="absolute bottom-4 right-4 px-4 py-2.5 rounded-2xl bg-[#070B14]/90 backdrop-blur-md border border-white/15 flex items-center gap-3">
          <span className="text-lg font-display font-black text-[#ff8c42] leading-none">
            {statValue}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
            {statLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Per-Service Hero Visual Switcher
 */
export function DigitalServiceHeroVisual({ slug }: { slug: string }) {
  switch (slug) {
    case 'website-app-development':
      return <WebsiteAppShowcase />;
    case 'seo-google-ads':
      return <SeoAdsShowcase />;
    case 'email-marketing':
      return <EmailMarketingShowcase />;
    case 'content-digitalization':
      return <ContentDigitalizationShowcase />;
    case 'blog-writing':
      return <BlogWritingShowcase />;
    case 'video-creation-editing':
      return (
        <CreativeStudioPhoto
          src="/images/digital-work/video-interview-set.jpg"
          alt="Hone ST Video Shoot and Editing Setup"
          badge="Corporate & YouTube Video"
          statValue="HD / 4K"
          statLabel="YouTube & Reels Ready"
        />
      );
    case 'brochure-graphic-designing':
      return (
        <CreativeStudioPhoto
          src="/images/digital-work/print-brochure-desk.jpg"
          alt="Hone ST Corporate Brochure and Print Design"
          badge="Print & Digital Design"
          statValue="Print + PDF"
          statLabel="Press & WhatsApp Ready"
        />
      );
    case 'social-media-marketing':
      return (
        <CreativeStudioPhoto
          src="/images/digital-work/social-creative-team.jpg"
          alt="Hone ST Social Media Creative Team"
          badge="LinkedIn, Instagram & Meta"
          statValue="Monthly"
          statLabel="Content & Campaigns"
        />
      );
    default:
      return <WebsiteAppShowcase />;
  }
}

/**
 * Digital Homepage Interactive Preview
 */
export function DigitalHeroShowcase() {
  const [activeTab, setActiveTab] = useState<'web' | 'seo' | 'email' | 'creative'>('web');

  const tabs = [
    { id: 'web' as const, label: 'Web & Apps', icon: Monitor },
    { id: 'seo' as const, label: 'SEO & Ads', icon: BarChart3 },
    { id: 'email' as const, label: 'Email & LMS', icon: MousePointerClick },
    { id: 'creative' as const, label: 'Video & Brand', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-display font-bold inline-flex items-center gap-1.5 border transition-all cursor-pointer ${
                active
                  ? 'bg-[#28c2ff] border-[#28c2ff] text-slate-950 shadow-sm'
                  : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'web' && <WebsiteAppShowcase />}
      {activeTab === 'seo' && <SeoAdsShowcase />}
      {activeTab === 'email' && <EmailMarketingShowcase />}
      {activeTab === 'creative' && (
        <CreativeStudioPhoto
          src="/images/digital-work/social-creative-team.jpg"
          alt="Creative Brand, Social Media & Video Team"
          badge="Creative & Social Team"
          statValue="In-House"
          statLabel="Video, Brochures & Social"
        />
      )}

      <div className="flex items-center justify-between px-2 text-[11px] text-slate-400">
        <span>Interactive Preview &bull; Click tabs above to switch</span>
        <span className="inline-flex items-center gap-1 text-[#28c2ff] font-semibold">
          <span>Dedicated Support</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}
