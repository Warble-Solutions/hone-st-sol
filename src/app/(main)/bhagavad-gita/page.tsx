import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Users,
  Heart,
  BookOpen,
  Play,
  Compass,
  Award,
  Sparkles,
} from 'lucide-react';
import { YouTubeIcon } from '@/components/SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'The Bhagavad Gita Programs & Chanting',
  description:
    'हर घर गीता — Simplify reading and chanting Shrimad Bhagavad Gita. Explore "Discover the Arjuna in You", FREE Gita Chanting sessions for Adults & Children, and Chanting Tutorials.',
};

const missionTracks = [
  'Corporate trainings based on Bhagavad Gita ("Discover the Arjuna in You")',
  'Bhagavad Gita for Children below 18',
  'Bhagavad Gita for Youth',
  'Bhagavad Gita Chanting Tutorials (In-Person & YouTube)',
  'Bhagavad Gita for Schools',
  'Bhagavad Gita for Colleges',
];

const chantingBenefits = [
  'Sharpens the intellect',
  'Keeps the mind alert',
  'Helps in healing',
  'Manages stress',
  'Lowers blood pressure',
  'Reduces high cholesterol levels',
  'Normalizes heart rate',
  'Energizes the brain',
  'Creates positive vibes',
];

const chantingCoverage = [
  'Rules of Bhagavad Gita Chanting',
  'Science behind Shloka Chanting & Sound Energy',
  'Construct of Shlokas (700 Shlokas; 574 narrated by Bhagawan Shri Krishna)',
  'How to break the shloka logically for easy pronunciation',
  'Making chanting interesting and fun for students & participants',
];

const gitaWorkshops = [
  {
    num: '01',
    icon: Compass,
    title: 'Discover the Arjuna in You',
    tag: 'Corporate Flagship Program',
    duration: 'Half-Day / 1–2 Day Corporate Workshop',
    audience: 'Corporate Leadership, Middle Management & Teams',
    desc: 'Addresses real workplace challenges around Ownership, Leadership, Communication, Values, Speed, and Execution using insights from Chapter 18 of Shrimad Bhagavad Gita.',
    takeaways: [
      'Live and lead by DESIGN rather than DEFAULT',
      'Focus on process excellence without fear of failure',
      'Build emotional equipoise under corporate pressure',
    ],
  },
  {
    num: '02',
    icon: Award,
    title: 'Leadership & Ownership from The Bhagavad Gita',
    tag: 'Interactive 3-Hour Seminar',
    duration: '3 Hours • Interactive with AVs',
    audience: 'Employers, First-Time, Middle & Senior Managers, Entrepreneurs',
    desc: 'Highlights the battle between senses and intellect — developing Highly Engaged Individuals (HEI) who prioritize effectively, take accountability, and sustain team focus.',
    takeaways: [
      'Understand prioritization and single-minded focus',
      'Assign accountability to the right place and person',
      'Translate individual productivity into organizational growth',
    ],
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Nuances of The Bhagavad Gita Chanting',
    tag: 'Foundational Sanskrit Workshop',
    duration: '2 Hours • Practical Chanting Lab',
    audience: 'Students, Professionals, Home Makers & Teachers',
    desc: 'Introduces the science, rules, and logical construct of Sanskrit shlokas so anyone — even without prior Sanskrit background — can read, chant, and enjoy engaging with the Gita.',
    takeaways: [
      'Logical breakdown of complex compound Sanskrit words',
      'Accurate uccharan (diction) and group rhythm',
      'Confidence to read original Sanskrit shlokas independently',
    ],
  },
];

