import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  Star,
  CheckCircle2,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { YouTubeIcon } from '@/components/SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Our Books — The Corporate Bhagavad Gita & Bhagavad Gita – A Story',
  description:
    'Explore books by Mr Prasun Kundu: "The Corporate Bhagavad Gita – Discover the Arjuna in You" and "Bhagavad Gita – A Story" (English & Hindi). 50% of proceeds support education for girls and underprivileged children.',
};

const readerReviews = [
  {
    name: 'Bilavi R Desai',
    quote:
      'Got my copy delivered yesterday and started reading it. I must say it is very engrossing. What strikes immediately is the ease with which the writer has simplified the concept of performance vs expectations vs delivery. The language is also very lucid and easy to comprehend. A true, simple and straightforward guide to life.',
  },
  {
    name: 'Ishita Shukla',
    quote:
      'I read the book recently and as a beginner in the corporate world, the book has been a great guide. It has taken the lessons from the Bhagavad Gita and very simply stated how to be the best version of ourselves. The author has simplified complex concepts into layman terms to help all. Everyone should have this book as a part of their library.',
  },
  {
    name: 'Jasveen',
    quote:
      'Got my copy delivered today and started reading it. I must say it is very engrossing and has depth with simplicity. The language is also very lucid and easy to comprehend. A true, simple and straightforward guide to life. Must read for all age groups.',
  },
  {
    name: 'Sanjeev Rana',
    quote:
      'My Mom and her mother have been avid followers of Bhagavad Gita and have been referring lots of examples from it whenever anyone faces any crisis of situation or thoughts, and Gita always has its answers ready and satisfying. With this book my faith in Gita and its further utility in my career gets further endorsed.',
  },
  {
    name: 'Hitansh',
    quote:
      'What a thought of taking insights from Gita & incorporating them in the corporate life. Your thought process & articulation is excellent. Hope to see many more such great books from you in future.',
  },
];

const barriers = [
  'The original version of Shrimad Bhagavad Gita is in Sanskrit',
  'Available translations are often written from the commentator’s perspective and may not resonate with every reader',
  'Complex commentaries and illustrations often make it difficult as an easy read for common people',
  'While each shloka is immensely profound, the joy of reading it continuously as the "Song of God" gets diminished',
];

