import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Compass,
  TrendingUp,
  Settings,
  Network,
  Users,
  CheckCircle2,
  ArrowRight,
  FileDown,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Business Consulting — From Start Up to Scale Up',
  description:
    'Business Consulting Services by Hone ST Solutions for startups, SMEs, and enterprises (INR 50 Cr. to INR 500 Cr.) — Strategic Planning, RTM/GTM Execution, Operations, and Organizational Development.',
};

const consultingPillars = [
  {
    icon: Compass,
    title: 'Strategic Planning',
    desc: 'Design a clear Strategic Plan for the organization based on research data, current market position, and the position where the organization MUST belong.',
  },
  {
    icon: TrendingUp,
    title: 'Marketing, Sales & Last-Mile RTM / GTM',
    desc: 'Create a strong brand by incorporating the organization’s strategic intent across both offline and online channels — complemented by reaching the actual consumer through a robust Route-to-Market (RTM) / Go-to-Market (GTM) plan executed to the last mile.',
  },
  {
    icon: Settings,
    title: 'Operations Excellence',
    desc: 'Ensure each operation of the business achieves excellence to stand out in the market, helping mitigate competition and handle unexpected market situations.',
  },
  {
    icon: Network,
    title: 'Organizational Development',
    desc: 'Build seamless integration across all internal departments with an unwavering, unified focus on organizational GOALS.',
  },
  {
    icon: Users,
    title: 'People Development & Succession',
    desc: 'People being the biggest asset of businesses need to be continuously upgraded and upskilled — mitigating competition while preparing a strong leadership succession plan.',
  },
];

const scaleUpOutcomes = [
  'Bring in a more professional approach',
  'Streamline systems and processes',
  'Review processes (not people) to ensure movement in the right direction',
  'Work on data-driven insights and achieve objectivity',
  'Create lasting value for customers as well as all stakeholders',
];

const industries = [
  'Renewable Energy',
  'Telecommunications',
  'Technology',
  'Retail',
  'Manufacturing',
  'Automation',
  'Trading',
  'Infrastructure',
  'FMCG',
];

export default function BusinessConsultingPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Split-Frame Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-cyan">From Start Up to Scale Up</span>

              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Ensuring Growth <span className="text-[#e16922]">&ldquo;BECAUSE&rdquo;</span> and Not <span className="text-[#0284c7]">&ldquo;IN SPITE&rdquo;</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                With high levels of complexity, change, and competition in current business scenarios, organizations need to adapt and improve constantly to stay competitive. We provide expert advice and hands-on guidance to help organizations streamline operations, achieve their goals, and solve complex business problems.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?program=Business%20Consulting%20Enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Schedule a Consulting Discussion</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.brochures.corporate}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-white text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#0284c7]" />
                  <span>Download Corporate Brochure</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-md">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/curated/business-strategy.jpg"
                    alt="Hone ST Business Consulting Strategy"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 bg-white border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    INR 50 Cr – 500 Cr Scale-Up Focus
                  </span>
                  <span className="font-bold text-[#0284c7]">75+ Enterprises</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INR 50 Cr – 500 Cr Scale-Up Focus & Process Review Philosophy */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="eyebrow-orange">Scale Up Professionally</span>

            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
              Reviewing Processes — Not People — to Move in the Right Direction
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Professional approach and structured systems/processes are essential to scale up businesses. Businesses doing sales turnover of <strong>INR 50 Cr. to INR 500 Cr.</strong> — as well as ambitious startups and SMEs — benefit from our vast corporate experience and expertise to build institutional discipline.
            </p>

            <ul className="space-y-2.5 pt-1">
              {scaleUpOutcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-xs">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/brand/business-consulting.png"
                  alt="Business Consulting Process Review"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wide Array of Consulting Services */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="eyebrow-cyan">How We Add Value</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Businesses Benefit from Our Wide Array of Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {consultingPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isOrange = idx % 2 === 0;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-50/70 rounded-2xl p-7 border border-slate-200/90 card-clean flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-white ${
                        isOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200/70 text-xs font-bold text-slate-400">
                    Practice Area 0{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-2xs space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow-orange">Cross-Industry Experience</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Industries We Work With
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We work with every industry, as the need for real-world expertise and perspective is universal. Any organization that wants to realize a specific set of outcomes and is looking to scale professionally will benefit from engaging us as a consultant.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {industries.map((ind) => (
              <div
                key={ind}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 font-display font-bold text-sm text-slate-800 text-center"
              >
                {ind}
              </div>
            ))}
          </div>

          <div>
            <Link
              href="/contact?program=Business%20Consulting%20Enquiry"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
            >
              <span>Let&rsquo;s Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
