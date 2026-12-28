'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import OpenProposalButton from './OpenProposalButton';
import {
  DigitalHeroShowcase,
  type DigitalHeroTabId,
} from './DigitalVisualShowcase';

const HERO_BACKGROUNDS: Record<
  DigitalHeroTabId,
  { src: string; alt: string; objectPosition: string }
> = {
  ai: {
    src: '/images/digital-work/ai-automation-studio.jpg',
    alt: 'AI workflow engineering studio session',
    objectPosition: 'object-center',
  },
  seo: {
    src: '/images/digital-work/seo-planning-table.jpg',
    alt: 'Search and AI visibility planning desk',
    objectPosition: 'object-center',
  },
  web: {
    src: '/images/digital-work/web-app-office.jpg',
    alt: 'Web, mobile app and custom software engineering team',
    objectPosition: 'object-center',
  },
  lms: {
    src: '/images/digital-work/lms-elearning-studio.jpg',
    alt: 'Interactive LMS course design and digital training workstation',
    objectPosition: 'object-center',
  },
};

export default function DigitalHeroBanner() {
  const [activeTab, setActiveTab] = useState<DigitalHeroTabId>('ai');

  return (
    <section className="bg-[#070B14] text-white border-b border-white/10 relative overflow-hidden">
      {/* Synced Relevant Studio Photography Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {(Object.keys(HERO_BACKGROUNDS) as DigitalHeroTabId[]).map((tabId) => {
          const bg = HERO_BACKGROUNDS[tabId];
          const isActive = tabId === activeTab;
          return (
            <div
              key={tabId}
              className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                isActive ? 'opacity-45' : 'opacity-0'
              }`}
            >
              <Image
                src={bg.src}
                alt={bg.alt}
                fill
                priority={tabId === 'ai'}
                sizes="100vw"
                className={`object-cover ${bg.objectPosition}`}
              />
            </div>
          );
        })}

        {/* Calibrated Obsidian Directional Scrim (Crisp text legibility left, rich photography depth right) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/55" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(62% 52% at 82% 8%, rgba(40, 194, 255, 0.14), transparent 68%), radial-gradient(46% 42% at 10% 92%, rgba(225, 105, 34, 0.11), transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left 5 Cols: Lead Typography & Direct Action */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className="studio-enter inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#070B14]/70 backdrop-blur-md border border-white/15 text-xs font-display font-bold text-[#28c2ff]"
              style={{ '--enter-delay': '0ms' } as React.CSSProperties}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#28c2ff]" aria-hidden="true" />
              <span>Hone ST Digital Solutions &bull; Ahmedabad</span>
            </div>

            <h1
              className="studio-enter text-4xl sm:text-5xl lg:text-[58px] font-display font-black tracking-[-0.03em] leading-[1.04] text-white"
              style={{ '--enter-delay': '40ms' } as React.CSSProperties}
            >
              AI Automation, Search Visibility,{' '}
              <span className="text-[#28c2ff]">Software &amp; LMS</span>
            </h1>

            <p
              className="studio-enter text-base sm:text-lg text-slate-200 leading-relaxed max-w-[56ch]"
              style={{ '--enter-delay': '110ms' } as React.CSSProperties}
            >
              Practical AI assistants that cut repetitive work, Google and AI search visibility (SEO, AEO &amp; GEO), fast websites and custom business software, and interactive LMS courses built for high completion.
            </p>

            <div
              className="studio-enter pt-1 flex flex-wrap items-center gap-3.5"
              style={{ '--enter-delay': '160ms' } as React.CSSProperties}
            >
              <OpenProposalButton label="Get a Proposal" variant="orange" />
              <a
                href="#services-breakdown"
                className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14]/65 hover:bg-white/[0.14] backdrop-blur-md border border-white/20 text-white font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4 text-[#28c2ff]" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Architectural Trust Ledger */}
            <div
              className="studio-enter pt-6 border-t border-white/15 grid grid-cols-3 gap-4"
              style={{ '--enter-delay': '210ms' } as React.CSSProperties}
            >
              <div>
                <div className="text-xl sm:text-2xl font-display font-black text-white tabular-nums">
                  4
                </div>
                <div className="text-xs text-slate-300 font-medium mt-0.5">
                  Core Specialties
                </div>
              </div>
              <div className="border-l border-white/15 pl-4">
                <div className="text-xl sm:text-2xl font-display font-black text-[#28c2ff] tabular-nums">
                  75+
                </div>
                <div className="text-xs text-slate-300 font-medium mt-0.5">
                  Organizations Served
                </div>
              </div>
              <div className="border-l border-white/15 pl-4">
                <div className="text-xl sm:text-2xl font-display font-black text-[#ff8c42]">
                  100%
                </div>
                <div className="text-xs text-slate-300 font-medium mt-0.5">
                  Full Ownership
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Live Playable 4-Pillar Software Demos & Slider Controls */}
          <div className="lg:col-span-7">
            <DigitalHeroShowcase activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </div>
      </div>
    </section>
  );
}
