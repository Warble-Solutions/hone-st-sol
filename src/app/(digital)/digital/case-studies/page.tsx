import React from 'react';
import type { Metadata } from 'next';
import CinematicBanner from '@/components/CinematicBanner';
import DigitalCaseStudiesGrid from '@/components/DigitalCaseStudiesGrid';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Explore client work by Hone ST Digital Solutions across AI Automation, SEO/AEO/GEO, Web & Software Platforms, and Interactive LMS Course Digitization.',
};

export default function DigitalCaseStudiesPage() {
  return (
    <div className="bg-white min-h-screen">
      <CinematicBanner
        image="/images/digital-work/case-b2b-boardroom.jpg"
        imageAlt="Hone ST Digital client strategy and engineering showcase"
        label="Case Studies"
        labelColor="cyan"
        titlePrefix="Selected"
        titleHighlight="Client Work"
        highlightColor="cyan"
        subtitle="Real outcomes across AI automation, Google and AI search, custom software, and LMS training."
        ctaType="proposal"
        ctaLabel="Get a Proposal"
      />

      <DigitalCaseStudiesGrid />
    </div>
  );
}
