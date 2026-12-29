import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Monitor, Users, Wifi, Mic, CheckCircle2, MapPin } from 'lucide-react';
import CinematicBanner from '@/components/CinematicBanner';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'State-of-the-Art Training Centre in Ahmedabad',
  description:
    'Book Hone ST Solutions Training Centre at Titanium Business Park, Makarba, Ahmedabad. Includes a 75" Smart Board, 25+ ergonomic chairs, and podcast/video acoustics, available hourly to full day.',
};

const centrePhotos = [
  { src: '/images/centre/centre-1.png', label: '75" Interactive HD Smart Board & Main Classroom' },
  { src: '/images/centre/centre-2.png', label: '25+ Ergonomic Writing-Pad Chairs & Shloka Wall' },
  { src: '/images/centre/centre-4.png', label: 'Wall of Fame & Acoustic Wood Interiors' },
  { src: '/images/centre/centre-7.png', label: 'Interactive Group Discussion & Seminar Setup' },
  { src: '/images/gallery/live-session-02.jpg', label: 'Corporate Batch Seated at Our Makarba Hall' },
  { src: '/images/centre/centre-3.png', label: 'Visiting Advisory Seminar Hosted at the Centre' },
  { src: '/images/centre/centre-6.png', label: 'Investor Education Session on the 75" Smart Board' },
  { src: '/images/centre/centre-8.png', label: 'External Financial Literacy Batch Venue Booking' },
];

const eventTypes = [
  'Corporate Training',
  'Workshops & Skill India',
  'Business / Sales Reviews',
  'Month-End Meetings',
  'Panel Discussions',
  'Podcasts & Interviews',
  'Video & Reels Shoots',
  'Product Launches',
  'Investor Education Programs',
];

const eventCards = [
  {
    title: 'Workshops & Training Batches',
    desc: 'Comfortable seating with attached writing pads, a 75" Smart Board, and whiteboard support for skill classes and certification batches',
  },
  {
    title: 'Corporate Meetings & Reviews',
    desc: 'Clean, air-conditioned hall setup for monthly business reviews, client presentations, and management offsites',
  },
  {
    title: 'Hourly, Half-Day & Full-Day Bookings',
    desc: 'Flexible booking durations with reception support, clean washrooms, drinking water, and power backup',
  },
  {
    title: 'Video Shoots & Podcast Recording',
    desc: 'Quiet, well-lit interiors suited for founder interviews, educational videos, social reels, and podcasts',
  },
];

export default function TrainingCenterPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Full-Bleed Cinematic Banner */}
      <CinematicBanner
        image="/images/centre/centre-1.png"
        imageAlt="Hone ST Solutions Training Centre in Ahmedabad"
        label="Makarba · Ahmedabad"
        labelColor="orange"
        titlePrefix="Ahmedabad"
        titleHighlight="Training Centre"
        highlightColor="orange"
        subtitle="75-inch Smart Board, 25+ ergonomic seating, fast Wi-Fi, and podcast-ready acoustics"
        ctaType="anchor"
        ctaLabel="Book the Venue"
        ctaHref="#book-centre"
      />

      {/* 8-Photo Venue Showcase */}
      <section className="py-18 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {centrePhotos.map((photo) => (
            <div key={photo.src} className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xs group">
              <Image
                src={photo.src}
                alt={photo.label}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-4">
                <p className="text-xs font-bold text-white leading-snug">{photo.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Features & Amenities */}
        <div className="space-y-6">
          <h2 className="text-3xl font-display font-black text-slate-950 text-center">
            Features &amp; Amenities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-2xs">
              <Monitor className="w-7 h-7 text-[#e16922]" />
              <h3 className="text-lg font-display font-bold text-slate-950">75&Prime; Smart Board</h3>
              <p className="text-xs sm:text-sm text-slate-600">Interactive HD display for presentations, teaching, and video</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-2xs">
              <Users className="w-7 h-7 text-[#0284c7]" />
              <h3 className="text-lg font-display font-bold text-slate-950">25+ Ergonomic Chairs</h3>
              <p className="text-xs sm:text-sm text-slate-600">Comfortable seating with fold-out writing pads</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-2xs">
              <Wifi className="w-7 h-7 text-[#e16922]" />
              <h3 className="text-lg font-display font-bold text-slate-950">High-Speed WiFi</h3>
              <p className="text-xs sm:text-sm text-slate-600">Dependable internet for hybrid sessions and live streaming</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-2xs">
              <Mic className="w-7 h-7 text-[#0284c7]" />
              <h3 className="text-lg font-display font-bold text-slate-950">Video &amp; Podcast Ready</h3>
              <p className="text-xs sm:text-sm text-slate-600">Well-lit, quiet room for reels, shoots, and interviews</p>
            </div>
          </div>
        </div>

        {/* Types of Events */}
        <div className="space-y-6">
          <h2 className="text-3xl font-display font-black text-slate-950 text-center">
            Types of Events Hosted Here
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventCards.map((ev) => (
              <div key={ev.title} className="p-7 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-2xs">
                <h3 className="text-xl font-display font-bold text-slate-950">{ev.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ev.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form for Venue Bookings (5/7 Visual Split) */}
      <section id="book-centre" className="py-18 bg-white border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-sm">
              <Image
                src="/images/centre/centre-4.png"
                alt="Hone ST Solutions Ahmedabad Training Centre Interior"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white space-y-3">
                <span className="text-xs font-display font-extrabold uppercase tracking-wider text-[#ff8c42] block">
                  Hourly, Half-Day &amp; Full-Day Slots
                </span>
                <h3 className="text-2xl font-display font-black leading-snug">
                  Ready-to-Run Corporate &amp; Creator Hall in Makarba
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#28c2ff] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.fullAddress}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-slate-50 border border-slate-200/90 p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <span className="eyebrow-orange">Venue Booking</span>
                <h2 className="text-3xl font-display font-black text-slate-950">
                  Contact for Training Centre Bookings
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Share preferred dates, group size, and session format for quick availability confirmation
                </p>
              </div>

              <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form...</div>}>
                <ContactForm defaultSubject="Training Centre Booking" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
