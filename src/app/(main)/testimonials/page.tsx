'use client';

import React, { useState } from 'react';
import CinematicBanner from '@/components/CinematicBanner';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

const tabs = ['All', 'Corporate Leaders', 'Gita Chanting', 'Adani Solar Workshops'] as const;

export default function TestimonialsPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('All');

  const visible =
    activeTab === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.category === activeTab);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <CinematicBanner
        image="/images/gallery/live-session-02.jpg"
        imageAlt="Hone ST Solutions Participant Testimonials"
        label="25,000+ Lives Touched"
        labelColor="orange"
        titlePrefix="Participant"
        titleHighlight="Testimonials"
        highlightColor="orange"
        subtitle="Feedback from corporate leaders, teams, and daily Bhagavad Gita learners"
      />

      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap gap-2.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-action-orange text-white border-[#e16922]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white border border-slate-200/90 p-7 card-clean flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-200" />
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-[12px] font-bold text-ink-cyan">
                  {item.category}
                </span>

                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-base font-display font-bold text-slate-950">{item.name}</h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
