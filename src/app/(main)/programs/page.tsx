'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Clock, Users, CheckCircle2, MapPin } from 'lucide-react';
import { PROGRAMS_CATALOG } from '@/data/programs';
import RegisterProgramButton from '@/components/RegisterProgramButton';

const categories = ['All', 'Bhagavad Gita', 'Corporate & Leadership', 'Upskilling'] as const;

export default function ProgramsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? PROGRAMS_CATALOG
      : PROGRAMS_CATALOG.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
          <span className="eyebrow-orange">100+ Years Collective Faculty Experience</span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
            Programs &amp; Workshops
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Click <strong>Register Now</strong> on any program below to pick your preferred date, reserve seats, and receive instant booking confirmation.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#e16922] text-white border-[#e16922] shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((prog, idx) => (
            <div
              key={prog.slug}
              className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full bg-slate-100">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    {prog.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284c7]">
                      {prog.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-display font-black text-slate-950 mt-1 leading-snug">
                      {prog.title}
                    </h2>
                  </div>

                  <div className="space-y-2 text-xs font-semibold text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                      <span>
                        {prog.schedule} &bull; {prog.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                      <span>{prog.audience}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                      <span>{prog.venue}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {prog.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7 pt-2">
                <RegisterProgramButton
                  programSlug={prog.slug}
                  label={prog.isFree ? 'Register Now (Free)' : `Register (INR ${prog.priceInr})`}
                  variant={idx % 2 === 0 ? 'orange' : 'cyan'}
                  fullWidth
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
