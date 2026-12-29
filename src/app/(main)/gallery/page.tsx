'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import CinematicBanner from '@/components/CinematicBanner';

interface GalleryItem {
  src: string;
  caption: string;
  category: 'Training Centre' | 'Corporate Workshops' | 'Bhagavad Gita';
}

const galleryItems: GalleryItem[] = [
  { src: '/images/gallery/live-session-06.jpg', caption: 'Mr Prasun Kundu teaching Chapter 1 shlokas on the Smart Board', category: 'Bhagavad Gita' },
  { src: '/images/gallery/live-session-07.jpg', caption: 'Children and adults reading Shrimad Bhagavad Gita at our Makarba Centre', category: 'Bhagavad Gita' },
  { src: '/images/gallery/children-gita-batch.jpg', caption: 'Sunday Gita Chanting batch for children and youth with the founders', category: 'Bhagavad Gita' },
  { src: '/images/gallery/gita-auditorium-audience.jpg', caption: 'Families and young learners attending an auditorium Bhagavad Gita session', category: 'Bhagavad Gita' },
  { src: '/images/gallery/workshop-5.jpeg', caption: 'Interactive school assembly Bhagavad Gita session led by Mr Prasun Kundu', category: 'Bhagavad Gita' },
  { src: '/images/gallery/arjuna-gunas-whiteboard.jpg', caption: 'Discover the Arjuna in You session covering the three Gunas at the whiteboard', category: 'Bhagavad Gita' },
  { src: '/images/gallery/live-session-10.jpg', caption: 'Corporate leadership workshop with the OmniMD team', category: 'Corporate Workshops' },
  { src: '/images/gallery/live-session-12.jpg', caption: 'Interactive discussion during an on-site OmniMD session', category: 'Corporate Workshops' },
  { src: '/images/gallery/omnimd-interactive-qa.jpg', caption: 'Q&A during a corporate leadership and ownership workshop', category: 'Corporate Workshops' },
  { src: '/images/gallery/ama-certificate-handover.jpg', caption: 'Certificate handover at AMA Sales and Marketing Certification batch', category: 'Corporate Workshops' },
  { src: '/images/gallery/ama-campus-cohort.jpg', caption: 'Campus and youth upskilling cohort at Ahmedabad Management Association', category: 'Corporate Workshops' },
  { src: '/images/gallery/nutan-bank-cohort.jpg', caption: 'Leadership training cohort at Nutan Nagarik Sahakari Bank', category: 'Corporate Workshops' },
  { src: '/images/gallery/reliance-workshop-cohort.jpg', caption: 'Corporate workshop cohort with Mr Prasun Kundu and Mrs Sandhya Kundu', category: 'Corporate Workshops' },
  { src: '/images/gallery/live-session-02.jpg', caption: 'Professionals attending an interactive workshop in Makarba', category: 'Corporate Workshops' },
  { src: '/images/centre/centre-1.jpg', caption: '75" Interactive Smart Board and classroom seating at Titanium Business Park', category: 'Training Centre' },
  { src: '/images/centre/centre-2.jpg', caption: '25+ ergonomic writing-pad chairs and Sanskrit Shloka wall', category: 'Training Centre' },
  { src: '/images/centre/centre-4.jpg', caption: 'Wall of Fame and acoustic wood-slat interiors', category: 'Training Centre' },
  { src: '/images/centre/centre-7.jpg', caption: 'Bright, air-conditioned seminar setup for corporate batches', category: 'Training Centre' },
];

const filters = ['All', 'Bhagavad Gita', 'Corporate Workshops', 'Training Centre'] as const;

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const visible =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <CinematicBanner
        image="/images/gallery/live-session-10.jpg"
        imageAlt="Hone ST Solutions Sessions and Training Centre Gallery"
        label="Real Sessions & Spaces"
        labelColor="orange"
        titlePrefix="Photo"
        titleHighlight="Gallery"
        highlightColor="orange"
        subtitle="Inside our Bhagavad Gita sessions, corporate workshops, and Ahmedabad Training Centre"
      />

      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap gap-2.5">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                  activeFilter === f
                    ? 'bg-action-orange text-white border-[#e16922]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightbox(item)}
              className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xs group cursor-pointer text-left"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-white/95 text-[12px] font-bold text-ink-orange">
                {item.category}
              </span>
              <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="relative w-full max-w-5xl space-y-4">
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-display font-bold">{lightbox.caption}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Close image"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black">
              <Image
                src={lightbox.src}
                alt={lightbox.caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
