import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  Star,
  ArrowRight,
  ExternalLink,
  Quote,
} from 'lucide-react';
import { YouTubeIcon } from '@/components/SocialIcons';
import CinematicBanner from '@/components/CinematicBanner';
import { SITE_CONFIG } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Our Books | Bhagavad Gita – A Story & The Corporate Bhagavad Gita',
  description:
    'Explore books by Mr Prasun Kundu: "Bhagavad Gita – A Story" (English & Hindi) and "The Corporate Bhagavad Gita – Discover the Arjuna in You" (1st & 2nd Editions). 50% of proceeds support education for girls and underprivileged children.',
  path: '/our-books',
});

const readerReviews = [
  {
    name: 'Bilavi R Desai',
    quote:
      'Very engaging. It explains performance, expectations, and delivery in plain, easy language. A genuine guide to everyday life.',
  },
  {
    name: 'Ishita Shukla',
    quote:
      'As someone starting out in the corporate world, this book has been a practical guide that puts Gita lessons into clear, everyday terms.',
  },
  {
    name: 'Jasveen',
    quote:
      'Deep yet simple to read. Easy to follow and worth reading across all age groups.',
  },
  {
    name: 'Sanjeev Rana',
    quote:
      'Shows the everyday value of Shrimad Bhagavad Gita in career decisions and in working through tough situations.',
  },
  {
    name: 'Hitansh',
    quote:
      'Thoughtful effort bringing insights from the Gita straight into modern work life.',
  },
];

const researchStats = [
  { num: '87%', label: 'Indian Households Own a Copy', color: '#0284c7' },
  { num: '<25%', label: 'Have Read the Text', color: '#e16922' },
  { num: '<2%', label: 'Apply It in Daily Life', color: '#0f172a' },
];

const barriers = [
  'Original verses are in Sanskrit',
  'Many translations add heavy personal opinion',
  'Long commentaries can feel intimidating',
  'Hard to read straight through like a story',
];

const bookMoments = [
  {
    src: '/images/books/launch-ama-stage.jpg',
    caption: 'Stage presentation of The Corporate Bhagavad Gita at Ahmedabad Management Association (AMA)',
  },
  {
    src: '/images/books/launch-adani-cohort.jpg',
    caption: 'Adani corporate participants holding their copies alongside Mr Prasun Kundu and Mrs Sandhya Kundu',
  },
  {
    src: '/images/books/launch-ama-presentation.jpg',
    caption: 'AMA workshop participant receiving The Corporate Bhagavad Gita and programme certificate',
  },
  {
    src: '/images/books/launch-prasad-group.jpg',
    caption: 'Presenting The Corporate Bhagavad Gita to leadership at Prasad Group Sales Meet',
  },
];