export default function OurBooksPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            <span className="eyebrow-orange">Publications by Mr Prasun Kundu</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
              Simplifying <span className="text-[#e16922]">Shrimad Bhagavad Gita</span> for Every Household &amp; Workplace
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              <em>&ldquo;87% of households in India have a copy of the Bhagavad Gita, but less than 25% have read it and less than 2% implement it in their lives!&rdquo;</em> — Our books bridge that gap while dedicating <strong>50% of proceeds</strong> to the education of girls and underprivileged children.
            </p>
          </div>
        </div>
      </section>

      {/* Books Showcase */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Book 1 & 2: Bhagavad Gita – A Story (English & Hindi) */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex items-center justify-center gap-6 bg-slate-50 p-8 rounded-2xl border border-slate-200/70">
              <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image
                  src="/images/books/bhagavad-gita-story-en.png"
                  alt="Bhagavad Gita – A Story (English)"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image
                  src="/images/books/bhagavad-gita-story-hi.png"
                  alt="भगवद् गीता – एक कहानी स्वरूप (Hindi)"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-red-600">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                <span>50% Proceeds Sponsor Girls&rsquo; Education</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                Bhagavad Gita – A Story &amp; भगवद्‍गीता – एक कहानी स्वरूप
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                This book makes Shrimad Bhagavad Gita available as a story/song the way it is said — not deviating from the original text and faithfully translating the words of shlokas into flowing sentences. It also includes the original Sanskrit text alongside so readers can refer to the shlokas while reading the story in English or Hindi.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  यह पुस्तक भगवद्‍गीता को एक कहानी/गीत के रूप में उपलब्ध कराने का एक प्रयास है जैसा कि अर्जुन और भगवान श्रीकृष्ण के बीच का संवाद है। इस पुस्तक की बिक्री से प्राप्त आय का <strong>५०% बालिकाओं/कन्याओं और आर्थिक रूप से जरूरतमंद बच्चों की शिक्षा</strong> के अनुदान के लिए उपयोग किया जाएगा।
                </p>
              </div>

              <div className="pt-1 flex flex-wrap gap-3.5">
                <Link
                  href="/contact?program=Order%20Book%3A%20Bhagavad%20Gita%20-%20A%20Story"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Order / Enquire Copy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-display font-bold text-sm transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-600" />
                  <span>Free Chanting Companion Playlist</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Book 3: The Corporate Bhagavad Gita */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
              <span className="eyebrow-cyan">Unveiled at World Book Fair, Pragati Maidan, New Delhi</span>

              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                The Corporate Bhagavad Gita — Discover the Arjuna in You
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                An in-depth research on the <strong>Eighteenth Chapter</strong> of Shrimad Bhagavad Gita, where Bhagawan Shri Krishna very elaborately outlines the need for living life by <strong>DESIGN and not DEFAULT</strong>.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                The eighteenth chapter of Shrimad Bhagavad Gita is a summary of the first seventeen chapters — not only summarizing, but elaborating key insights hinted at earlier. Designed with practical experiences from corporate life, this book guides the Arjuna within us to emerge as a virtuous winner.
              </p>

              <div className="pt-1">
                <Link
                  href="/contact?program=Order%20Book%3A%20The%20Corporate%20Bhagavad%20Gita"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Order Individual or Bulk Corporate Copies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center bg-slate-50 p-8 rounded-2xl border border-slate-200/70">
              <div className="relative w-44 sm:w-48 aspect-[2/3] book-frame overflow-hidden bg-white">
                <Image
                  src="/images/books/corporate-bhagavad-gita.png"
                  alt="The Corporate Bhagavad Gita – Discover the Arjuna in You"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author's Words */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-slate-200">
            <div className="relative w-20 h-24 rounded-xl overflow-hidden border border-slate-200 shrink-0">
              <Image
                src={SITE_CONFIG.founders.prasun.portrait}
                alt={SITE_CONFIG.founders.prasun.name}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#e16922]">
                Author&rsquo;s Words
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                Why We Wrote These Books — Insights from 1,000+ Interactions
              </h2>
              <p className="text-xs font-semibold text-slate-500 mt-1">
                Mr Prasun Kundu, Founder — Hone ST Solutions
              </p>
            </div>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Through our interaction with more than 1,000 people on The Bhagavad Gita, while almost all respondents accepted Shrimad Bhagavad Gita as our greatest gift to the world, we examined why fewer than 2% of people practice its teachings. The four primary reasons identified were:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {barriers.map((reason, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#e16922] text-white font-display font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700">{reason}</span>
                </div>
              ))}
            </div>

            <p>
              While working on <em>Bhagavad Gita – A Story</em>, I personally enjoyed the journey immensely and must make an honest confession — <strong>I have fallen in love with Bhagavad Gita all over again.</strong> Our learning experience has been learning to read the Gita followed by learning to chant the same. Over time, the shlokas start to communicate with you and reveal meanings in line with your current stage of evolution.
            </p>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#eefaff]/60 border border-[#28c2ff]/30 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
              <span>
                With state governments such as <strong>Gujarat and Himachal Pradesh</strong> already including The Bhagavad Gita in school curricula, this book and our free YouTube chanting tutorials serve as a clear, accessible guide for students, teachers, and families alike
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Reader Reviews */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2">
          <span className="eyebrow-orange">Reader Feedback</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
            What Readers Say About Our Books
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {readerReviews.map((r) => (
            <div
              key={r.name}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 card-clean flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-200" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
              </div>
              <div className="pt-3 border-t border-slate-100 font-display font-bold text-sm text-slate-900">
                — {r.name}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
