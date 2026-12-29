import React from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Cog,
  Handshake,
  Lightbulb,
  Puzzle,
  Sprout,
  TrendingUp,
} from 'lucide-react';

const VISION =
  'Harmonize Opportunities to Enhance Productivity by Nurturing the Synergies to Transform individuals and organizations';

const MISSION_POINTS = [
  'Upgrading processes',
  'Data driven insight',
  'Research',
  'L&D (enhanced productivity)',
  'Digital transformation',
];

const VALUES = [
  { letter: 'H', name: 'Harmony and Honesty', icon: Handshake },
  { letter: 'O', name: 'Opportunity', icon: TrendingUp },
  { letter: 'N', name: 'Nurture', icon: Sprout },
  { letter: 'E', name: 'Enhance Productivity', icon: Lightbulb },
  { letter: 'S', name: 'Synergy', icon: Puzzle },
  { letter: 'T', name: 'Transform', icon: Cog },
];

export function VisionMissionSection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2.5">
          <span className="eyebrow-orange justify-center">Purpose &amp; Direction</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
            Our Vision &amp; Mission
          </h2>
        </div>

        {/* The graphic's built-in text is too small to read below the lg breakpoint */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl bg-[#fef4ee] border border-[#e16922]/20 p-6 sm:p-8 space-y-3">
            <h3 className="text-2xl font-display font-black text-ink-orange">Vision</h3>
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed">{VISION}</p>
          </div>
          <div className="rounded-3xl bg-[#eefaff] border border-[#0284c7]/20 p-6 sm:p-8 space-y-4">
            <h3 className="text-2xl font-display font-black text-ink-cyan">
              Mission: Help business scale up (transform)
            </h3>
            <ul className="space-y-2.5">
              {MISSION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-base text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-ink-cyan shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hidden lg:block rounded-3xl bg-white border border-slate-200/80 p-8 shadow-xs">
          <Image
            src="/images/brand/vision-mission.png"
            alt={`Vision: ${VISION}. Mission: Help business scale up (transform) through ${MISSION_POINTS.join(', ')}.`}
            width={2048}
            height={1152}
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="w-full h-auto object-contain mx-auto"
          />
        </div>
      </div>
    </section>
  );
}

export function OurValuesSection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2.5">
          <span className="eyebrow-cyan justify-center">Core Principles</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
            Our Values
          </h2>
        </div>

        <ul className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3">
          {VALUES.map(({ letter, name, icon: Icon }) => (
            <li
              key={letter}
              className="flex items-center gap-4 rounded-2xl bg-slate-50 border border-slate-200/80 px-5 py-4"
            >
              <span className="w-7 text-3xl font-display font-black text-ink-cyan text-center shrink-0" aria-hidden="true">
                {letter}
              </span>
              <span className="flex-1 text-base sm:text-lg font-display font-bold text-slate-950">{name}</span>
              <Icon className="w-6 h-6 text-ink-orange shrink-0" aria-hidden="true" />
            </li>
          ))}
        </ul>

        <div className="hidden lg:block rounded-3xl bg-white border border-slate-200/80 p-8 shadow-xs">
          <Image
            src="/images/brand/our-values.png"
            alt="Hone ST Solutions Values: Harmony and Honesty, Opportunity, Nurture, Enhance Productivity, Synergy, Transform"
            width={2048}
            height={757}
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="w-full h-auto object-contain mx-auto"
          />
        </div>
      </div>
    </section>
  );
}

export default function HonestBlueprintSection() {
  return (
    <div className="space-y-12">
      <VisionMissionSection />
      <OurValuesSection />
    </div>
  );
}
