import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowRight,
  Monitor,
  Users,
  Wifi,
  Mic,
  Quote,
  Award,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Corporate Training & State-of-the-Art Training Centre',
  description:
    'Customized Corporate Trainings based on Training Need Identification (TNI) by faculties with 100+ years of experience, plus our State-of-the-Art Training Centre in Ahmedabad.',
};

const trainingPillars = [
  {
    title: 'Trainings Based on The Bhagavad Gita',
    badge: 'Signature Forte',
    desc: 'Our signature programme "Discover The Arjuna in You" is proven to increase people productivity — leading directly to increased organizational productivity, ownership, and composure.',
  },
  {
    title: 'Sales & Marketing Mastery',
    badge: 'Startups, SMEs & Middle Management',
    desc: 'A must-attend programme for middle-management level sales personnel and entrepreneurs (start-ups, SMEs & MSMEs), drawing on 27+ years of FMCG, Retail & Telecom sales leadership and 15+ AMA certification batches.',
  },
  {
    title: 'Behavioural & Soft Skills Training',
    badge: 'Workplace Synergy',
    desc: 'Experiential workshops connecting with employees at both theory and practical levels — fostering interpersonal collaboration, accountability, and positive workplace culture.',
  },
  {
    title: 'Public Speaking (All Age Groups)',
    badge: 'Confidence & Articulation',
    desc: 'Structured coaching modules across age groups — from school/college youth to corporate managers — building stage confidence, structured thinking, and impactful delivery.',
  },
];

const upskillingPrograms = [
  'Certification Program in Sales & Marketing',
  'Finance for Non-Finance',
  '7 Habits of Highly Effective People',
  'Leadership Communication',
  'Business Communication',
  'Negotiation Skills',
  'Logical Reasoning',
  'Time Management',
  'Effective Presentation Skills',
  'Public Speaking (All Age Groups)',
  'Resume Writing',
  'Interview Skills',
];

const sevenHabitsBenefits = [
  'Builds proactive mindset for greater ownership over outcomes',
  'Clarifies vision and purpose for inspired goal achievement',
  'Enhances time management and daily prioritization skills',
  'Improves communication through deep listening and empathy',
  'Drives synergy for collaborative team breakthroughs',
  'Promotes balanced renewal for sustained high performance',
];

const adaniFeedback = [
  {
    quote:
      'I learnt where I am today, what I have to improve and what matters a lot. We were too focussed on results. Now I found inputs are more important than results, as results depend on the input itself.',
    author: 'Mr Ashish Mankar — Senior Engineer, Adani Solar',
  },
  {
    quote:
      'Evaluation of Vision, Action, Doer, Intellect and Fortitude — I am on my path of Discovering the Arjuna in me!',
    author: 'Mr Alpesh Parikh — Manager, Adani Solar',
  },
  {
    quote:
      'This training helped discover the Arjuna in me. I have to do the right things ethically and not panic in the worst situations in life.',
    author: 'Mr Sagar Taliyan — Senior Engineer, Adani Solar',
  },
];

const centreEventTypes = [
  {
    title: 'Workshops & Professional Classes',
    desc: 'Ideal for skill-based training, certification programs, coaching batches, or corporate development sessions with smart display and whiteboard support.',
  },
  {
    title: 'Corporate Meetings & Seminars',
    desc: 'Perfect environment for presentations, business/sales reviews, month-end meetings, product launches, and leadership sessions with AC and lighting control.',
  },
  {
    title: 'One-Day Events & Investor Education',
    desc: 'Short-term bookings for day-long seminars, panel discussions, or team-building activities with reception, clean washrooms, and reliable power backup.',
  },
  {
    title: 'Video Shoots, Reels & Podcast Studio',
    desc: 'Quiet, well-lit space for creators and executives requiring a professional venue for filming, interviews, reels, and compact podcast recording.',
  },
];

const centrePhotos = [
  { src: '/images/centre/centre-1.png', label: '75" Interactive Smart Board & Seating' },
  { src: '/images/centre/centre-2.png', label: 'Ergonomic Writing-Pad Chairs & Shloka Wall' },
  { src: '/images/centre/centre-4.png', label: 'Wall of Fame & Acoustic Interiors' },
  { src: '/images/centre/centre-3.png', label: 'Live Workshop Session in Progress' },
];

