'use client';

import React, { useState } from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';

interface FAQ {
  q: string;
  a: string;
}

interface Props {
  faqs: FAQ[];
  title?: string;
  subtitle?: string;
}

export default function FAQAccordion({
  faqs,
  title = 'Frequently Asked Questions',
  subtitle = 'Key details regarding our programs, consulting approach, and engagements',
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = faqs[activeIndex] ?? faqs[0];

  if (!active) return null;

  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="eyebrow-cyan justify-center">Common Questions</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">{subtitle}</p>
        </div>

        {/* Zero-Shift Master-Detail FAQ Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            role="tablist"
            aria-label={title}
            className="lg:col-span-6 space-y-2.5"
          >
            {faqs.map((faq, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={faq.q}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full p-5 rounded-2xl border text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base cursor-pointer transition-[background-color,border-color,color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] ${
                    isSelected
                      ? 'border-[#0284c7] bg-[#eefaff]/50 text-slate-950 shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <span className="flex-1 leading-snug">{faq.q}</span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-[transform,color] duration-150 ${
                      isSelected
                        ? 'text-[#0284c7] translate-x-0.5'
                        : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Fixed-Track Stacked Answer Panel (Mathematically Guaranteed 0px Shift at All Widths) */}
          <div
            role="tabpanel"
            className="lg:col-span-6 rounded-3xl bg-slate-50 border border-slate-200/90 p-7 sm:p-9 flex flex-col justify-between gap-6"
          >
            <div className="grid grid-cols-1 min-w-0">
              {faqs.map((faq, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <div
                    key={faq.q}
                    aria-hidden={!isSelected}
                    className={`col-start-1 row-start-1 min-w-0 space-y-4 transition-opacity duration-200 ${
                      isSelected
                        ? 'opacity-100 visible'
                        : 'opacity-0 invisible pointer-events-none select-none'
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#0284c7]">
                      <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Answer</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-slate-950 leading-snug">
                      {faq.q}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-500">
              Select another question for quick answers
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
