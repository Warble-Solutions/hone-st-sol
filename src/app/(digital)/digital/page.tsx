import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Globe,
  Search,
  Share2,
  Mail,
  FileText,
  Video,
  PenTool,
  Layers,
  ArrowRight,
  CheckCircle2,
  FileDown,
  TrendingUp,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import OtherServicesSection from '@/components/OtherServicesSection';
import OpenProposalButton from '@/components/OpenProposalButton';
import { DigitalHeroShowcase } from '@/components/DigitalVisualShowcase';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';
import {
  DIGITAL_SERVICES,
  DIGITAL_CASE_STUDIES,
  type DigitalServiceItem,
} from '@/data/digital-services';

function ServiceIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: DigitalServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'globe':
      return <Globe className={className} />;
    case 'search':
      return <Search className={className} />;
    case 'share':
      return <Share2 className={className} />;
    case 'mail':
      return <Mail className={className} />;
    case 'pen':
      return <PenTool className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'video':
      return <Video className={className} />;
    case 'file':
      return <FileText className={className} />;
  }
}

const digitalFaqs = [
  {
    q: 'Do you provide ongoing website and app maintenance after launch?',
    a: 'Yes. Support and Maintenance is a core part of our work, covering text/photo updates, security checks, backups, and new pages whenever you need them.',
  },
  {
    q: 'What is included in Content Digitalization and Online LMS Courses?',
    a: 'We scan printed manuals, books, and records into keyword-searchable OCR files and turn classroom training materials into structured online LMS courses with quizzes.',
  },
  {
    q: 'Can we hire Hone ST Digital Solutions for just one service like SEO or a Brochure?',
    a: 'Yes. Each of our 8 services can be taken individually with a clear, standalone scope, or combined into a monthly plan.',
  },
  {
    q: 'How soon do you reply after we send an enquiry?',
    a: 'Our team in Ahmedabad replies within 1 business day with a clear scope, timeline, and pricing estimate.',
  },
];