export default function CorporateTrainingPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Split-Frame Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-orange">Training Need Identification (TNI)</span>

              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Experiential <span className="text-[#e16922]">Corporate Trainings</span> That Connect Theory with Practice
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                More than <strong>75 organizations</strong> have benefitted from our customized offerings developed through thorough <strong>Training Need Identification (TNI)</strong>. Our renowned faculties bring <strong>100+ years</strong> of corporate environment experience — helping large enterprises as well as organizations with small teams achieve measurable growth.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {['Higher Productivity', 'Increased Ownership', 'Better Engagement'].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0284c7]" />
                    {pill}
                  </span>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?program=Corporate%20Training%20(TNI)"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Request Customized Training</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#training-centre"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-white text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <span>Explore Training Centre</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/gallery/workshop-4.jpeg"
                    alt="Corporate Training Session by Mr Prasun Kundu"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 bg-white border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    On-Site Corporate &amp; Ahmedabad Academy Delivery
                  </span>
                  <span className="font-bold text-[#e16922]">100+ Yrs Pedigree</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Corporate Training Verticals */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trainingPillars.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 border border-slate-200/90 card-clean space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md bg-[#fef4ee] text-[#e16922]">
                  {item.badge}
                </span>
                <span className="text-xs font-bold text-slate-300">0{idx + 1}</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-slate-950">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Individual Upskilling Bouquet + Clean Native 7 Habits Card */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-cyan">For Employees, Entrepreneurs &amp; Students</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                Comprehensive Bouquet of Upskilling &amp; Certification Programs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Organizations with small teams as well as individuals looking to upskill themselves can enroll in our structured modular courses conducted at attractive price points at our Ahmedabad Training Centre:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {upskillingPrograms.map((prog) => (
                  <div
                    key={prog}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0" />
                    <span>{prog}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Native Featured Course Card (Replaces seven-habits-flyer.jpg) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-900 text-white p-7 sm:p-8 space-y-5 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#28c2ff] flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Featured Intensive Module
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-white/10 text-[11px] font-semibold text-slate-200">
                    7 Focused Modules
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-display font-black text-white leading-snug">
                    7 Habits of Highly Effective People
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                    Facilitated by Mr Prasun Kundu — empowering managers, professionals, and aspiring leaders to cultivate proactive leadership, clear vision, and collaborative synergy.
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-white/10">
                  {sevenHabitsBenefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#28c2ff] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href="/contact?program=7%20Habits%20of%20Highly%20Effective%20People"
                    className="w-full py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Enquire for Upcoming Batch</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Participant Voices */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2">
          <span className="eyebrow-orange">Workshop Impact</span>
          <h2 className="text-3xl font-display font-black text-slate-950">
            Feedback from Corporate Participants
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {adaniFeedback.map((fb, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/90 card-clean flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <Quote className="w-5 h-5 text-[#0284c7]" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{fb.quote}&rdquo;
                </p>
              </div>
              <p className="text-xs font-bold text-slate-900 pt-3 border-t border-slate-100">
                {fb.author}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Full State-of-the-Art Training Centre Showcase */}
      <section
        id="training-centre"
        className="py-20 bg-white border-t border-slate-200/80 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-3">
            <span className="eyebrow-orange">{SITE_CONFIG.contact.addressLine1}, Makarba, Ahmedabad</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight leading-tight">
              State-of-the-Art Space for Corporate Trainings, Workshops, Video Shoots &amp; Podcasts
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Equipped with a <strong>75&Prime; Smart Board</strong>, audio support, ergonomic seating, and a quiet professional atmosphere that enhances learning and output. Our training centre functions seamlessly as a conference hall, seminar hall, meeting room, or compact podcast studio — <strong>available for rent from an hour to a full day</strong>.
            </p>
          </div>

          {/* High-Resolution Architectural Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {centrePhotos.map((photo) => (
              <div
                key={photo.src}
                className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-50 shadow-2xs group"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-5 py-3 bg-white border-t border-slate-100 text-xs font-semibold text-slate-700">
                  {photo.label}
                </div>
              </div>
            ))}
          </div>

          {/* Features & Amenities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <Monitor className="w-6 h-6 text-[#e16922]" />
              <h3 className="font-display font-bold text-slate-900">75&Prime; HD Smart Board</h3>
              <p className="text-xs text-slate-600">Large interactive display for presentations, training &amp; video</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <Users className="w-6 h-6 text-[#0284c7]" />
              <h3 className="font-display font-bold text-slate-900">25+ Ergonomic Chairs</h3>
              <p className="text-xs text-slate-600">Comfortable seating with writing pads for workshops &amp; assessments</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <Wifi className="w-6 h-6 text-[#e16922]" />
              <h3 className="font-display font-bold text-slate-900">High-Speed Wi-Fi &amp; Power</h3>
              <p className="text-xs text-slate-600">Reliable connectivity for live streaming, uploads &amp; power backup</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <Mic className="w-6 h-6 text-[#0284c7]" />
              <h3 className="font-display font-bold text-slate-900">AV &amp; Podcast Ready</h3>
              <p className="text-xs text-slate-600">Quiet, well-lit acoustics for corporate seminars, reels &amp; interviews</p>
            </div>
          </div>

          {/* Types of Events You Can Host */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {centreEventTypes.map((ev) => (
              <div
                key={ev.title}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2"
              >
                <h3 className="text-lg font-display font-bold text-slate-900">{ev.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ev.desc}</p>
              </div>
            ))}
          </div>

          <div>
            <Link
              href="/contact?program=Training%20Centre%20Booking"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
            >
              <span>Contact for Centre Bookings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
