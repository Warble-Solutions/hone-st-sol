import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import CinematicBanner from '@/components/CinematicBanner';
import BrochureDownloadButton from '@/components/BrochureDownloadButton';
import { getDigitalSiteUrl } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Brochures',
  description:
    'Download the official Hone ST Solutions Corporate Brochure and Hone ST Digital Solutions Brochure (PDF).',
  path: '/brochure',
});

const brochures = [
  {
    id: 'corporate' as const,
    tag: 'Who Are We?',
    title: 'Hone ST Solutions Corporate Brochure',
    subtitle:
      'An overview of Hone ST Solutions across Business Consulting, Corporate Training, Bhagavad Gita Programs, Published Books, and the Ahmedabad Training Centre.',
    coverImage: '/images/gallery/live-session-12.jpg',
    coverAlt: 'Hone ST Solutions Corporate Brochure cover preview',
    accent: '#e16922' as const,
    highlights: [
      'Founded in 2018 with 100+ years collective faculty leadership',
      'Business Consulting (Start Up to Scale Up) & Corporate TNI Trainings',
      'Bhagavad Gita programs, free chanting classes & published books',
      'Ahmedabad Training Centre facilities & client credentials',
    ],
    exploreHref: '/corporate-training',
    exploreLabel: 'Explore Corporate Training',
  },
  {
    id: 'digital' as const,
    tag: 'Digital Solutions',
    title: 'Digital Transformation Brochure',
    subtitle:
      'Capabilities overview from Hone ST Digital Solutions covering AI Agents & Automation, SEO / AEO / GEO Search Visibility, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
    coverImage: '/images/digital-work/digital-hero-automation.jpg',
    coverAlt: 'Hone ST Digital Transformation Brochure cover preview',
    accent: '#0284c7' as const,
    highlights: [
      'AI Agents & practical business workflow automation',
      'Google Search (SEO), Featured Answers (AEO) & AI Search (GEO)',
      'Websites, mobile apps, custom portals & ongoing AMC support',
      'Interactive LMS courses, vernacular localization & content digitization',
    ],
    exploreHref: getDigitalSiteUrl('/'),
    exploreLabel: 'Visit Digital Solutions',
  },
];

export default function BrochurePage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <CinematicBanner
        image="/images/centre/centre-1.jpg"
        imageAlt="Hone ST Solutions Brochures"
        label="Official Downloads"
        labelColor="orange"
        titlePrefix="Company"
        titleHighlight="Brochures"
        highlightColor="orange"
        subtitle="Shareable PDF overviews of Hone ST Solutions and Hone ST Digital Solutions"
      />

      {/* Two Brochure Showcase Cards */}
      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {brochures.map((b) => {
            const isOrange = b.accent === '#e16922';
            return (
              <article
                key={b.id}
                className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-[#070B14] overflow-hidden">
                    <Image
                      src={b.coverImage}
                      alt={b.coverAlt}
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-[#070B14]/25 to-transparent" />
                    <span
                      className={`absolute top-5 left-5 px-3.5 py-1 rounded-full text-xs font-display font-extrabold uppercase tracking-wider ${
                        isOrange
                          ? 'bg-action-orange text-white'
                          : 'bg-[#28c2ff] text-slate-950'
                      }`}
                    >
                      {b.tag}
                    </span>
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                      <span className="text-xs font-display font-bold uppercase tracking-wider text-white/90">
                        Official PDF Overview
                      </span>
                    </div>
                  </div>

                  <div className="p-7 sm:p-9 space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 tracking-tight leading-snug">
                      {b.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {b.subtitle}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                      {b.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 font-medium"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isOrange ? 'text-ink-orange' : 'text-ink-cyan'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-9 pb-8 pt-2 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <BrochureDownloadButton
                      brochureId={b.id}
                      label="Download Brochure PDF"
                      variant={isOrange ? 'orange' : 'cyan'}
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={b.exploreHref}
                      className={`inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider transition-colors ${
                        isOrange
                          ? 'text-ink-orange hover:text-action-orange-hover'
                          : 'text-ink-cyan hover:text-[#0369a1]'
                      }`}
                    >
                      <span>{b.exploreLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
