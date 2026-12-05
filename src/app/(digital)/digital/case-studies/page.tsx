import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  FileDown,
  TrendingUp,
  MonitorSmartphone,
  Mail,
  LayoutGrid,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Explore digital implementation case studies by Hone ST Digital Solutions across SEO Optimization, Website Development, and Email Marketing.',
};

const caseStudies = [
  {
    id: 'seo-renewable-energy',
    num: '01',
    title: 'SEO Optimization for a Renewable Energy Company',
    category: 'Search Engine Optimization (SEO)',
    sector: 'Renewable Energy & Engineering',
    icon: TrendingUp,
    accent: '#e16922',
    objective:
      'Strengthen organic search visibility, content relevance, and domain authority for an engineering and renewable energy organization competing in technical B2B search categories.',
    metrics: [
      { label: 'Core Focus', value: 'Technical & On-Page SEO' },
      { label: 'Target Audience', value: 'Industrial & B2B Buyers' },
      { label: 'Outcome', value: 'Sustained Organic Visibility' },
    ],
    approach: [
      'Comprehensive technical SEO audit, site structure cleanup, and indexing improvements',
      'Targeted keyword mapping around commercial renewable energy and engineering solutions',
      'On-page optimization of service pages, meta tags, headings, and internal linking',
      'Ongoing search performance tracking and content refinement to sustain organic growth',
    ],
  },
  {
    id: 'website-renewable-energy',
    num: '02',
    title: 'Website Development for a Renewable Energy Company',
    category: 'Website Development & Maintenance',
    sector: 'Renewable Energy & Engineering',
    icon: MonitorSmartphone,
    accent: '#0284c7',
    objective:
      'Create a responsive, credible corporate website that clearly communicates engineering capabilities, project track record, and seamless B2B enquiry paths.',
    metrics: [
      { label: 'Architecture', value: 'Responsive Web Platform' },
      { label: 'Experience', value: 'Fast Mobile & Desktop UX' },
      { label: 'Post-Launch', value: 'Ongoing Maintenance' },
    ],
    approach: [
      'Modern, mobile-responsive layout tailored to industrial and enterprise buyers',
      'Structured presentation of services, technical credentials, and executed projects',
      'Fast page load performance and intuitive navigation across desktop and mobile devices',
      'Integrated enquiry touchpoints and reliable ongoing maintenance support',
    ],
  },
  {
    id: 'email-renewable-energy',
    num: '03',
    title: 'Email Marketing for a Renewable Energy Company',
    category: 'Email Marketing & Lead Nurturing',
    sector: 'Renewable Energy & Engineering',
    icon: Mail,
    accent: '#e16922',
    objective:
      'Connect with prospective industrial decision-makers and existing stakeholders through structured, personalized email communication.',
    metrics: [
      { label: 'Targeting', value: 'Segmented B2B Lists' },
      { label: 'Workflow', value: 'Scheduled Drip Sequences' },
      { label: 'Tracking', value: 'Open & Click Analytics' },
    ],
    approach: [
      'Audience list segmentation for relevant, role-specific messaging',
      'Custom responsive email templates aligned with corporate brand identity',
      'Well-timed campaign scheduling and automated follow-up sequences',
      'Tracking of open rates, click-through engagement, and enquiry responses',
    ],
  },
  {
    id: 'website-consulting-training',
    num: '04',
    title: 'Website Development for a Business Consulting & Training Co',
    category: 'Multi-Vertical Corporate Platform',
    sector: 'Management Consulting & Corporate Training',
    icon: LayoutGrid,
    accent: '#0284c7',
    objective:
      'Unify consulting services, corporate training programs, publications, resources, and workshop registrations into one approachable digital destination.',
    metrics: [
      { label: 'Scope', value: 'Multi-Vertical Hub' },
      { label: 'Audiences', value: 'Enterprises & Individuals' },
      { label: 'Features', value: 'Programs, Books & Enquiries' },
    ],
    approach: [
      'Clear information architecture spanning multiple business verticals and audiences',
      'Dedicated program, book, brochure, and testimonial showcases',
      'Simple registration and contact pathways for both corporate teams and individuals',
      'Ongoing content updates, brochure hosting, and technical maintenance',
    ],
  },
];

export default function DigitalCaseStudiesPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="eyebrow-cyan">Client Success Stories</span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
            Digital Solutions <span className="text-[#e16922]">Case Studies</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            See how Hone ST Digital Solutions helps organizations build responsive websites, grow search visibility, and engage customers online.
          </p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {caseStudies.map((cs) => {
          const Icon = cs.icon;
          return (
            <div
              key={cs.id}
              id={cs.id}
              className="rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-2xs scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left 5 Cols: Clean Coded Architectural Summary Panel */}
                <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200/80 p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                      style={{ backgroundColor: cs.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-display font-black text-slate-300">
                      CASE {cs.num}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#e16922]">
                      {cs.category}
                    </span>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5">{cs.sector}</p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-200/80">
                    {cs.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between text-xs bg-white px-3.5 py-2.5 rounded-xl border border-slate-200/70"
                      >
                        <span className="text-slate-500 font-medium">{m.label}</span>
                        <strong className="text-slate-900 font-bold">{m.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 7 Cols: Objective & Deliverables */}
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 leading-snug">
                    {cs.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">Objective:</strong> {cs.objective}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      What We Delivered
                    </p>
                    <ul className="space-y-2.5">
                      {cs.approach.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?program=${encodeURIComponent(cs.category)}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      <span>Discuss a Similar Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200/90 p-8 sm:p-12 text-center space-y-5 shadow-2xs">
          <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
            Ready to Strengthen Your Organization&rsquo;s Digital Presence?
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Connect with our team or download our Digital Transformation Brochure to explore how we can partner with your business.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300 font-display font-bold text-sm transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#0284c7]" />
              <span>Download Digital Brochure</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
