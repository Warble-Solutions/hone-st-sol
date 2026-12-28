import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { FileDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import OpenProposalButton from '@/components/OpenProposalButton';
import DigitalCaseStudiesGrid from '@/components/DigitalCaseStudiesGrid';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Explore client work by Hone ST Digital Solutions across AI Automation, SEO/AEO/GEO, Web & Software Platforms, and Interactive LMS Course Digitization.',
};

export default function DigitalCaseStudiesPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Architectural Dark Stage Header with Atmospheric Studio Photography */}
      <section className="bg-[#070B14] text-white border-b border-white/10 py-16 sm:py-22 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <Image
            src="/images/digital-work/case-b2b-boardroom.jpg"
            alt="Hone ST Digital client strategy and engineering showcase"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/84 to-[#070B14]/62" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/55" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div className="space-y-5 max-w-3xl">
            <h1 className="studio-enter text-4xl sm:text-5xl lg:text-[56px] font-display font-black text-white tracking-[-0.03em] leading-[1.05]" style={{ '--enter-delay': '0ms' } as React.CSSProperties}>
              Client Work Across <span className="text-[#28c2ff]">AI, Search, Web &amp; LMS</span>
            </h1>
            <p className="studio-enter text-base sm:text-lg text-slate-200 leading-relaxed max-w-[60ch]" style={{ '--enter-delay': '70ms' } as React.CSSProperties}>
              See how Hone ST Digital Solutions helps organizations grow search visibility, launch fast websites and portals, automate booking flows, and turn company manuals into interactive workforce training.
            </p>

            <div className="studio-enter pt-5 border-t border-white/15 grid grid-cols-3 gap-4 max-w-xl" style={{ '--enter-delay': '130ms' } as React.CSSProperties}>
              <div>
                <div className="text-lg sm:text-xl font-display font-black text-white tabular-nums">4</div>
                <div className="text-xs text-slate-300 mt-0.5">Featured Engagements</div>
              </div>
              <div className="border-l border-white/15 pl-4">
                <div className="text-lg sm:text-xl font-display font-black text-[#28c2ff]">Multi-Sector</div>
                <div className="text-xs text-slate-300 mt-0.5">Solar, Retail &amp; B2B</div>
              </div>
              <div className="border-l border-white/15 pl-4">
                <div className="text-lg sm:text-xl font-display font-black text-[#ff8c42] tabular-nums">100%</div>
                <div className="text-xs text-slate-300 mt-0.5">Client Asset Ownership</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <OpenProposalButton
              label="Get a Proposal"
              variant="orange"
              className="text-xs uppercase tracking-wider px-6 py-3.5"
            />
            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#070B14]/70 hover:bg-white/[0.14] backdrop-blur-md text-white border border-white/20 font-display font-bold text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
            >
              <FileDown className="w-4 h-4 text-[#28c2ff]" aria-hidden="true" />
              <span>Digital Brochure</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filterable Editorial Case Studies Showcase */}
      <DigitalCaseStudiesGrid />
    </div>
  );
}
