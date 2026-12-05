'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const verticals = [
  {
    id: 'gita',
    label: 'The Bhagavad Gita',
    headline: 'हर घर गीता — A Manual for Leading a Holistic Life',
    description:
      'Bhagavad Gita is a more than 5,000-year-old dialogue between "seeker" and "guru". Unlike books recommending renunciation, Shrimad Bhagavad Gita helps one enrich life by excelling in one’s field of aptitude. Organizations and individuals benefit from our signature program "Discover the Arjuna in You" and FREE Gita Chanting sessions.',
    image: '/images/curated/gita-wisdom.jpg',
    href: '/bhagavad-gita',
    cta: 'Explore Bhagavad Gita Programs',
    highlights: [
      'Signature Corporate Program — "Discover the Arjuna in You"',
      'FREE In-Person Gita Chanting at our State-of-the-Art Training Centre',
      'Dedicated Tracks for Corporates, Youth, Schools & Children',
      'Free Bhagavad Gita Chanting Tutorials on YouTube',
    ],
  },
  {
    id: 'consulting',
    label: 'Business Consulting',
    headline: 'From Start Up to Scale Up — Growth "BECAUSE" and Not "IN SPITE"',
    description:
      'Professional approach, systems, and processes are essential to scale up businesses. We mentor startups, SMEs, and enterprises (INR 50 Cr. to INR 500 Cr. turnover) across industries by reviewing processes — not people — to ensure movement in the right direction.',
    image: '/images/curated/business-strategy.jpg',
    href: '/business-consulting',
    cta: 'Explore Business Consulting',
    highlights: [
      'Strategic Planning grounded in market & research data',
      'Marketing, Brand Intent & Last-Mile RTM / GTM Execution',
      'Operations Excellence & Organizational Development',
      'People Development & Strong Succession Planning',
    ],
  },
  {
    id: 'training',
    label: 'Corporate Trainings',
    headline: 'Experiential Learning Built on Training Need Identification (TNI)',
    description:
      'More than 75 organizations have benefitted from our customized programs based on Training Need Identification (TNI). Our faculties bring 100+ years of corporate experience, connecting with participants at both the theory and practical level — on-site or at our Ahmedabad Training Centre.',
    image: '/images/gallery/workshop-4.jpeg',
    href: '/corporate-training',
    cta: 'Explore Corporate Trainings',
    highlights: [
      'Trainings based on the Bhagavad Gita ("Discover the Arjuna in You")',
      'Sales & Marketing Mastery for Middle Management, Startups & SMEs',
      'Behavioural, Soft Skills, Negotiation & Leadership Communication',
      'Public Speaking (All Age Groups) & Individual Upskilling Certifications',
    ],
  },
  {
    id: 'books',
    label: 'Our Books & CSR',
    headline: 'Simplifying the Gita — 50% Proceeds for Girls’ Education',
    description:
      'Authored by Founder Mr. Prasun Kundu, "The Corporate Bhagavad Gita – Discover the Arjuna in You" (research on Chapter 18) and "Bhagavad Gita – A Story" (English & Hindi) make timeless teachings easy to read, imbibe, and practice in daily life.',
    image: '/images/books/corporate-bhagavad-gita.png',
    href: '/our-books',
    cta: 'Explore Our Books',
    isBookShowcase: true,
    highlights: [
      'The Corporate Bhagavad Gita — Living Life by DESIGN, Not DEFAULT',
      'Bhagavad Gita – A Story & भगवद्‍गीता – एक कहानी स्वरूप',
      '50% of Book Proceeds Sponsor Girl Child & Underprivileged Education',
    ],
  },
];

export default function ServicesGrid() {
  const [active, setActive] = useState('gita');
  const current = verticals.find((v) => v.id === active)!;

  return (
    <section id="services" className="py-20 bg-white relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl mb-10 space-y-3">
          <span className="eyebrow-orange">Our Business Verticals</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
            Providing a <span className="text-[#e16922]">One Stop Solution</span> to Organizations &amp; Individuals
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Harmonizing Opportunities to Enhance productivity by Nurturing Synergies to Transform organizations and Individuals.
          </p>
        </div>

        {/* Vertical Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {verticals.map((v) => (
            <button
              key={v.id}
              onClick={() => setActive(v.id)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                active === v.id
                  ? 'bg-[#e16922] text-white border-[#e16922] shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Active Vertical Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-50/70 shadow-xs">
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] w-full overflow-hidden bg-slate-100 flex items-center justify-center">
            {current.isBookShowcase ? (
              <div className="w-full h-full bg-gradient-to-br from-[#fef4ee] via-white to-[#eefaff] p-8 flex items-center justify-center gap-5">
                <div className="relative w-32 sm:w-36 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/corporate-bhagavad-gita.png"
                    alt="The Corporate Bhagavad Gita"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <div className="relative w-32 sm:w-36 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/bhagavad-gita-story-en.png"
                    alt="Bhagavad Gita – A Story"
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={current.image}
                alt={current.label}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            )}
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#e16922] mb-2">
              {current.label}
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-snug mb-4">
              {current.headline}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {current.description}
            </p>

            <ul className="space-y-2.5 mb-8">
              {current.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <Link
              href={current.href}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#e16922] hover:bg-[#d05a18] rounded-full transition-colors shadow-xs w-fit"
            >
              <span>{current.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
