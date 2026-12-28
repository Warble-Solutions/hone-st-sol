import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Compass,
  TrendingUp,
  Settings,
  Network,
  Users,
  CheckCircle2,
  FileDown,
  ArrowRight,
  Award,
  Sun,
  Radio,
  Cpu,
  ShoppingBag,
  Factory,
  Bot,
  Repeat,
  Building,
  Package,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Business Consulting | From Start Up to Scale Up',
  description:
    'Business Consulting Services by Hone ST Solutions for startups, SMEs, and enterprises (INR 50 Cr. to INR 500 Cr.) covering Strategic Planning, RTM/GTM Execution, Operations, and Team Development.',
};

const consultingPillars = [
  {
    icon: Compass,
    title: 'Strategic Planning',
    desc: 'Clear annual and multi-year plans built on real sales numbers, margins, and market demand rather than guesswork',
    deliverables: [
      'Annual and 3-year revenue and profitability plans',
      'Product, pricing, and competitor review',
      'Simple quarterly targets and review meetings',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Marketing, Sales & RTM / GTM',
    desc: 'Connecting brand plans with disciplined ground-level Route-to-Market (RTM) and Go-to-Market (GTM) execution',
    deliverables: [
      'Distributor, dealer, and key-account coverage structure',
      'Sales team beat plans, targets, and incentive design',
      'Practical offline and digital customer outreach plans',
    ],
  },
  {
    icon: Settings,
    title: 'Operations & SOPs',
    desc: 'Putting clear, written Standard Operating Procedures (SOPs) in place across departments so daily work runs smoothly',
    deliverables: [
      'Step-by-step review of current workflows and delays',
      'Written department SOPs and clear handoff timelines',
      'Inventory, dispatch, and service-delivery tracking',
    ],
  },
  {
    icon: Network,
    title: 'Organizational Structure',
    desc: 'Clarifying who owns what across departments so teams work together toward shared business goals instead of in silos',
    deliverables: [
      'Clear role descriptions (KRAs and KPIs) for managers',
      'Fair, process-focused monthly review formats',
      'Practical habits around punctuality, ownership, and speed',
    ],
  },
  {
    icon: Users,
    title: 'People & Second-Line Leadership',
    desc: 'Helping promoters build a dependable second line of managers who can take responsibility and run day-to-day operations',
    deliverables: [
      'One-on-one mentoring for functional heads and managers',
      'Focused skill workshops for sales and operations teams',
      'Long-term succession and talent retention planning',
    ],
  },
];

const scaleUpOutcomes = [
  'Move from daily promoter firefighting to a structured way of working',
  'Put clear systems and written SOPs in place across departments',
  'Make business decisions using clean, reliable numbers',
  'Review processes calmly instead of blaming individuals',
  'Build steady value for customers, employees, and partners',
];

const engagementSteps = [
  {
    step: '01',
    title: 'Ground-Reality Review',
    detail: 'We sit with promoters and department heads to understand current sales, channels, workflows, and daily bottlenecks',
  },
  {
    step: '02',
    title: 'Practical Action Plan',
    detail: 'Together we agree on clear priorities, RTM/GTM structure, and simple department scorecards teams can actually use',
  },
  {
    step: '03',
    title: 'Hands-On Field & Office Support',
    detail: 'We work directly alongside managers in review rooms and in the market rather than handing over a slide deck and leaving',
  },
  {
    step: '04',
    title: 'Regular Progress Reviews',
    detail: 'Monthly and quarterly reviews track input habits, solve roadblocks early, and keep growth steady',
  },
];

const industries = [
  { icon: Sun, name: 'Renewable Energy' },
  { icon: Radio, name: 'Telecommunications' },
  { icon: Cpu, name: 'Technology' },
  { icon: ShoppingBag, name: 'Retail' },
  { icon: Factory, name: 'Manufacturing' },
  { icon: Bot, name: 'Automation' },
  { icon: Repeat, name: 'Trading' },
  { icon: Building, name: 'Infrastructure' },
  { icon: Package, name: 'FMCG' },
];

const consultingFaqs = [
  {
    q: 'Which companies usually work with Hone ST for Business Consulting?',
    a: 'Most of our consulting clients are growing startups, family-run SMEs, and mid-sized companies with INR 50 Cr to INR 500 Cr in sales that want stronger systems, better market coverage, and a capable second line of leaders.',
  },
  {
    q: 'What does "reviewing processes, not people" mean in practice?',
    a: 'When targets are missed, the real cause is usually an unclear process, missing follow-up, or weak handoff between teams. Fixing the process solves the problem permanently and keeps managers honest and motivated.',
  },
  {
    q: 'Does the consulting team stay involved during implementation on the ground?',
    a: 'Yes. With over 27 years of hands-on corporate leadership at Nestlé India, Reliance Retail, Idea Cellular, and McCormick, our founders spend time directly with sales, operations, and functional teams to make sure plans work on the ground.',
  },
  {
    q: 'Can we combine Business Consulting with training workshops for our managers?',
    a: 'Yes, many clients pair consulting with customized manager workshops so their teams build the exact skills needed to run the new systems.',
  },
];

export default function BusinessConsultingPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Split Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="eyebrow-cyan">Business Consulting &bull; INR 50 Cr – 500 Cr</span>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-display font-black text-slate-950 tracking-tight leading-[1.08]">
                Growth <span className="text-[#e16922]">&ldquo;BECAUSE&rdquo;</span> and Not{' '}
                <span className="text-[#0284c7]">&ldquo;IN SPITE&rdquo;</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Markets change fast, and growing companies cannot rely on individual firefighting forever. We work with startups, SMEs, and mid-sized enterprises to put practical systems, clear SOPs, and disciplined RTM/GTM execution in place by reviewing <strong>processes, not people</strong>.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {['Process Over People', 'Ground-Level RTM / GTM', '27+ Yrs Industry Experience'].map((pill) => (
                  <span
                    key={pill}
                    className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#get-in-touch"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm shadow-sm transition-colors"
                >
                  <span>Talk to Our Consulting Team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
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
                  src="/images/digital-work/case-b2b-boardroom.jpg"
                  alt="Hone ST Solutions Business Consulting Discussion"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-5 right-5 px-5 py-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
                  <div className="text-lg font-display font-black text-[#e16922] leading-none">
                    Start Up &rarr; Scale Up
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mt-1">
                    Systems, Processes &amp; Execution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Start Up to Scale Up Diagram */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 bg-slate-950 text-white rounded-2xl border border-slate-800 p-6 sm:p-7 space-y-5">
            {/* Stage A: Start Up */}
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                  Stage 1 &bull; Founder-Driven Start Up
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                  Informal Habits
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-300 font-medium">
                <div className="px-2.5 py-2 rounded-lg bg-white/5 border border-white/5 text-center">
                  Daily Firefighting
                </div>
                <div className="px-2.5 py-2 rounded-lg bg-white/5 border border-white/5 text-center">
                  Person-Led Sales
                </div>
                <div className="px-2.5 py-2 rounded-lg bg-white/5 border border-white/5 text-center">
                  Ad-Hoc Follow-Ups
                </div>
              </div>
            </div>

            {/* Central Bridge: 5 Systems Pillars */}
            <div className="relative pl-4 border-l-2 border-[#e16922] space-y-2.5">
              <div className="text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff]">
                Hone ST Bridge &bull; Reviewing Processes, Not People
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { code: '01', label: 'Annual & 3-Yr Strategy' },
                  { code: '02', label: 'Ground RTM / GTM Beats' },
                  { code: '03', label: 'Written Department SOPs' },
                  { code: '04', label: 'Role Clarity (KRAs / KPIs)' },
                ].map((node) => (
                  <div
                    key={node.code}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#e16922] text-white font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                      {node.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-100">{node.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900 border border-[#0284c7]/50">
                <span className="w-6 h-6 rounded-md bg-[#0284c7] text-white font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                  05
                </span>
                <span className="text-xs font-semibold text-slate-100">
                  Second-Line Leadership Mentoring &amp; Monthly Scorecards
                </span>
              </div>
            </div>

            {/* Stage B: Scale Up */}
            <div className="rounded-xl bg-gradient-to-r from-[#e16922]/20 to-[#0284c7]/20 border border-[#28c2ff]/30 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#28c2ff]">
                  Stage 2 &bull; Process-Driven Scale Up
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e16922] text-white text-[10px] font-bold">
                  INR 50 Cr – 500 Cr
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] text-white font-semibold">
                <div className="px-2.5 py-2 rounded-lg bg-slate-950/60 border border-white/10 text-center">
                  Clean Data Reviews
                </div>
                <div className="px-2.5 py-2 rounded-lg bg-slate-950/60 border border-white/10 text-center">
                  Accountable Heads
                </div>
                <div className="px-2.5 py-2 rounded-lg bg-slate-950/60 border border-white/10 text-center">
                  Steady Margin Growth
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow-orange">From Start Up to Scale Up</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
              Practical Systems for INR 50 Cr – 500 Cr Companies
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Many successful founder-led businesses hit a stage where informal habits start slowing growth down. We help promoters bring in clear reporting, reliable data, and accountable department heads so expansion feels organized rather than chaotic.
            </p>
            <ul className="space-y-3 pt-1">
              {scaleUpOutcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. 5 Practice Areas */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <span className="eyebrow-cyan">5 Core Practice Areas</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
              How We Work With Growing Businesses
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our consulting work covers five connected areas so boardroom plans translate into real progress on the ground.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {consultingPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isOrange = idx % 2 === 0;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-50/70 rounded-3xl p-7 sm:p-8 border border-slate-200/90 card-clean flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${
                        isOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-200/80">
                    {pillar.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isOrange ? 'text-[#e16922]' : 'text-[#0284c7]'
                          }`}
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* 6th Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#e16922] flex items-center justify-center text-white">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#28c2ff] block">
                  Real Operating Experience
                </span>
                <h3 className="text-2xl font-display font-black text-white">
                  Led by People Who Have Run Sales &amp; Operations
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Our founders bring hands-on leadership experience across Nestlé India, Reliance Retail, Idea Cellular, McCormick, and Applied Biosystems, working directly alongside leadership and field teams on the ground.
                </p>
              </div>
              <a
                href="#get-in-touch"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#28c2ff] hover:bg-[#0ea5e9] text-slate-950 font-display font-black text-sm transition-colors"
              >
                <span>Discuss Business Goals</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Stage Methodology */}
      <section className="py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow-orange">How Engagements Run</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Our 4-Stage Consulting Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {engagementSteps.map((st) => (
                <div
                  key={st.step}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2.5 shadow-2xs"
                >
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#e16922]">
                    Stage {st.step}
                  </span>
                  <h3 className="text-lg font-display font-black text-slate-950">{st.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-slate-200/90 shadow-md bg-slate-900">
              <Image
                src="/images/curated/finance-review.jpg"
                alt="Business review and commercial planning session with management team"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-6 text-white">
                <p className="text-xs sm:text-sm font-bold">
                  Structured reviews and data-led planning with management teams
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 9 Industries Grid */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-center space-y-2">
            <span className="eyebrow-cyan justify-center">Sector Experience</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Industries We Work With
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col items-center justify-center gap-3 text-center hover:border-[#28c2ff] hover:bg-white transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      i % 2 === 0 ? 'bg-[#fef4ee] text-[#e16922]' : 'bg-[#eefaff] text-[#0284c7]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-bold text-sm text-slate-900">{ind.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Client Logos + FAQs + Enquiry Form + Other Services */}
      <ClientTicker heading="Trusted by 75+ Organizations" />

      <FAQAccordion
        faqs={consultingFaqs}
        title="Business Consulting FAQs"
        subtitle="Answers about how our consulting engagements work for startups and mid-sized companies"
      />

      <section id="get-in-touch" className="py-20 bg-slate-50/70 border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="eyebrow-orange">Consulting Enquiry</span>
              <h2 className="text-3xl font-display font-black text-slate-950">
                Start a Consulting Conversation
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Share a bit about the industry and current growth goals, and our team will reach out directly.
              </p>
            </div>
            <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form...</div>}>
              <ContactForm defaultSubject="Business Consulting Enquiry" />
            </Suspense>
          </div>
        </div>
      </section>

      <OtherServicesSection exclude="business-consulting" />
    </div>
  );
}
