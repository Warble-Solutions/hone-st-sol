'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ChevronLeft, ChevronRight, Quote, ArrowRight } from 'lucide-react';
import { HOMEPAGE_TESTIMONIALS } from '@/data/testimonials';

const testimonials = HOMEPAGE_TESTIMONIALS;

function getInitials(name: string) {
  return name
    .replace(/^(Mr|Mrs|Ms)\s+/, '')
    .split(' ')
    .map((part) => part[0])
    .join('');
}

export default function TestimonialsSection() {
  const [startIdx, setStartIdx] = useState(0);

  const next = () => setStartIdx((prev) => (prev + 1) % testimonials.length);
  const prev = () => setStartIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const visible = [
    testimonials[startIdx % testimonials.length],
    testimonials[(startIdx + 1) % testimonials.length],
    testimonials[(startIdx + 2) % testimonials.length],
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-24 bg-white relative scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-5">
          <div className="space-y-2.5">
            <span className="eyebrow-orange">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
              Voices of Leaders &amp; Participants
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-display font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <span>All Testimonials</span>
              <ArrowRight className="w-3.5 h-3.5 text-ink-orange" />
            </Link>
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-[#e16922] hover:text-ink-orange transition-colors bg-white flex items-center justify-center cursor-pointer"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-[#0284c7] hover:text-ink-cyan transition-colors bg-white flex items-center justify-center cursor-pointer"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {visible.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-8 flex flex-col justify-between space-y-6 min-h-[268px] card-clean"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-300" />
                </div>

                <blockquote className="text-base text-slate-800 font-medium leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-action-orange text-white font-display font-black text-xs flex items-center justify-center shrink-0">
                  {getInitials(t.name)}
                </div>
                <div>
                  <h4 className="text-sm font-display font-bold text-slate-950">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
