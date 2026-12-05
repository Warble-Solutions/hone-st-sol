'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

interface Slide {
  id: number;
  label: string;
  tagline: string;
  title: string;
  highlightText: string;
  subtext: string;
  image: string;
  imageCaption: string;
  ctaText: string;
  ctaLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  features: string[];
  statsBadge: { value: string; label: string };
}

const slides: Slide[] = [
  {
    id: 1,
    label: 'Bhagavad Gita',
    tagline: 'हर घर गीता • Ancient Wisdom for Holistic Living',
    title: 'Shrimad Bhagavad Gita:',
    highlightText: 'Discover the Arjuna in You',
    subtext:
      'More than a 5,000-year-old dialogue between Seeker and Guru — a practical manual for leading life by DESIGN and not DEFAULT. Simplifying reading, chanting, and daily application for organizations and families.',
    image: '/images/gallery/workshop-3.jpeg',
    imageCaption: 'Live Bhagavad Gita Chanting Session at Our Ahmedabad Training Centre',
    ctaText: 'Explore Bhagavad Gita',
    ctaLink: '/bhagavad-gita',
    ctaSecondaryText: 'Our Books & 50% CSR Cause',
    ctaSecondaryLink: '/our-books',
    features: [
      'Signature Program: Discover the Arjuna in You',
      'Free In-Person & YouTube Chanting Tutorials',
      'Programs for Corporates, Youth & Children',
    ],
    statsBadge: { value: '25,000+', label: 'Individuals Touched' },
  },
  {
    id: 2,
    label: 'Business Consulting',
    tagline: 'From Start Up to Scale Up',
    title: 'Business Consulting for',
    highlightText: 'Sustainable Scale-Up',
    subtext:
      'Mentoring entrepreneurs, SMEs, and enterprises (INR 50 Cr. to INR 500 Cr.) to grow BECAUSE of systems and processes — not IN SPITE of them. Reviewing processes, streamlining operations, and executing to the last mile.',
    image: '/images/curated/business-strategy.jpg',
    imageCaption: 'Strategic Planning, Process Alignment & Last-Mile RTM / GTM Execution',
    ctaText: 'Explore Business Consulting',
    ctaLink: '/business-consulting',
    ctaSecondaryText: 'Get in Touch',
    ctaSecondaryLink: '/contact',
    features: [
      'Strategic Planning & Brand Intent',
      'Robust RTM / GTM Last-Mile Execution',
      'Operations & Organizational Development',
    ],
    statsBadge: { value: '75+', label: 'Organizations Mentored' },
  },
  {
    id: 3,
    label: 'Corporate Training',
    tagline: '100+ Years Collective Corporate Experience',
    title: 'Experiential Trainings for',
    highlightText: 'Higher Ownership',
    subtext:
      'Customized workshops built on thorough Training Need Identification (TNI) — connecting management theory with practical on-ground execution across Sales & Marketing, Leadership, Soft Skills, and Public Speaking.',
    image: '/images/centre/centre-1.png',
    imageCaption: 'State-of-the-Art Training Centre at Titanium Business Park, Ahmedabad',
    ctaText: 'Explore Corporate Training',
    ctaLink: '/corporate-training',
    ctaSecondaryText: 'Visit Training Centre',
    ctaSecondaryLink: '/corporate-training#training-centre',
    features: [
      'Training Need Identification (TNI) Approach',
      'Sales, Leadership & Soft Skills Bouquet',
      '75" Smart Board & 25+ Seat Training Centre',
    ],
    statsBadge: { value: '100+ Yrs', label: 'Faculty Experience' },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols: Crisp Typography & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow-orange">{slide.tagline}</span>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-display font-black text-slate-950 leading-[1.1] tracking-tight">
              {slide.title}{' '}
              <span className="text-[#e16922]">{slide.highlightText}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {slide.subtext}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {slide.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href={slide.ctaLink}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-display font-bold text-sm text-white bg-[#e16922] hover:bg-[#c95919] shadow-md shadow-[#e16922]/20 transition-all"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href={slide.ctaSecondaryLink}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-display font-bold text-sm text-slate-800 bg-slate-50 hover:bg-white border border-slate-300 hover:border-[#0284c7] transition-all"
              >
                <span>{slide.ctaSecondaryText}</span>
                <ArrowUpRight className="w-4 h-4 text-[#0284c7]" />
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: Unwashed, Vibrant Framed Photography */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-lg">
              <div className="relative aspect-[16/11] w-full">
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
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Clean Bottom Info Strip */}
              <div className="p-4 sm:p-5 bg-white border-t border-slate-200/80 flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-slate-600 leading-snug">
                  {slide.imageCaption}
                </p>
                <div className="text-right shrink-0 pl-4 border-l border-slate-200">
                  <div className="text-xl font-display font-black text-[#e16922] leading-none">
                    {slide.statsBadge.value}
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1">
                    {slide.statsBadge.label}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Switcher Bar */}
        <div className="mt-10 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                className="group flex flex-col gap-1.5 text-left cursor-pointer"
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
                    className={`hidden sm:inline text-xs font-semibold transition-colors ${
                      idx === current ? 'text-slate-900' : 'text-slate-500'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>

                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === current
                      ? 'w-16 sm:w-24 bg-[#e16922]'
                      : 'w-8 bg-slate-200 group-hover:bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#e16922] hover:text-[#e16922] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#0284c7] hover:text-[#0284c7] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
