import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  Users,
  Heart,
  Briefcase,
  GraduationCap,
  School,
  BookOpen,
  Sparkles,
  PlayCircle,
  Play,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import VideoWisdom from '@/components/VideoWisdom';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import RegisterProgramButton from '@/components/RegisterProgramButton';
import { YouTubeIcon } from '@/components/SocialIcons';
import { getLatestHarGharGitaVideos } from '@/lib/youtube';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Bhagavad Gita YouTube Channel (@har_ghar_gita), Free Chanting & Books',
  description:
    'हर घर गीता: Learn daily Shrimad Bhagavad Gita shloka chanting and plain meaning on our @har_ghar_gita YouTube channel, alongside free Ahmedabad classes, corporate workshops, and authored books.',
};

const researchStats = [
  { value: '87%', label: 'Indian Households Own a Copy', color: '#0284c7' },
  { value: '<25%', label: 'Have Read the Text', color: '#e16922' },
  { value: '<2%', label: 'Apply It in Daily Life', color: '#0f172a' },
];

const missionTracks = [
  {
    icon: PlayCircle,
    title: 'YouTube Chanting Tutorials (@har_ghar_gita)',
    desc: 'Daily verse-by-verse shloka breakdowns and complete chapter recitations so anyone can learn free from home',
  },
  {
    icon: Sparkles,
    title: 'Children Below 18',
    desc: 'Friendly Sunday chanting classes that build memory, focus, clear speech, and good everyday values early on',
  },
  {
    icon: Briefcase,
    title: 'Corporate Trainings',
    desc: 'Practical "Discover the Arjuna in You" and ownership workshops that help managers handle workplace challenges calmly',
  },
  {
    icon: Users,
    title: 'Youth & Young Adults',
    desc: 'Clear, relatable sessions on dealing with self-doubt, exam or career stress, and making thoughtful choices',
  },
  {
    icon: School,
    title: 'Programs for Schools',
    desc: 'Interactive school assemblies and student batches introducing Sanskrit shlokas in an enjoyable way',
  },
  {
    icon: GraduationCap,
    title: 'Programs for Colleges',
    desc: 'Campus sessions at MICA, Amity, GLS, and NL Dalmia connecting Gita principles with modern careers',
  },
];

const arjunaOutcomes = [
  'Taking Personal Ownership of Work',
  'Focusing on Inputs Over Panic (Verse 2.47)',
  'Leading by Daily Example (Verse 3.21)',
  'Clearer & Faster Decision-Making',
  'Staying Calm Under Pressure',
  'Better Trust Across Teams',
];

const chantingCoverage = [
  {
    step: '01',
    title: 'Rules of Pronunciation',
    desc: 'Learn clean Sanskrit pronunciation, matras, and visarga rules from scratch, even with zero prior Sanskrit background',
  },
  {
    step: '02',
    title: 'Structure of the 700 Shlokas',
    desc: 'Understand how the dialogue is built: 574 shlokas by Shri Krishna, 84 by Arjuna, 41 by Sanjaya, and 1 by Dhritarashtra',
  },
  {
    step: '03',
    title: 'Splitting Long Words Easily',
    desc: 'See how to break long compound Sanskrit words into simple parts so reading any verse feels natural',
  },
  {
    step: '04',
    title: 'Group Chanting Practice',
    desc: 'Practice aloud in a supportive classroom where learners of every age progress comfortably together',
  },
];

const chantingBenefits = [
  'Sharpens the intellect',
  'Keeps the mind alert',
  'Supports natural healing',
  'Manages everyday stress',
  'Helps lower blood pressure',
  'Reduces high cholesterol levels',
  'Steadies heart rate',
  'Refreshes mental focus',
  'Builds a calm, positive mood',
];

const galleryPhotos = [
  { src: '/images/gallery/live-session-06.jpg', caption: 'Mr Prasun Kundu teaching Shloka 1.6 at our Ahmedabad Centre' },
  { src: '/images/gallery/live-session-07.jpg', caption: 'Children and adults reading the Gita together in Makarba' },
  { src: '/images/gallery/gita-auditorium-audience.jpg', caption: 'Families and students attending an auditorium Bhagavad Gita session' },
  { src: '/images/gallery/children-gita-batch.jpg', caption: 'Sunday children and youth Gita chanting batch with the founders' },
  { src: '/images/gallery/workshop-5.jpeg', caption: 'Interactive youth and school assembly Bhagavad Gita session' },
  { src: '/images/gallery/omnimd-mindfulness-session.jpg', caption: 'Guided corporate reflection with The Corporate Bhagavad Gita' },
];

