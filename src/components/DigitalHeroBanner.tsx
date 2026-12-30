'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import OpenProposalButton from './OpenProposalButton';
import { useSlideAutoplay } from '@/hooks/useSlideAutoplay';

const DIGITAL_SLIDES = [
  {
    slug: 'ai-automation',
    label: 'Hone ST Digital Solutions',
    titlePrefix: 'AI Agents &',
    titleHighlight: 'Automation',
    subtitle: '24/7 WhatsApp enquiry replies, CRM follow-ups, and automated daily reporting',
    image: '/images/digital-work/digital-hero-automation.jpg',
    alt: 'Modern glass corporate headquarters architecture at twilight',
    highlightColor: 'text-[#ff8c42]',
  },
  {
    slug: 'seo-aeo-geo',
    label: 'Search & AI Visibility',
    titlePrefix: 'Google & AI',
    titleHighlight: 'Search Growth',
    subtitle: 'Show up on Google Search, featured answers, ChatGPT, and Gemini',
    image: '/images/digital-work/digital-hero-skyline.jpg',
    alt: 'Metropolitan business district skyline at blue hour',
    highlightColor: 'text-[#28c2ff]',
  },
  {
    slug: 'web-app-software',
    label: 'Custom Engineering',
    titlePrefix: 'Web, App &',
    titleHighlight: 'Software',
    subtitle: 'Fast company websites, mobile apps, and custom portals built to last',
    image: '/images/digital-work/digital-hero-studio.jpg',
    alt: 'Minimalist concrete and warm oak architectural studio interior',
    highlightColor: 'text-[#ff8c42]',
  },
  {
    slug: 'lms-content-digitization',
    label: 'Workforce Learning',
    titlePrefix: 'Corporate E-Training and',
    titleHighlight: 'Content Digitization',
    subtitle: 'Multilingual employee training courses with hands-on practice and completion tracking',
    image: '/images/digital-work/etraining-hero-devices.jpg',
    alt: 'Online training course open on a monitor, laptop and tablet',
    highlightColor: 'text-[#28c2ff]',
  },
] as const;

export default function DigitalHeroBanner() {
  const [current, setCurrent] = useState(0);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % DIGITAL_SLIDES.length);
  }, []);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + DIGITAL_SLIDES.length) % DIGITAL_SLIDES.length);
  };

  const { playing, toggle, holdProps } = useSlideAutoplay(goNext, 6000);

  const slide = DIGITAL_SLIDES[current];

  return (
    <section
      className="relative w-full bg-[#070B14] text-white overflow-hidden h-[84svh] sm:h-[90svh] min-h-[620px] max-h-[960px] flex items-center justify-center py-28 sm:py-36"
      {...holdProps}
    >
      {/* Full-Bleed Crossfading Studio Photography */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {DIGITAL_SLIDES.map((s, idx) => (
          <div
            key={s.slug}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              idx === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              preload={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[0.76]"
            />
          </div>
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(7,11,20,0.22) 0%, rgba(7,11,20,0.62) 55%, rgba(7,11,20,0.88) 100%)',
          }}
        />
      </div>

      {/* Centered Minimal Content (+25% Wider Stage) */}
      <div
        key={slide.slug}
        className="studio-panel-swap relative z-10 w-full max-w-5xl xl:max-w-6xl mx-auto px-6 sm:px-10 text-center space-y-6"
      >
        <p className="text-xs font-display font-extrabold uppercase tracking-[0.24em] text-[#28c2ff]">
          {slide.label}
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-[78px] font-display font-black tracking-[-0.03em] leading-[1.03] text-white">
          {slide.titlePrefix}{' '}
          <span className={slide.highlightColor}>{slide.titleHighlight}</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
          {slide.subtitle}
        </p>

        <div className="pt-3 flex items-center justify-center">
          <OpenProposalButton
            serviceSlug={slide.slug}
            label="Get a Proposal"
            variant="orange"
            className="px-9 py-4 text-sm uppercase tracking-wider"
          />
        </div>
      </div>

      {/* Slide Dots + Pause Control */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          className="btn-press w-8 h-8 mr-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
        >
          {playing ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
        {DIGITAL_SLIDES.map((s, idx) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Show ${s.titlePrefix} ${s.titleHighlight}`}
            aria-current={idx === current}
            className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff] ${
              idx === current
                ? 'w-9 bg-action-orange'
                : 'w-2.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Bottom-Right Circular Arrows (Starboy Style) */}
      <div className="hidden sm:flex items-center gap-2.5 absolute bottom-6 right-8 z-20">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="btn-press w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="btn-press w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#28c2ff]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
