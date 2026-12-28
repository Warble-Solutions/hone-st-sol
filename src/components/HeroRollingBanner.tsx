'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';

interface Slide {
  id: number;
  label: string;
  tagline: string;
  title: string;
  highlightText: string;
  subtext: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  ctaSecondaryExternal?: boolean;
  statsBadge: { value: string; label: string };
}

const slides: Slide[] = [
  {
    id: 1,
    label: 'Bhagavad Gita',
    tagline: 'हर घर गीता • Free Daily Chanting on @har_ghar_gita',
    title: 'Learn Gita Chanting on',
    highlightText: '@har_ghar_gita',
    subtext:
      'Making Shrimad Bhagavad Gita simple to read, chant, and practice for families, students, and professionals through daily YouTube tutorials on @har_ghar_gita, free Ahmedabad classes, corporate workshops, and books.',
    image: '/images/gallery/live-session-06.jpg',
    ctaText: 'Explore Bhagavad Gita',
    ctaLink: '/bhagavad-gita',
    ctaSecondaryText: 'Watch on YouTube',
    ctaSecondaryLink: SITE_CONFIG.socials.youtube,
    ctaSecondaryExternal: true,
    statsBadge: { value: '25,000+', label: 'People Reached' },
  },
  {
    id: 2,
    label: 'Business Consulting',
    tagline: 'From Start Up to Scale Up • INR 50 Cr – 500 Cr',
    title: 'Systems for',
    highlightText: 'Steady Business Growth',
    subtext:
      'We review processes rather than blaming people, helping growing companies put clear SOPs, sales discipline, and last-mile RTM and GTM execution in place.',
    image: '/images/digital-work/case-b2b-boardroom.jpg',
    ctaText: 'Business Consulting',
    ctaLink: '/business-consulting',
    ctaSecondaryText: 'Contact Us',
    ctaSecondaryLink: '/contact',
    statsBadge: { value: '75+', label: 'Organizations' },
  },
  {
    id: 3,
    label: 'Corporate Training',
    tagline: '100+ Years Collective Faculty Experience',
    title: 'Practical',
    highlightText: 'Corporate Training',
    subtext:
      'Workshops built around real team needs in Sales, Marketing, Leadership, and Soft Skills, conducted on-site at client workplaces or at our Ahmedabad Training Centre.',
    image: '/images/gallery/omnimd-interactive-qa.jpg',
    ctaText: 'Corporate Training',
    ctaLink: '/corporate-training',
    ctaSecondaryText: 'Training Centre',
    ctaSecondaryLink: '/training-center',
    statsBadge: { value: '100+ Yrs', label: 'Industry Experience' },
  },
];

export default function HeroRollingBanner() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const slide = slides[current];

  return (
    <section
      className="relative w-full bg-white border-b border-slate-200/80"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-18 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 5 Cols */}
          <div className="lg:col-span-5 space-y-6">
            <span className="eyebrow-orange">{slide.tagline}</span>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-display font-black text-slate-950 leading-[1.06] tracking-tight">
              {slide.title}{' '}
              <span className="text-[#e16922] block">{slide.highlightText}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {slide.subtext}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href={slide.ctaLink}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-display font-bold text-sm text-white bg-[#e16922] hover:bg-[#c95919] shadow-md shadow-[#e16922]/20 transition-all"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {slide.ctaSecondaryExternal ? (
                <a
                  href={slide.ctaSecondaryLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-display font-bold text-sm text-white bg-red-600 hover:bg-red-700 shadow-sm transition-all"
                >
                  <YouTubeIcon className="w-4 h-4" />
                  <span>{slide.ctaSecondaryText}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  href={slide.ctaSecondaryLink}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-display font-bold text-sm text-slate-800 bg-slate-50 hover:bg-white border border-slate-300 hover:border-[#0284c7] transition-all"
                >
                  <span>{slide.ctaSecondaryText}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right 7 Cols */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xl">
              <div className="relative aspect-[16/10] w-full">
                {slides.map((s, idx) => (
                  <div
                    key={s.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <Image
                      src={s.image}
                      alt={s.highlightText}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                ))}

                {/* Stat Pill */}
                <div className="absolute bottom-5 right-5 z-20 px-5 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg flex items-center gap-3.5">
                  <span className="text-2xl sm:text-3xl font-display font-black text-[#e16922] leading-none">
                    {slide.statsBadge.value}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 leading-tight">
                    {slide.statsBadge.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Switcher Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 sm:gap-8">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                className="group flex flex-col gap-2 text-left cursor-pointer"
                aria-label={`Jump to ${s.label}`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-display font-black transition-colors ${
                      idx === current
                        ? 'text-[#e16922]'
                        : 'text-slate-400 group-hover:text-slate-700'
                    }`}
                  >
                    0{s.id}
                  </span>
                  <span
                    className={`hidden sm:inline text-sm font-bold transition-colors ${
                      idx === current ? 'text-slate-950' : 'text-slate-500'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === current
                      ? 'w-20 sm:w-28 bg-[#e16922]'
                      : 'w-10 bg-slate-200 group-hover:bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={prevSlide}
              className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#e16922] hover:text-[#e16922] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#0284c7] hover:text-[#0284c7] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
