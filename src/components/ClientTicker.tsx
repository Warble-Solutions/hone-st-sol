import React from 'react';
import Image from 'next/image';

const clientLogos = Array.from({ length: 29 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return `/images/clients/client-${num}.png`;
});

export default function ClientTicker({ heading = 'Our Clients & Engagements' }: { heading?: string }) {
  return (
    <section className="py-16 bg-white border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
        <span className="eyebrow-orange justify-center">{heading}</span>
        <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
          Trusted by 75+ Organizations &amp; Institutions
        </h2>
      </div>

      {/* Pure Visual Enlarged Client Logos Marquee */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center gap-6 py-3">
          {[...clientLogos, ...clientLogos].map((src, idx) => (
            <div
              key={idx}
              className="w-52 h-40 sm:w-64 sm:h-48 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center p-2 overflow-hidden shrink-0 hover:border-[#28c2ff] hover:shadow-md transition-all"
            >
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`Client partner logo ${(idx % clientLogos.length) + 1}`}
                  fill
                  sizes="(max-width: 640px) 208px, 256px"
                  className="object-contain scale-125"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