export default function DigitalHomePage() {
  const proofPillars = [
    {
      icon: TrendingUp,
      title: 'Built Around Real Enquiries',
      desc: 'Fast pages, focused search ads, and clear contact forms built so real buyers reach out.',
      color: '#e16922',
    },
    {
      icon: Sparkles,
      title: 'Consistent Across Every Channel',
      desc: 'Your website, Google presence, LinkedIn, Instagram, videos, and brochures all look like one sharp company.',
      color: '#0284c7',
    },
    {
      icon: ShieldCheck,
      title: 'Dependable Ongoing Support',
      desc: 'One accountable team handling design, launch, content updates, backups, and maintenance.',
      color: '#e16922',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. DARK STUDIO HERO BAND (Stripe-Inspired High-Contrast Obsidian) */}
      <section className="bg-studio-grid text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-26 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left 5 Cols: Outcome-Led Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                <span className="w-6 h-0.5 bg-[#28c2ff] inline-block" />
                <span>Hone ST Digital Solutions</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-display font-black tracking-tight leading-[1.06] text-white">
                Websites, Search &amp; Content Built for{' '}
                <span className="text-[#28c2ff]">Real Business Growth</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Website and App Development, SEO, Google Ads, Social Media, Email Marketing, Brochures, Video Editing, and Content Digitalization, handled clearly from start to ongoing maintenance.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <OpenProposalButton label="Get a Proposal" variant="orange" />
                <a
                  href="#services-breakdown"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-display font-bold text-sm transition-colors"
                >
                  <span>Explore 8 Services</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-display font-black text-white">8</div>
                  <div className="text-[11px] font-semibold text-slate-400">Growth Verticals</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-black text-[#28c2ff]">75+</div>
                  <div className="text-[11px] font-semibold text-slate-400">Organizations</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-black text-[#ff8c42]">AMC</div>
                  <div className="text-[11px] font-semibold text-slate-400">Ongoing Support</div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Live Interactive Digital Growth Showcase */}
            <div className="lg:col-span-7">
              <DigitalHeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRISP WHITE BAND: Proof Pillars + 8 Service Cards */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          {/* 3 Outcome Proof Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proofPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-7 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                    style={{ backgroundColor: p.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-black text-slate-950">{p.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          {/* 8 Digital Solutions Cards */}
          <div id="services-breakdown" className="space-y-10 scroll-mt-24">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
              <div className="space-y-2.5 max-w-2xl">
                <span className="eyebrow-orange">8 Specialized Growth Verticals</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
                  Our Digital Solutions
                </h2>
                <p className="text-sm sm:text-base text-slate-600">
                  Click any vertical below to explore its complete 6-module scope, execution roadmap, deliverables, and FAQs.
                </p>
              </div>
              <OpenProposalButton label="Build Your Package" variant="dark" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {DIGITAL_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={getDigitalSiteUrl(`/${svc.slug}`)}
                  className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full bg-[#070B14] overflow-hidden">
                      <Image
                        src={svc.studioImage}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#070B14]/85 backdrop-blur-sm border border-white/15 text-white text-[10px] font-mono font-bold">
                        {svc.num}
                      </span>
                      <span
                        className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md"
                        style={{ backgroundColor: svc.accent }}
                      >
                        <ServiceIcon name={svc.iconName} className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-display font-black text-slate-950 group-hover:text-[#0284c7] transition-colors leading-snug">
                        {svc.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold leading-snug">
                        {svc.tagline}
                      </p>
                      <ul className="space-y-1.5 pt-2.5 border-t border-slate-100">
                        {svc.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: svc.accent }}
                            />
                            <span className="line-clamp-2">{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-[#e16922] group-hover:text-[#0284c7] transition-colors">
                      <span>Explore Full Scope</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {svc.capabilities.length} Modules
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK STUDIO BAND: Case Studies + Digital Brochure */}
      <section
        id="case-studies"
        className="py-20 lg:py-24 bg-studio-grid text-white border-y border-white/10 scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                <span className="w-6 h-0.5 bg-[#28c2ff] inline-block" />
                Proven Client Results
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight">
                Case Studies
              </h2>
            </div>

            <Link
              href={getDigitalSiteUrl('/case-studies')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#28c2ff]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={getDigitalSiteUrl(`/case-studies/${cs.slug}`)}
                className="rounded-3xl bg-[#0D1424] border border-white/10 hover:border-[#28c2ff]/50 overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="relative h-44 w-full bg-[#070B14] overflow-hidden">
                    <Image
                      src={cs.coverImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#070B14]/85 border border-white/15 text-[10px] font-mono font-bold text-white">
                      CASE {cs.num}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#ff8c42] block">
                      {cs.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-display font-bold text-white leading-snug group-hover:text-[#28c2ff] transition-colors">
                      {cs.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cs.metrics.slice(0, 2).map((m) => (
                        <span
                          key={m.label}
                          className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold text-slate-300"
                        >
                          {m.value}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#28c2ff] group-hover:text-[#ff8c42] transition-colors">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Digital Brochure Strip */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ff8c42]">
                Capabilities Deck
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-black text-white">
                Download Our Digital Transformation Brochure
              </h3>
            </div>
            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-display font-bold text-sm transition-colors shrink-0"
            >
              <FileDown className="w-4 h-4 text-[#0284c7]" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. CRISP WHITE BAND: Client Logos + FAQs */}
      <ClientTicker heading="Our Clients" />

      <div id="faqs" className="scroll-mt-20">
        <FAQAccordion
          faqs={digitalFaqs}
          title="Digital Solutions FAQs"
          subtitle="Clear answers on deliverables, maintenance, and turnaround"
        />
      </div>

      {/* 5. Bridge Back to Main Hone ST Verticals */}
      <OtherServicesSection exclude="digital-solutions" fromDigitalSubdomain />
    </div>
  );
}
