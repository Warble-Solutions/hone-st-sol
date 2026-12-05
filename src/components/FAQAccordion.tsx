'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="eyebrow-cyan justify-center">Common Questions</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#28c2ff] bg-[#eefaff]/25 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-display font-bold text-slate-900 text-sm sm:text-base cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="flex-1">{faq.q}</span>
                  <div
                    className={`p-2 rounded-full transition-transform duration-200 shrink-0 ${
                      isOpen
                        ? 'rotate-180 bg-[#0284c7] text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
