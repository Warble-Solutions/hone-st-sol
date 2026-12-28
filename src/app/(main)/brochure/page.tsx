import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FileDown, ExternalLink, CheckCircle2, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Brochures',
  description:
    'Download the official Hone ST Solutions Corporate Brochure and Hone ST Digital Solutions Brochure (PDF).',
};

const brochures = [
  {
    id: 'corporate',
    tag: 'Who Are We?',
    title: 'Hone ST Solutions Corporate Brochure',
    subtitle:
      'An overview of Hone ST Solutions across Business Consulting, Corporate Training, Bhagavad Gita Programs, Published Books, and the Ahmedabad Training Centre.',
    pdfUrl: SITE_CONFIG.brochures.corporate,
    downloadName: 'Hone-ST-Corporate-Brochure.pdf',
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
    id: 'digital',
    tag: 'Digital Solutions',
    title: 'Digital Transformation Brochure',
    subtitle:
      'Capabilities overview from Hone ST Digital Solutions covering AI Agents & Automation, SEO / AEO / GEO Search Visibility, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
    pdfUrl: SITE_CONFIG.brochures.digital,
    downloadName: 'Hone-ST-Digital-Transformation-Brochure.pdf',
    coverImage: '/images/digital-work/ai-automation-studio.jpg',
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
      {/* Header */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
          <span className="eyebrow-orange">Resources &bull; Official Downloads</span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.08]">
            Company <span className="text-[#e16922]">Brochures</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            View online or download shareable PDF overviews of Hone ST Solutions and Hone ST Digital Solutions for internal reviews and management discussions.
          </p>
        </div>
      </section>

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
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-[#070B14]/25 to-transparent" />
                    <span
                      className={`absolute top-5 left-5 px-3.5 py-1 rounded-full text-xs font-display font-extrabold uppercase tracking-wider ${
                        isOrange
                          ? 'bg-[#e16922] text-white'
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
                              isOrange ? 'text-[#e16922]' : 'text-[#0284c7]'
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
                    <a
                      href={b.pdfUrl}
                      download={b.downloadName}
                      className={`btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                        isOrange
                          ? 'bg-[#e16922] hover:bg-[#c95919] focus-visible:ring-[#e16922]'
                          : 'bg-[#0284c7] hover:bg-[#0369a1] focus-visible:ring-[#0284c7]'
                      }`}
                    >
                      <FileDown className="w-4 h-4" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>

                    <a
                      href={b.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                    >
                      <span>View in Browser</span>
                      <ExternalLink className="w-4 h-4 text-slate-500" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={b.exploreHref}
                      className={`inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider transition-colors ${
                        isOrange
                          ? 'text-[#e16922] hover:text-[#b85016]'
                          : 'text-[#0284c7] hover:text-[#0369a1]'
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
