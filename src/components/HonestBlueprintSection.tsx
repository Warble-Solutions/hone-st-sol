import React from 'react';
import Image from 'next/image';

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

        <div className="rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-8 shadow-xs">
          <Image
            src="/images/brand/vision-mission.png"
            alt="Hone ST Solutions Vision and Mission"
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

        <div className="rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-8 shadow-xs">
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
