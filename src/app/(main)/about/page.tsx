import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Users,
  Award,
  Heart,
} from 'lucide-react';
import {
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
} from '@/components/SocialIcons';
import CinematicBanner from '@/components/CinematicBanner';
import { VisionMissionSection, OurValuesSection } from '@/components/HonestBlueprintSection';
import ClientTicker from '@/components/ClientTicker';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us & Founders',
  description:
    'Learn about Hone ST Solutions, founded in 2018 in Ahmedabad by Mr Prasun Kundu and Mrs Sandhya Kundu, serving 75+ organizations and 25,000+ individuals.',
  path: '/about',
});

const journeyMilestones = [
  { period: '2018', title: 'Started in Ahmedabad & First Apple Inc Workshops' },
  { period: '2019', title: 'World Book Fair Launch, AMA Seminar & Reliance / Adani Sessions' },
  { period: '2020 – 2021', title: 'Gita Chanting Batches, MICA, Amity, OLX & Volansys' },
  { period: '2022 – 2023', title: '15+ AMA Batches, Chinmaya Mission & Bhagavad Gita – A Story' },
  { period: 'Present', title: 'State-of-the-Art Training Centre at Titanium Business Park' },
];

export default function AboutUsPage() {
  const digitalUrl = getDigitalSiteUrl('/');

  const stats = [
    { icon: Building2, value: '75+', label: 'Organizations', color: '#e16922' },
    { icon: Users, value: '25,000+', label: 'Individuals', color: '#0284c7' },
    { icon: Award, value: '100+ Yrs', label: 'Faculty Experience', color: '#e16922' },
    { icon: Heart, value: '50%', label: 'Book Proceeds to Education', color: '#0284c7' },
  ];

  const verticals = [
    {
      title: 'The Bhagavad Gita',
      summary: '"Discover the Arjuna in You" & FREE Gita Chanting',
      image: '/images/gallery/live-session-06.jpg',
      href: '/bhagavad-gita',
      external: false,
    },
    {
      title: 'Corporate Trainings',
      summary: 'Customized TNI workshops & Ahmedabad Training Centre',
      image: '/images/gallery/live-session-12.jpg',
      href: '/corporate-training',
      external: false,
    },
    {
      title: 'Business Consulting',
      summary: 'Start Up to Scale Up: systems, SOPs & RTM/GTM execution',
      image: '/images/digital-work/case-b2b-boardroom.jpg',
      href: '/business-consulting',
      external: false,
    },
    {
      title: 'Digital Solutions',
      summary: 'AI Automation, SEO/AEO/GEO, Web & Software, and Interactive LMS Courses',
      image: '/images/digital-work/digital-hero-studio.jpg',
      href: digitalUrl,
      external: false,
    },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Full-Bleed Cinematic Banner */}
      <CinematicBanner
        image="/images/centre/centre-4.jpg"
        imageAlt="Hone ST Solutions Training Centre and Wall of Fame"
        label="Founded 2018 · Ahmedabad"
        labelColor="orange"
        titlePrefix="What Mind Can Conceive,"
        titleHighlight="Man Can Achieve"
        highlightColor="orange"
        subtitle="Serving organizations and individuals across Consulting, Training, Bhagavad Gita, and Digital Solutions"
      />

      {/* Compact Stats Strip */}
      <section className="bg-white border-b border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="p-3.5 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 sm:gap-4 min-w-0"
                >
                  <div
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: s.color }}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg sm:text-3xl font-display font-black text-slate-950 leading-none tabular-nums">
                      {s.value}
                    </div>
                    <div className="text-[12px] sm:text-xs font-semibold text-slate-500 mt-1 leading-tight">
                      {s.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Business Verticals & Books */}
      <section className="py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <span className="eyebrow-cyan">What We Do</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Our Business Verticals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {verticals.map((v) => {
            const inner = (
              <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={v.image}
                  alt={v.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white space-y-1.5">
                  <h3 className="text-lg font-display font-black">{v.title}</h3>
                  <p className="text-xs text-slate-200">{v.summary}</p>
                  <span className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-[#28c2ff]">
                    <span>Explore</span>
                    {v.external ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </div>
            );

            return v.external ? (
              <a key={v.title} href={v.href} className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg transition-all group block">
                {inner}
              </a>
            ) : (
              <Link key={v.title} href={v.href} className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg transition-all group block">
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Our Books Callout */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-10 shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-600">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" /> 50% Proceeds Support Girls&rsquo; Education
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                Our 4 Books
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                <em>Bhagavad Gita – A Story</em> (English and Hindi) plus the First Edition and newly released Second Edition of <em>The Corporate Bhagavad Gita</em> make the Gita approachable for readers of every age.
              </p>
              <Link
                href="/our-books"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-action-orange hover:bg-action-orange-hover text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Explore All 4 Books</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200/70">
              <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image src="/images/books/bhagavad-gita-story-en.png" alt="Bhagavad Gita – A Story" fill sizes="130px" className="object-cover" />
              </div>
              <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image src="/images/books/bhagavad-gita-story-hi.png" alt="भगवद् गीता – एक कहानी स्वरूप" fill sizes="130px" className="object-cover" />
              </div>
              <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image src="/images/books/corporate-bhagavad-gita.png" alt="The Corporate Bhagavad Gita First Edition" fill sizes="130px" className="object-cover" />
              </div>
              <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image src="/images/books/corporate-bhagavad-gita-2nd-edition.jpg" alt="The Corporate Bhagavad Gita Second Edition" fill sizes="130px" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Live Site Vision & Mission + Our Values Graphics */}
      <VisionMissionSection />
      <OurValuesSection />

      {/* 4. Founders */}
      <section id="founders" className="py-18 bg-slate-50/70 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 space-y-2">
            <span className="eyebrow-orange">Leadership</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Founders
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Prasun Kundu */}
            <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[280px] bg-slate-100">
                <Image
                  src={SITE_CONFIG.founders.prasun.portrait}
                  alt="Prasun Kundu"
                  fill
                  sizes="(max-width: 640px) 100vw, 260px"
                  className="object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-[12px] font-extrabold uppercase px-3 py-1 rounded-full bg-[#fef4ee] text-ink-orange inline-block">
                    Founder
                  </span>
                  <h3 className="text-2xl font-display font-black text-slate-950">Prasun Kundu</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Over 27 years in corporate sales and leadership, author of 4 books, and Bhagavad Gita teacher trained at Chinmaya Mission, Ahmedabad.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Nestlé India (12 Yrs)', 'Reliance Retail', 'Idea Cellular', 'McCormick', 'Author & Coach'].map((c) => (
                      <span key={c} className="px-2.5 py-1 rounded-md bg-slate-100 text-[12px] font-semibold text-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                  <a href={SITE_CONFIG.founders.prasun.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-action-cyan hover:text-white transition-colors" aria-label="Facebook"><FacebookIcon className="w-4 h-4" /></a>
                  <a href={SITE_CONFIG.founders.prasun.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Instagram"><InstagramIcon className="w-4 h-4" /></a>
                  <a href={SITE_CONFIG.founders.prasun.linkedin} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-action-orange hover:text-white transition-colors" aria-label="LinkedIn"><LinkedInIcon className="w-4 h-4" /></a>
                </div>
              </div>
            </div>

            {/* Sandhya Kundu */}
            <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[280px] bg-slate-100">
                <Image
                  src={SITE_CONFIG.founders.sandhya.portrait}
                  alt="Sandhya Kundu"
                  fill
                  sizes="(max-width: 640px) 100vw, 260px"
                  className="object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-[12px] font-extrabold uppercase px-3 py-1 rounded-full bg-[#eefaff] text-ink-cyan inline-block">
                    Co-founder
                  </span>
                  <h3 className="text-2xl font-display font-black text-slate-950">Sandhya Kundu</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Former corporate sales and life-sciences leader, Gita Chanting teacher for adults and children, and Certified IELTS Trainer.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Applied Biosystems', 'Life Technologies', 'Tulip Software', 'Sora Global', 'IELTS Trainer'].map((c) => (
                      <span key={c} className="px-2.5 py-1 rounded-md bg-slate-100 text-[12px] font-semibold text-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                  <a href={SITE_CONFIG.founders.sandhya.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-action-cyan hover:text-white transition-colors" aria-label="Facebook"><FacebookIcon className="w-4 h-4" /></a>
                  <a href={SITE_CONFIG.founders.sandhya.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Instagram"><InstagramIcon className="w-4 h-4" /></a>
                  <a href={SITE_CONFIG.founders.sandhya.linkedin} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-action-cyan hover:text-white transition-colors" aria-label="LinkedIn"><LinkedInIcon className="w-4 h-4" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Milestones */}
      <section id="journey" className="py-18 bg-white border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <span className="eyebrow-cyan">Our Journey</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Milestones Since 2018
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {journeyMilestones.map((m) => (
              <div key={m.period} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-xs font-display font-black uppercase tracking-wider text-ink-orange">
                  {m.period}
                </span>
                <h3 className="text-sm font-display font-bold text-slate-900 leading-snug">
                  {m.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Clients */}
      <ClientTicker heading="Our Clients" />
    </div>
  );
}
