'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import HindiText from './HindiText';
import { useSlideAutoplay } from '@/hooks/useSlideAutoplay';
import { SITE_CONFIG } from '@/lib/site-config';

interface Slide {
  id: number;
  label: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  ctaYoutube?: boolean;
}

const slides: Slide[] = [
  {
    id: 1,
    label: 'हर घर गीता · @har_ghar_gita',
    titlePrefix: 'Learn Gita Chanting on',
    titleHighlight: '@har_ghar_gita',
    subtitle: 'Daily Sanskrit shloka tutorials on YouTube and free weekly classes in Ahmedabad',
    image: '/images/gallery/live-session-06.jpg',
    ctaText: 'Watch on YouTube',
    ctaLink: SITE_CONFIG.socials.youtube,
    ctaYoutube: true,
  },
  {
    id: 2,
    label: 'Start Up to Scale Up',
    titlePrefix: 'Systems for',
    titleHighlight: 'Steady Growth',
    subtitle: 'Hands-on business consulting, written SOPs, and field execution for growing companies',
    image: '/images/digital-work/case-b2b-boardroom.jpg',
    ctaText: 'Business Consulting',
    ctaLink: '/business-consulting',
  },
  {
    id: 3,
    label: '100+ Years Collective Faculty',
    titlePrefix: 'Practical',
    titleHighlight: 'Corporate Training',
    subtitle: 'Customized leadership, sales, and ownership workshops conducted across India',
    image: '/images/gallery/omnimd-interactive-qa.jpg',
    ctaText: 'Corporate Training',
    ctaLink: '/corporate-training',
  },
];

export default function HeroRollingBanner() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const { playing, toggle, holdProps } = useSlideAutoplay(nextSlide, 6500);

  const slide = slides[current];

  return (
    <section
      className="relative w-full bg-[#070B14] text-white overflow-hidden h-[84svh] sm:h-[90svh] min-h-[620px] max-h-[960px] flex items-center justify-center py-28 sm:py-36"
      {...holdProps}
    >
      {/* Full-Bleed Crossfading Photography */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              idx === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={s.image}
              alt={s.titleHighlight}
              fill
              preload={idx === 0}
              sizes="100vw"
              className="object-cover object-center brightness-[0.60]"
            />
          </div>
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(7,11,20,0.32) 0%, rgba(7,11,20,0.72) 55%, rgba(7,11,20,0.92) 100%)',
          }}
        />
      </div>

      {/* Centered Minimal Typography (+25% Wider Stage) */}
      <div
        key={slide.id}
        className="studio-panel-swap relative z-10 w-full max-w-5xl xl:max-w-6xl mx-auto px-6 sm:px-10 text-center space-y-6"
      >
        <p className="text-xs font-display font-extrabold uppercase tracking-[0.24em] text-[#ff8c42]">
          <HindiText>{slide.label}</HindiText>
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-[78px] font-display font-black tracking-[-0.03em] leading-[1.04] text-white">
          {slide.titlePrefix}{' '}
          <span className="text-[#ff8c42]">{slide.titleHighlight}</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
          {slide.subtitle}
        </p>

        <div className="pt-3 flex items-center justify-center">
          {slide.ctaYoutube ? (
            <a
              href={slide.ctaLink}
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-red-600 hover:bg-red-500 text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-red-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <YouTubeIcon className="w-4 h-4" />
              <span>{slide.ctaText}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={slide.ctaLink}
              className="btn-press inline-flex items-center gap-2 px-9 py-4 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
            >
              <span>{slide.ctaText}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Slide Dots + Pause Control */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          className="btn-press w-8 h-8 mr-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
        >
          {playing ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Show slide ${s.id}`}
            aria-current={idx === current}
            className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42] ${
              idx === current
                ? 'w-9 bg-action-orange'
                : 'w-2.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>

      {/* Bottom-Right Circular Arrows */}
      <div className="hidden sm:flex items-center gap-2.5 absolute bottom-6 right-8 z-20">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="btn-press w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="btn-press w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