export default function OurBooksPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Full-Bleed Cinematic Banner */}
      <CinematicBanner
        image="/images/gallery/workshop-5.jpeg"
        imageAlt="Hone ST Solutions published Bhagavad Gita books"
        label="Our Books"
        labelColor="orange"
        titlePrefix="Books on"
        titleHighlight="Everyday Wisdom"
        highlightColor="orange"
        subtitle="50% of all book proceeds fund education for girls and underprivileged children"
        ctaType="link"
        ctaLabel="Order a Copy"
        ctaHref="/contact?program=Order%20Book%3A%20Bhagavad%20Gita%20-%20A%20Story"
      />

      {/* Book Covers Showcase */}
      <section className="bg-white border-b border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Bhagavad Gita – A Story &amp; <span className="text-ink-orange">एक कहानी स्वरूप</span>
              </h2>

              <p className="text-base text-slate-600 leading-relaxed">
                A faithful word-for-word translation written as a natural story in English and Hindi alongside the original Sanskrit verses.
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200/70 text-xs sm:text-sm font-bold text-red-700">
                <Heart className="w-4 h-4 fill-red-500 text-red-500 shrink-0" />
                <span>50% of proceeds go toward girls&rsquo; &amp; underprivileged education</span>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  href="/contact?program=Order%20Book%3A%20Bhagavad%20Gita%20-%20A%20Story"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Order a Copy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-display font-bold text-sm transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-600" />
                  <span>Chanting Tutorials</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center gap-7 bg-slate-50 p-8 sm:p-10 rounded-2xl border border-slate-200/70">
              <div className="relative w-36 sm:w-44 aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image
                  src="/images/books/bhagavad-gita-story-en.png"
                  alt="Bhagavad Gita – A Story (English)"
                  fill
                  preload
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-36 sm:w-44 aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image
                  src="/images/books/bhagavad-gita-story-hi.png"
                  alt="भगवद् गीता – एक कहानी स्वरूप (Hindi)"
                  fill
                  preload
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Author's Words */}
      <section className="py-18 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-white p-7 sm:p-9 rounded-2xl border border-slate-200/90 shadow-2xs">
          <div className="flex items-center gap-5">
            <div className="relative w-20 h-24 rounded-xl overflow-hidden border border-slate-200 shrink-0">
              <Image src={SITE_CONFIG.founders.prasun.portrait} alt="Prasun Kundu" fill sizes="80px" className="object-cover object-top" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-ink-orange">Author&rsquo;s Note</span>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">Prasun Kundu</h2>
              <p className="text-xs font-semibold text-slate-500">Founder &bull; Findings from 1,000+ conversations</p>
            </div>
          </div>
          <blockquote className="text-sm sm:text-base italic font-medium text-slate-700 border-l-4 border-[#e16922] pl-4 max-w-md">
            &ldquo;While working on this book, I have fallen in love with Bhagavad Gita all over again.&rdquo;
          </blockquote>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {researchStats.map((stat) => (
            <div key={stat.label} className="p-7 rounded-2xl bg-white border border-slate-200/90 text-center space-y-2 shadow-2xs">
              <div className="text-4xl sm:text-5xl font-display font-black" style={{ color: stat.color }}>
                {stat.num}
              </div>
              <div className="text-sm font-bold text-slate-700">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {barriers.map((reason) => (
            <div key={reason} className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center">
              <p className="text-sm font-bold text-slate-800 leading-snug">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. The Corporate Bhagavad Gita (First & Second Editions) + Reader Reviews */}
      <section className="py-18 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Corporate Gita First Edition */}
            <div className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-7 sm:p-8 flex flex-col sm:flex-row items-center gap-7">
              <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white shrink-0">
                <Image
                  src="/images/books/corporate-bhagavad-gita.png"
                  alt="The Corporate Bhagavad Gita First Edition"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3.5 text-center sm:text-left">
                <span className="eyebrow-cyan justify-center sm:justify-start">First Edition &bull; Chapter 18 Study</span>
                <h2 className="text-2xl font-display font-black text-slate-950 tracking-tight leading-snug">
                  The Corporate Bhagavad Gita – First Edition
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <em>Discover the Arjuna in You</em>. Unveiled at the World Book Fair in New Delhi, exploring Chapter 18 to help professionals live by <strong>DESIGN, not DEFAULT</strong>.
                </p>
                <div className="pt-1">
                  <Link
                    href="/contact?program=Order%20Book%3A%20The%20Corporate%20Bhagavad%20Gita%20First%20Edition"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-action-cyan hover:bg-[#0369a1] text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Order First Edition</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Corporate Gita Second Edition (New Release) */}
            <div className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-7 sm:p-8 flex flex-col sm:flex-row items-center gap-7">
              <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white shrink-0">
                <Image
                  src="/images/books/corporate-bhagavad-gita-2nd-edition.jpg"
                  alt="The Corporate Bhagavad Gita Second Edition by Prasun Kundu"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3.5 text-center sm:text-left">
                <span className="eyebrow-orange justify-center sm:justify-start">New Release &bull; Second Edition</span>
                <h2 className="text-2xl font-display font-black text-slate-950 tracking-tight leading-snug">
                  The Corporate Bhagavad Gita – Second Edition
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  <em>Discover the Arjuna in You</em> (288 pages, Savitri Publications). The newly released Second Edition connecting Gita lessons with modern leadership, ethics, collaboration, and workplace performance.
                </p>
                <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-2.5">
                  <a
                    href="https://www.amazon.in/Corporate-Bhagavad-Prasun-Kundu-Second/dp/8168596676"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Buy on Amazon</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/contact?program=Order%20Book%3A%20The%20Corporate%20Bhagavad%20Gita%20Second%20Edition"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-display font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Order Direct</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {readerReviews.map((r) => (
              <div key={r.name} className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-slate-300" />
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
                </div>
                <div className="pt-3 border-t border-slate-200/70 font-display font-bold text-xs text-slate-900">
                  {r.name}
                </div>
              </div>
            ))}
          </div>

          {/* 4. Real Book Presentations & Reader Cohorts */}
          <div className="pt-6 space-y-6">
            <div className="space-y-2">
              <span className="eyebrow-orange">In Readers&rsquo; Hands</span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950 tracking-tight">
                Book Launches &amp; Corporate Reader Cohorts
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {bookMoments.map((m) => (
                <div
                  key={m.src}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-2xs group"
                >
                  <Image
                    src={m.src}
                    alt={m.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-4">
                    <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                      {m.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