const galleryPhotos = [
  {
    src: '/images/gallery/workshop-3.jpeg',
    caption: 'Mr Prasun Kundu conducting Gita chanting at our Ahmedabad Training Centre',
  },
  {
    src: '/images/gallery/workshop-5.jpeg',
    caption: 'Engaging school students with teachings from Shrimad Bhagavad Gita',
  },
  {
    src: '/images/gallery/workshop-4.jpeg',
    caption: 'Corporate Bhagavad Gita session with employees at OmniMD',
  },
  {
    src: '/images/gallery/workshop-2.jpeg',
    caption: 'Interactive seminar session at our Makarba Training Centre',
  },
  {
    src: '/images/gallery/workshop-6.jpeg',
    caption: 'Practical application of Bhagavad Gita in modern corporate life',
  },
  {
    src: '/images/centre/centre-4.png',
    caption: 'Acoustically designed Training & Chanting Hall at Titanium Business Park',
  },
];

export default function BhagavadGitaPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Split-Frame Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-orange">Our Vision: हर घर गीता (Har Ghar Gita)</span>

              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Help <span className="text-[#e16922]">Shrimad Bhagavad Gita</span> Touch the Life of Every Individual
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Bhagavad Gita is a more than 5,000-year-old dialogue between &lsquo;seeker&rsquo; and &lsquo;guru&rsquo; and is a manual for leading a holistic life. Most Indian households have a copy of this great scripture — however, almost 80% of people have not made an attempt to read and understand it. We make a humble effort to simplify reading and chanting so everyone can discover its timeless wisdom.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <a
                  href="#free-chanting"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Join FREE Gita Chanting</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/our-books"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-white text-slate-900 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#0284c7]" />
                  <span>Explore Our Gita Books</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/curated/gita-wisdom.jpg"
                    alt="Shrimad Bhagavad Gita Wisdom"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 bg-white border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    700 Shlokas &bull; Manual for Holistic Life
                  </span>
                  <span className="font-bold text-[#e16922]">हर घर गीता</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="eyebrow-cyan">Why Shrimad Bhagavad Gita</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
              An Ocean Filled with Priceless Jewels — For Holistic Living, Not Renunciation
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Unlike spiritual books which recommend a world of renunciation and adoption of a life of austerity and penance, <strong>Shrimad Bhagavad Gita</strong> helps understand how one can enrich her/his life by excelling in the field of her/his aptitude. It is about a holistic view to life that leads to happiness through the practice of sequential and logical methods.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pursuit of happiness requires converting <strong>knowledge into intellect</strong>, which is prescribed in this great discourse. As Google is for Information, <strong>The Bhagavad Gita is for Transformation.</strong>
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-7 border border-slate-200/90 shadow-2xs space-y-4">
            <h3 className="text-xl font-display font-black text-slate-950">
              Our Mission Segments
            </h3>
            <ul className="space-y-2.5">
              {missionTracks.map((track) => (
                <li key={track} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                  <span>{track}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FREE Chanting Programs ("Gita Chanting is Enchanting") */}
      <section id="free-chanting" className="py-20 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="eyebrow-orange">100% Free Community Initiative</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Gita Chanting is Enchanting
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Learn how to read and chant the shlokas accurately in person, FREE of cost, at our State-of-the-Art Training Centre in Ahmedabad — facilitated by <strong>Mrs Sandhya Prasun Kundu</strong> and <strong>Mr Prasun Kundu</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Adults Batch */}
            <div className="rounded-2xl bg-slate-50/70 border border-slate-200/90 overflow-hidden flex flex-col justify-between card-clean">
              <div>
                <div className="relative h-60 w-full bg-slate-100">
                  <Image
                    src="/images/curated/chanting-harmony.jpg"
                    alt="Gita Chanting is Enchanting for Adults"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider">
                      Free Entry
                    </span>
                  </div>
                </div>

                <div className="p-7 space-y-4 bg-white">
                  <h3 className="text-2xl font-display font-black text-slate-950">
                    Gita Chanting is Enchanting (Adults)
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Learn accurate Sanskrit pronunciation, shloka construct, and rhythmic chanting to declutter the mind and bring equipoise to daily life and work.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                      <span><strong>Who:</strong> 18 Years Onwards (Any Gender)</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                      <span><strong>Schedule:</strong> Mon – Fri, 3:00 PM – 4:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7 bg-white">
                <Link
                  href="/contact?program=Gita%20Chanting%20(Adults)"
                  className="w-full py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Register for Free Batch</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Children Batch */}
            <div className="rounded-2xl bg-slate-50/70 border border-slate-200/90 overflow-hidden flex flex-col justify-between card-clean">
              <div>
                <div className="relative h-60 w-full bg-slate-100">
                  <Image
                    src="/images/gallery/workshop-3.jpeg"
                    alt="Gita Chanting is Enchanting for Children at Hone ST Centre"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider">
                      Free for Children
                    </span>
                  </div>
                </div>

                <div className="p-7 space-y-4 bg-white">
                  <h3 className="text-2xl font-display font-black text-slate-950">
                    Gita Chanting is Enchanting — For Children
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Introducing young minds early to our greatest scripture in an engaging, joyful manner — sharpening memory, concentration, and strong values.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                      <span><strong>Who:</strong> Below 18 Years (Any Gender)</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                      <span><strong>Schedule:</strong> Every Sunday, 11:00 AM – 12:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7 bg-white">
                <Link
                  href="/contact?program=Gita%20Chanting%20for%20Children"
                  className="w-full py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Register Your Child (Free)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Benefits & Curriculum Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-[#fef4ee]/50 border border-[#e16922]/20 space-y-4">
              <h3 className="text-xl font-display font-black text-slate-950">
                Benefits of Bhagavad Gita Chanting
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {chantingBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-[#eefaff]/50 border border-[#28c2ff]/25 space-y-4">
              <h3 className="text-xl font-display font-black text-slate-950">
                What the Programme Covers
              </h3>
              <ul className="space-y-2.5">
                {chantingCoverage.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Bhagavad Gita Corporate & Public Workshops (Clean Native UI Cards — Zero Flyer JPEGs) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="eyebrow-cyan">Workshops &amp; Seminars</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Specialized Bhagavad Gita Workshops
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Structured interactive workshops designed for corporate leadership teams, managers, students, teachers, and families.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {gitaWorkshops.map((w, idx) => {
            const Icon = w.icon;
            const isOrange = idx % 2 === 0;
            return (
              <div
                key={w.title}
                className="bg-white rounded-2xl border border-slate-200/90 p-7 flex flex-col justify-between card-clean space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-white ${
                        isOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-display font-black text-slate-300">
                      {w.num}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#e16922]">
                      {w.tag}
                    </span>
                    <h3 className="text-xl font-display font-bold text-slate-950 mt-1 leading-snug">
                      {w.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{w.desc}</p>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {w.takeaways.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="text-[11px] text-slate-500 space-y-0.5">
                    <p><strong className="text-slate-700">Format:</strong> {w.duration}</p>
                    <p><strong className="text-slate-700">For:</strong> {w.audience}</p>
                  </div>
                  <Link
                    href={`/contact?program=${encodeURIComponent(w.title)}`}
                    className="w-full py-3 rounded-xl bg-slate-100 hover:bg-[#e16922] hover:text-white text-slate-800 text-xs font-bold text-center block transition-colors"
                  >
                    Enquire / Register &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* YouTube Chanting Tutorials Callout */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-600">
                <YouTubeIcon className="w-4 h-4" /> Free Learning at Your Convenience
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                Bhagavad Gita Chanting Tutorials on YouTube
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                More than 40,000+ viewers have benefitted from our step-by-step shloka chanting videos on YouTube. Subscribe to our channel <strong>Prasun Kundu</strong> to practice daily chapter-wise shlokas free of cost from anywhere in the world.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-colors"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Open YouTube Tutorials</span>
              </a>
              <Link
                href="/our-books"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-sm transition-colors"
              >
                <Heart className="w-4 h-4 text-[#e16922]" />
                <span>Our Books (50% CSR)</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Real Workshop & Community Gallery */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2">
          <span className="eyebrow-orange">Session Gallery</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
            Glimpses from Our Sessions &amp; Workshops
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.src}
              className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-2xs group"
            >
              <div className="relative h-56 bg-slate-100 overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 text-xs font-medium text-slate-600">
                {photo.caption}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
