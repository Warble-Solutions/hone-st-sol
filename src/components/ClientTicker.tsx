import React from 'react';
import Image from 'next/image';

const clientLogos = Array.from({ length: 16 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return `/images/clients/client-${num}.png`;
});

const notableEngagements = [
  'Apple Inc (West India)',
  'Adani Solar & Power',
  'Reliance Retail',
  'Ahmedabad Management Association (AMA)',
  'OLX Cash My Car',
  'Volansys',
  'OmniMD',
  'DSM B2C BusinessMANDI',
  'Tinctura Colour',
  'Nutan Nagarik Sahakari Bank',
  'MICA Ahmedabad',
  'NL Dalmia Institute',
  'GLS University',
  'Amity University',
  'IIMM Ahmedabad',
];

export default function ClientTicker() {
  return (
    <section className="py-16 bg-white border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
        <span className="eyebrow-orange justify-center">Our Clients &amp; Engagements</span>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
          Adding Value to 75+ Organizations, Corporates &amp; Academic Institutions
        </h3>
      </div>

      {/* Real Client Logos Marquee */}
      <div className="relative w-full overflow-hidden mb-8">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-4 py-2">
          {[...clientLogos, ...clientLogos].map((src, idx) => (
            <div
              key={idx}
              className="w-36 h-20 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-center justify-center p-3 shrink-0 hover:border-[#28c2ff] hover:bg-white transition-all"
            >
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`Client partner logo ${(idx % clientLogos.length) + 1}`}
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notable Organizations Pill Strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2">
        {notableEngagements.map((name) => (
          <span
            key={name}
            className="px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
