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
  Clock,
  FileDown,
} from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import RegisterProgramButton from '@/components/RegisterProgramButton';
import { PROGRAMS_CATALOG } from '@/data/programs';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Corporate Training & Ahmedabad Training Centre',
  description:
    'Customized Corporate Trainings based on Training Need Identification (TNI) by trainers with 100+ years of experience, plus our Training Centre in Makarba, Ahmedabad.',
};

const tniSteps = [
  {
    step: '01',
    title: 'Training Need Identification (TNI)',
    detail: 'We speak with HR, team heads, and participants first to understand the exact gaps holding performance back',
  },
  {
    step: '02',
    title: 'Custom Workshop Design',
    detail: 'We prepare relevant examples, role-plays, and group exercises drawn from the organization’s own industry and daily work',
  },
  {
    step: '03',
    title: 'Interactive Classroom Sessions',
    detail: 'Engaging sessions led by senior practitioners who bring over 100 years of combined corporate experience',
  },
  {
    step: '04',
    title: 'Clear Post-Session Action Steps',
    detail: 'Participants leave with specific workplace habits and follow-up commitments rather than theory alone',
  },
];

const trainingPillars = [
  {
    eyebrow: 'Leadership & Values',
    title: 'Bhagavad Gita Corporate Trainings',
    image: '/images/gallery/omnimd-interactive-qa.jpg',
    desc: 'Practical workshops on ownership, decision-making, and composure based on Shrimad Bhagavad Gita, conducted for teams at Apple Inc, Adani Solar, Reliance Retail, OLX, and Volansys',
    modules: [
      'Discover the Arjuna in You (Working by DESIGN, not DEFAULT)',
      'Leadership from The Bhagavad Gita',
      'Ownership from The Bhagavad Gita (Building Highly Engaged Individuals)',
    ],
  },
  {
    eyebrow: 'Sales, Marketing & Finance',
    title: 'Commercial & Managerial Skills',
    image: '/images/gallery/ama-certificate-handover.jpg',
    desc: 'Hands-on business programs for middle managers, startups, SMEs, and non-finance leaders, including more than 15 certification batches conducted at AMA Ahmedabad',
    modules: [
      'Sales & Marketing Certification for Middle Management & SMEs',
      'Field Sales Execution, Negotiation & Key Account Handling',
      'Finance for Non-Finance Managers & Founders (P&L, Cashflow, Balance Sheet)',
    ],
  },
  {
    eyebrow: 'Team & Behavioural Skills',
    title: 'Personal & Team Effectiveness',
    image: '/images/gallery/live-session-02.jpg',
    desc: 'Interactive sessions that help managers and teams listen better, set priorities, resolve friction across departments, and take responsibility together',
    modules: [
      '7 Habits of Highly Effective People (7 Modules)',
      'First-Time Manager Transition & Team Accountability',
      'Working Smoothly Across Departments & Teams',
    ],
  },
  {
    eyebrow: '9 Focused Skill Modules',
    title: 'Individual & Campus Upskilling',
    image: '/images/gallery/ama-campus-cohort.jpg',
    desc: 'Practical communication, reasoning, and career-preparation workshops for working professionals, college students, and speakers of all age groups',
    modules: [
      'Leadership Communication, Business Communication & Public Speaking',
      'Logical Reasoning, Negotiation Skills & Time Management',
      'Effective Presentation Skills, Resume Writing & Interview Skills',
    ],
  },
];

const centrePhotos = [
  { src: '/images/centre/centre-1.png', label: '75" Interactive Smart Board & Main Classroom' },
  { src: '/images/centre/centre-2.png', label: '25+ Ergonomic Writing-Pad Chairs & Shloka Wall' },
  { src: '/images/centre/centre-4.png', label: 'Wall of Fame & Quiet Acoustic Interiors' },
  { src: '/images/centre/centre-7.png', label: 'Air-Conditioned Classroom & Seminar Seating' },
];