const gitaFaqs = [
  {
    q: 'How can I start learning Bhagavad Gita chanting online on @har_ghar_gita?',
    a: 'Visit our YouTube channel at youtube.com/@har_ghar_gita and subscribe. New shloka-by-shloka tutorials and full chapter recitations are uploaded regularly so learners can listen, repeat, and practice at a comfortable pace from anywhere in the world for free.',
  },
  {
    q: 'Do I need to know Sanskrit before watching the videos or joining a class?',
    a: 'No. Most learners start with zero Sanskrit background. Every video and classroom session breaks down long compound words and pronunciation rules step by step.',
  },
  {
    q: 'Are the in-person Gita Chanting classes in Ahmedabad genuinely free?',
    a: 'Yes, completely free. Inspired by our teacher at Chinmaya Mission who taught us without charging a rupee, we run free weekday classes for adults (Mon to Fri, 3 PM to 4 PM) and Sunday classes for children (11 AM to 12 PM) at our Makarba Centre.',
  },
  {
    q: 'How is "Discover the Arjuna in You" suited for corporate teams?',
    a: 'It is a practical management and leadership workshop, not a religious lecture. We focus on real workplace issues like ownership, clear thinking, communication, execution speed, and handling pressure.',
  },
];

export default async function BhagavadGitaPage() {
  const latestVideos = await getLatestHarGharGitaVideos(1);
  const featuredVideo = latestVideos[0];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. YOUTUBE-FIRST HERO (@har_ghar_gita Primary Funnel) */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-xs font-display font-extrabold uppercase tracking-wider text-red-700">
                <YouTubeIcon className="w-4 h-4 text-red-600" />
                <span>हर घर गीता &bull; @har_ghar_gita on YouTube</span>
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-display font-black text-slate-950 tracking-tight leading-[1.08]">
                Learn Bhagavad Gita Chanting Daily on{' '}
                <span className="text-[#e16922]">@har_ghar_gita</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Want to read and chant all 700 shlokas of Shrimad Bhagavad Gita cleanly from home? Our{' '}
                <strong>@har_ghar_gita</strong> YouTube channel breaks down every verse word by word with simple pronunciation rules and everyday meaning, completely free for learners of all ages.
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs font-bold text-slate-800">
                {[
                  'Daily Shloka Tutorials',
                  'Full Chapter Recitations',
                  'Zero Prior Sanskrit Needed',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-sm shadow-md shadow-red-600/20 transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" />
                  <span>Watch &amp; Subscribe on YouTube</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="#youtube-channel"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-900 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <PlayCircle className="w-4 h-4 text-[#e16922]" />
                  <span>Browse Latest Videos</span>
                </a>
              </div>
            </div>

            {/* Right Column: Featured Live YouTube Channel Spotlight Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 overflow-hidden shadow-2xl">
                <a
                  href={featuredVideo ? featuredVideo.url : SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="relative aspect-video w-full bg-slate-900 block group overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      featuredVideo
                        ? featuredVideo.thumbnail
                        : '/images/curated/gita-scripture-rehal.jpg'
                    }
                    alt={featuredVideo ? featuredVideo.title : '@har_ghar_gita YouTube Channel'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex items-center justify-center">
                    <div className="w-18 h-18 rounded-full bg-red-600 group-hover:bg-red-500 text-white shadow-xl flex items-center justify-center group-hover:scale-110 transition-all">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                    Latest Upload on @har_ghar_gita
                  </span>
                </a>

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#28c2ff] block">
                      youtube.com/@har_ghar_gita
                    </span>
                    <h2 className="text-lg sm:text-xl font-display font-black text-white leading-snug">
                      {featuredVideo
                        ? featuredVideo.title
                        : 'Daily Bhagavad Gita Shloka Chanting Tutorials'}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <span className="text-xs text-slate-300 font-medium">
                      Taught by Mr Prasun Kundu &amp; Mrs Sandhya Kundu
                    </span>
                    <a
                      href={SITE_CONFIG.socials.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#ff8c42] hover:text-white transition-colors"
                    >
                      <span>Open Channel</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE YOUTUBE CHANNEL VIDEO GRID (Primary Focus Right Below Hero) */}
      <VideoWisdom
        id="youtube-channel"
        limit={6}
        heading="Latest Bhagavad Gita Chanting Videos"
        eyebrow="@har_ghar_gita • Watch & Subscribe on YouTube"
        showChannelTracks
      />

      {/* 3. Vision (हर घर गीता), Research & 6 Mission Tracks */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <div className="relative aspect-[16/11] w-full rounded-3xl overflow-hidden border border-slate-200/90 shadow-md bg-slate-900">
                <Image
                  src="/images/gallery/live-session-06.jpg"
                  alt="हर घर गीता classroom session at Hone ST Solutions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff8c42]">
                    Our Vision
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-display font-black">हर घर गीता</h2>
                  <p className="text-xs sm:text-sm text-slate-200">
                    Making reading and chanting approachable for every household
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {researchStats.map((st) => (
                  <div
                    key={st.label}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 text-center shadow-2xs"
                  >
                    <div
                      className="text-2xl sm:text-3xl font-display font-black leading-none"
                      style={{ color: st.color }}
                    >
                      {st.value}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600 mt-1.5 leading-snug">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow-cyan">Our Mission &amp; Findings</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
                Help Bhagavad Gita Touch the Life of Every Individual
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                While speaking with more than 1,000 people across India, founder Prasun Kundu found that 87% of homes keep a copy of Shrimad Bhagavad Gita, yet fewer than 25% have read it and less than 2% practice it. Most people stop because Sanskrit feels unfamiliar or heavy commentaries get in the way. Through our YouTube channel, free classes, and story books, we make every shloka simple to read and apply.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {missionTracks.map((t, idx) => {
                  const Icon = t.icon;
                  const isOrange = idx % 2 === 0;
                  return (
                    <div
                      key={t.title}
                      className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 space-y-2 shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 ${
                            isOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-base font-display font-bold text-slate-950">{t.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto pt-2">
            <Image
              src="/images/brand/shloka-banner.png"
              alt="Bhagavad Gita Shloka 18.66"
              width={1640}
              height={511}
              sizes="(max-width: 1024px) 100vw, 900px"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
        </div>
      </section>

      {/* 4. FREE In-Person Gita Chanting Programs + 4 Modules + 9 Benefits */}
      <section id="free-chanting" className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14 scroll-mt-20">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="eyebrow-orange justify-center">Free Classes at Our Ahmedabad Centre</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
            Gita Chanting Is Enchanting
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Alongside our @har_ghar_gita YouTube lessons, join us in person in Ahmedabad. Taught by Mrs Sandhya Prasun Kundu and Mr Prasun Kundu (trained at Chinmaya Mission, Ahmedabad), completely free of charge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Children */}
          <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between">
            <div>
              <div className="relative h-72 w-full bg-slate-100">
                <Image
                  src="/images/gallery/children-gita-batch.jpg"
                  alt="Gita Chanting for Children at Ahmedabad Centre"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Free &bull; Children Batch
                </span>
              </div>
              <div className="p-7 sm:p-8 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                  Gita Chanting Is Enchanting – For Children
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A welcoming Sunday morning class for school children that builds memory, clear speech, concentration, and comfort with reading Sanskrit verses aloud.
                </p>
                <div className="space-y-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                    <span>Age Group: Below 18 Years (Boys &amp; Girls)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                    <span>Timing: Every Sunday &bull; 11:00 AM – 12:00 PM</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.contact.addressLine1}, Makarba, Ahmedabad</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-7 sm:px-8 pb-8">
              <RegisterProgramButton
                programSlug="gita-chanting-children"
                label="Register Child (Free)"
                variant="orange"
                fullWidth
              />
            </div>
          </div>

          {/* Adults */}
          <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between">
            <div>
              <div className="relative h-72 w-full bg-slate-100">
                <Image
                  src="/images/gallery/live-session-07.jpg"
                  alt="Gita Chanting for Adults at Ahmedabad Centre"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Free &bull; Adults Batch
                </span>
              </div>
              <div className="p-7 sm:p-8 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                  Gita Chanting Is Enchanting – For Adults
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Weekday afternoon classes for homemakers, working professionals, and senior citizens to learn all 18 chapters step by step with clean pronunciation.
                </p>
                <div className="space-y-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                    <span>Age Group: 18 Years Onwards (No Prior Sanskrit Needed)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                    <span>Timing: Monday to Friday &bull; 3:00 PM – 4:00 PM</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.contact.addressLine1}, Makarba, Ahmedabad</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-7 sm:px-8 pb-8">
              <RegisterProgramButton
                programSlug="gita-chanting-adults"
                label="Register Adult Seat (Free)"
                variant="cyan"
                fullWidth
              />
            </div>
          </div>
        </div>

        {/* 4 Modules Taught */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <span className="eyebrow-cyan justify-center">Inside Every Lesson</span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
              What We Cover in Class &amp; Videos
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {chantingCoverage.map((c) => (
              <div
                key={c.step}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2.5 shadow-2xs"
              >
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#fef4ee] text-[#e16922] text-xs font-mono font-bold">
                  Part {c.step}
                </span>
                <h4 className="text-lg font-display font-bold text-slate-950">{c.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 9 Benefits */}
        <div className="p-7 sm:p-9 rounded-3xl bg-[#fef4ee]/60 border border-[#e16922]/20 space-y-5">
          <h3 className="text-sm sm:text-base font-display font-extrabold uppercase tracking-wider text-[#e16922] text-center">
            9 Everyday Benefits of Bhagavad Gita Chanting
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {chantingBenefits.map((b) => (
              <div
                key={b}
                className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-white px-4 py-3 rounded-xl border border-slate-200/80 shadow-2xs"
              >
                <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Books Companion Section (50% Girls' Education CSR) */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="eyebrow-orange">Companion Books</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
                Bhagavad Gita – A Story &amp; एक कहानी स्वरूप
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Read alongside our @har_ghar_gita YouTube videos with a faithful word-for-word story edition in English and Hindi, printed next to the original Sanskrit shlokas.
              </p>
              <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-50 border border-red-200/80 text-xs sm:text-sm font-bold text-red-700">
                <Heart className="w-4 h-4 fill-red-500 text-red-500 shrink-0" />
                <span>50% of all book proceeds fund education for girls &amp; underprivileged children</span>
              </div>
              <div className="pt-1">
                <Link
                  href="/our-books"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-sm transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#28c2ff]" />
                  <span>Explore Our Books</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200/90 flex items-center justify-center gap-6 sm:gap-8">
                <div className="relative w-32 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/bhagavad-gita-story-en.png"
                    alt="Bhagavad Gita – A Story (English Edition)"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="relative w-32 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/bhagavad-gita-story-hi.png"
                    alt="भगवद् गीता – एक कहानी स्वरूप (Hindi Edition)"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Flagship Corporate Gita Workshop: Discover the Arjuna in You */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-slate-900 text-white overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full bg-slate-800">
            <Image
              src="/images/gallery/arjuna-gunas-whiteboard.jpg"
              alt="Discover the Arjuna in You Corporate Workshop"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#e16922] text-white text-[11px] font-bold uppercase tracking-wider">
                Conducted at 75+ Organizations
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">
                Apple Inc, Adani Solar &amp; Power, Reliance Retail, OLX, Volansys, OmniMD, AMA Ahmedabad, MICA &amp; Amity University
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#28c2ff]">
              <ShieldCheck className="w-4 h-4" />
              <span>Signature Corporate &amp; Leadership Workshop</span>
            </span>

            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
              Discover the <span className="text-[#ff8c42]">Arjuna</span> in You
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Built on practical lessons from Chapter 18 of Shrimad Bhagavad Gita, this workshop helps managers, leaders, and teams work by <strong>DESIGN and not DEFAULT</strong>. Participants leave with clear habits for taking ownership, making timely decisions, and staying steady when work gets demanding.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {arjunaOutcomes.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold text-slate-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#28c2ff] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <RegisterProgramButton
                programSlug="discover-the-arjuna-in-you"
                label="Register for Next Cohort"
                variant="orange"
              />
              <Link
                href="/contact?program=Discover%20the%20Arjuna%20in%20You%20(Corporate)"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-display font-bold text-sm transition-colors"
              >
                <span>Book Corporate Workshop</span>
                <ArrowRight className="w-4 h-4 text-[#28c2ff]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Session Gallery */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-center space-y-2">
            <span className="eyebrow-orange justify-center">Real Moments from Our Classes</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
              Our Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.src}
                className="relative h-64 rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-2xs group"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-4">
                  <p className="text-xs sm:text-sm font-semibold text-white">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Clients + FAQs + Other Services */}
      <ClientTicker heading="Organizations & Campuses Served" />
      <FAQAccordion
        faqs={gitaFaqs}
        title="Bhagavad Gita Programs & YouTube FAQs"
        subtitle="Common questions about our @har_ghar_gita channel, free classes, workshops, and books"
      />
      <OtherServicesSection exclude="bhagavad-gita" />
    </div>
  );
}