const centreEvents = [
  'Corporate Training',
  'Workshops & Coaching',
  'Business / Sales Reviews',
  'Month-End Meetings',
  'Panel Discussions',
  'Podcasts & Video Shoots',
  'Product Launches',
  'Investor Education',
];

const galleryPhotos = [
  { src: '/images/gallery/live-session-10.jpg', caption: 'Mr Prasun Kundu addressing the OmniMD team' },
  { src: '/images/gallery/nutan-bank-cohort.jpg', caption: 'Leadership training cohort at Nutan Nagarik Sahakari Bank' },
  { src: '/images/gallery/reliance-workshop-cohort.jpg', caption: 'Corporate workshop cohort with Mr Prasun Kundu and Mrs Sandhya Kundu' },
];

const trainingFaqs = [
  {
    q: 'Are corporate workshops standard presentations or customized per team?',
    a: 'Every corporate workshop starts with Training Need Identification (TNI). Examples, group exercises, and discussion points are tailored to match each organization’s industry, team roles, and current challenges.',
  },
  {
    q: 'Can sessions be conducted on-site at client offices as well as at the Training Centre?',
    a: 'Yes. Our faculty travels across India to run workshops at client offices and plants, and also hosts offsites at our Training Centre in Titanium Business Park, Makarba, Ahmedabad.',
  },
  {
    q: 'Can other companies rent the Ahmedabad Training Centre for meetings or shoots?',
    a: 'Yes. The hall includes a 75" Smart Board, 25+ writing-pad chairs, fast Wi-Fi, power backup, and quiet acoustics for podcasts or video shoots. Hourly, half-day, and full-day bookings can be scheduled via the Contact page.',
  },
  {
    q: 'How can individuals register for open workshops like Finance for Non-Finance or 7 Habits?',
    a: 'Click the Register Now button on any program card below to pick an upcoming date and reserve seats right away.',
  },
];

export default function CorporateTrainingPage() {
  const corporatePrograms = PROGRAMS_CATALOG.filter((p) =>
    [
      'discover-the-arjuna-in-you',
      'finance-for-non-finance',
      'ownership-from-gita',
      'seven-habits',
    ].includes(p.slug)
  );

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Split Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="eyebrow-orange">Corporate Training &bull; 100+ Yrs Combined Experience</span>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-display font-black text-slate-950 tracking-tight leading-[1.08]">
                Customized <span className="text-[#e16922]">TNI Workshops</span> Built Around Real Teams
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Led by trainers who have spent decades in real corporate sales, operations, and leadership roles, our workshops connect classroom ideas directly to everyday work, helping teams take stronger ownership and communicate clearly.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-center">
                  <div className="text-xl sm:text-2xl font-display font-black text-[#e16922]">75+</div>
                  <div className="text-[11px] font-semibold text-slate-600">Organizations</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-center">
                  <div className="text-xl sm:text-2xl font-display font-black text-[#0284c7]">25,000+</div>
                  <div className="text-[11px] font-semibold text-slate-600">Participants</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-center">
                  <div className="text-xl sm:text-2xl font-display font-black text-slate-950">15+</div>
                  <div className="text-[11px] font-semibold text-slate-600">AMA Batches</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?program=Corporate%20Training%20(TNI)"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm shadow-sm transition-colors"
                >
                  <span>Discuss Corporate Training</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.brochures.corporate}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-slate-50 hover:bg-white text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#0284c7]" />
                  <span>Corporate Brochure</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg bg-slate-100">
                <Image
                  src="/images/gallery/live-session-12.jpg"
                  alt="Hone ST Solutions Corporate Training Session"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-5 right-5 px-5 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
                  <div className="text-base sm:text-lg font-display font-black text-slate-950 leading-none">
                    On-Site or at Our Centre
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7] mt-1">
                    Customized via TNI
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Step TNI Approach */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="eyebrow-cyan justify-center">How We Prepare Every Workshop</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Our Training Need Identification (TNI) Process
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            No two teams face the exact same bottlenecks, so we listen and understand the real workplace context before designing every session.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tniSteps.map((st, idx) => (
            <div
              key={st.step}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 space-y-3 card-clean"
            >
              <span
                className={`inline-block px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                  idx % 2 === 0 ? 'bg-[#fef4ee] text-[#e16922]' : 'bg-[#eefaff] text-[#0284c7]'
                }`}
              >
                Step {st.step}
              </span>
              <h3 className="text-lg font-display font-black text-slate-950 leading-snug">
                {st.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 4 Training Practice Areas */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <span className="eyebrow-orange">Core Training Areas</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
              Programs We Run for Companies &amp; Individuals
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {trainingPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-3xl bg-slate-50/70 border border-slate-200/90 overflow-hidden card-clean flex flex-col"
              >
                <div className="relative h-60 w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-white/95 text-[11px] font-extrabold uppercase tracking-wider text-slate-900">
                    {pillar.eyebrow}
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-display font-black text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-200/80">
                    {pillar.modules.map((m) => (
                      <li
                        key={m}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx % 2 === 0 ? 'text-[#e16922]' : 'text-[#0284c7]'
                          }`}
                        />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Programs */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="eyebrow-cyan">Open &amp; Corporate Batches</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Featured Programs &amp; Workshops
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
          >
            <span>View All 7 Programs</span>
            <ArrowRight className="w-4 h-4 text-[#28c2ff]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {corporatePrograms.map((prog, idx) => (
            <div
              key={prog.slug}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full bg-slate-100">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/85 text-white text-[10px] font-bold uppercase tracking-wider">
                    {prog.badge}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-display font-black text-slate-950 leading-snug">
                    {prog.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
                    <span>{prog.timeSlot}</span>
                  </div>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {prog.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#e16922] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <RegisterProgramButton
                  programSlug={prog.slug}
                  label="Register Now"
                  variant={idx % 2 === 0 ? 'orange' : 'cyan'}
                  fullWidth
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Ahmedabad Training Centre */}
      <section id="training-centre" className="py-20 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="eyebrow-orange">{SITE_CONFIG.contact.addressLine1}, Makarba, Ahmedabad</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                Our State-of-the-Art Training Centre
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Available for corporate trainings, review meetings, workshops, podcasts, and video shoots, from hourly slots to full-day bookings.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/training-center"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-display font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>See Venue Details</span>
              </Link>
              <Link
                href="/contact?program=Training%20Centre%20Booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Contact for Bookings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {centrePhotos.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-2xs group"
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-4">
                  <p className="text-xs sm:text-sm font-bold text-white">{photo.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
              <Monitor className="w-6 h-6 text-[#e16922] shrink-0" />
              <span className="font-display font-bold text-sm text-slate-900">75&Prime; Smart Board</span>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
              <Users className="w-6 h-6 text-[#0284c7] shrink-0" />
              <span className="font-display font-bold text-sm text-slate-900">25+ Ergonomic Chairs</span>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
              <Wifi className="w-6 h-6 text-[#e16922] shrink-0" />
              <span className="font-display font-bold text-sm text-slate-900">High-Speed WiFi</span>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3.5">
              <Mic className="w-6 h-6 text-[#0284c7] shrink-0" />
              <span className="font-display font-bold text-sm text-slate-900">Video &amp; Podcast Setup</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {centreEvents.map((ev) => (
              <span
                key={ev}
                className="px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs"
              >
                {ev}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Clients + Gallery + FAQs + Other Services */}
      <ClientTicker heading="Our Corporate Training Clients" />

      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-center space-y-2">
            <span className="eyebrow-orange justify-center">In Action</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
              Corporate Workshops Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      <FAQAccordion
        faqs={trainingFaqs}
        title="Corporate Training FAQs"
        subtitle="Questions about TNI customization, workplace sessions, open batches, and venue booking"
      />

      <OtherServicesSection exclude="corporate-training" />
    </div>
  );
}
