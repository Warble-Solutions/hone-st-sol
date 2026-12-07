import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Globe,
  Search,
  Share2,
  Mail,
  PenTool,
  Layers,
  Video,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileDown,
  Building2,
  AlertCircle,
} from 'lucide-react';
import {
  DIGITAL_SERVICES,
  DIGITAL_CASE_STUDIES,
  getDigitalServiceBySlug,
  getDigitalCaseStudyBySlug,
  type DigitalServiceItem,
} from '@/data/digital-services';
import { DigitalServiceHeroVisual } from '@/components/DigitalVisualShowcase';
import OpenProposalButton from '@/components/OpenProposalButton';
import FAQAccordion from '@/components/FAQAccordion';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG, DIGITAL_SITE_ORIGIN, getDigitalSiteUrl } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return DIGITAL_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getDigitalServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `${DIGITAL_SITE_ORIGIN}/${service.slug}`,
    },
  };
}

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

export default async function DigitalServiceLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getDigitalServiceBySlug(slug);
  if (!service) notFound();

  const relatedCase =
    (service.relatedCaseStudySlug
      ? getDigitalCaseStudyBySlug(service.relatedCaseStudySlug)
      : undefined) || DIGITAL_CASE_STUDIES[0];
  const otherServices = DIGITAL_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. DARK STUDIO HERO BAND */}
      <section className="bg-studio-grid text-white border-b border-white/10 py-14 sm:py-18 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <Link
            href={getDigitalSiteUrl('/')}
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-slate-400 hover:text-[#28c2ff] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Digital Solutions</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: service.accent }}
                >
                  <ServiceIcon name={service.iconName} className="w-4 h-4" />
                </span>
                <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                  {service.num} &bull; {service.shortTitle}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight leading-[1.08]">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {service.heroSummary}
              </p>

              {/* 3 Outcome Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {service.outcomes.map((o) => (
                  <div
                    key={o.label}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center"
                  >
                    <div className="text-base sm:text-lg font-display font-black text-[#28c2ff] leading-none">
                      {o.metric}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 mt-1">{o.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <OpenProposalButton
                  serviceSlug={service.slug}
                  label="Get a Proposal"
                  variant="orange"
                />
                <a
                  href={SITE_CONFIG.brochures.digital}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-display font-bold text-sm transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#28c2ff]" />
                  <span>Digital Brochure</span>
                </a>
              </div>
            </div>

            {/* Bespoke Interactive UI Showcase or Studio Photography */}
            <div className="lg:col-span-7">
              <DigitalServiceHeroVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRISP WHITE BAND */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Dedicated Studio Photograph + Channels/Formats Pills */}
            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-slate-200/90 bg-[#070B14] shadow-xl">
                <Image
                  src={service.studioImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#070B14]/85 backdrop-blur-md border border-white/15 text-xs font-bold text-[#28c2ff]">
                    {service.shortTitle}
                  </span>
                  <span className="text-xs font-bold text-white">
                    6 Core Capabilities
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block">
                  Platforms, Channels &amp; Formats Supported
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.platformsAndFormats.map((pf) => (
                    <span
                      key={pf}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200/90 text-xs font-bold text-slate-800 shadow-2xs"
                    >
                      {pf}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Strategic Overview + Pain Points Eliminated */}
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-orange">Why Businesses Work With Us</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
                {service.overviewTitle}
              </h2>

              <div className="space-y-4">
                {service.overviewParagraphs.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-2 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7] block">
                  Common Problems We Fix
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.painPointsSolved.map((pain) => (
                    <div
                      key={pain}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                    >
                      <AlertCircle className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                        {pain}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOFT SLATE BAND */}
      <section className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <span className="eyebrow-cyan">Complete Scope of Work</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
                What We Deliver Under {service.shortTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Hire us for a single focused requirement or combine any of the six areas below into one plan.
              </p>
            </div>
            <OpenProposalButton
              serviceSlug={service.slug}
              label={`Customize ${service.shortTitle}`}
              variant="dark"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {service.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-8 card-clean flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-xs font-mono font-black text-white"
                    style={{ backgroundColor: idx % 2 === 0 ? '#e16922' : '#0284c7' }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-xl font-display font-black text-slate-950 leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{cap.summary}</p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {cap.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: idx % 2 === 0 ? '#e16922' : '#0284c7' }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK STUDIO BAND */}
      <section className="py-20 lg:py-24 bg-studio-grid text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: 4-Step Process + Ideal For */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                  <span className="w-6 h-0.5 bg-[#28c2ff] inline-block" />
                  How We Work
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                  From First Call to Delivery
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {service.processSteps.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl bg-[#0D1424] border border-white/10 p-6 sm:p-7 space-y-2.5"
                  >
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ff8c42]">
                      Step {st.step}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-black text-white">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>

              {/* Ideal For Profiles */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#28c2ff]">
                  <Building2 className="w-4 h-4" />
                  <span>Who Uses This Service Most</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.idealFor.map((profile) => (
                    <div
                      key={profile}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{profile}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Key Deliverables Checklist Card */}
            <div className="lg:col-span-5 rounded-3xl bg-white text-slate-950 p-8 sm:p-10 shadow-2xl space-y-6">
              <div className="space-y-2">
                <span className="eyebrow-orange">What Is Included</span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                  Deliverables Checklist
                </h3>
              </div>

              <ul className="space-y-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium text-slate-800"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: service.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 space-y-3">
                <OpenProposalButton
                  serviceSlug={service.slug}
                  label={`Request ${service.shortTitle} Proposal`}
                  variant="orange"
                  fullWidth
                />
                <p className="text-center text-xs text-slate-500">
                  Response within 1 business day from our Ahmedabad digital team
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CRISP WHITE BAND */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl bg-[#0D1424] text-white border border-slate-800 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#070B14]">
              <Image
                src={relatedCase.coverImage}
                alt={relatedCase.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424]/80 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070B14]/85 border border-white/15 text-[11px] font-mono font-bold text-[#ff8c42]">
                CASE STUDY {relatedCase.num}
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#28c2ff]">
                Proven Track Record &bull; {relatedCase.sector}
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white leading-snug">
                {relatedCase.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {relatedCase.solutionSummary}
              </p>
              <div className="grid grid-cols-3 gap-3 pt-1">
                {relatedCase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                      {m.label}
                    </span>
                    <strong className="text-xs sm:text-sm font-display font-bold text-[#28c2ff] mt-0.5 block">
                      {m.value}
                    </strong>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href={getDigitalSiteUrl(`/case-studies/${relatedCase.slug}`)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#28c2ff] hover:bg-[#0ea5e9] text-slate-950 font-display font-black text-sm transition-colors"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Service-Specific FAQs */}
      <FAQAccordion
        faqs={service.faqs}
        title={`${service.shortTitle} FAQs`}
        subtitle={`Straightforward answers on timelines, ownership, deliverables, and ongoing support`}
      />

      {/* 7. Pre-Selected Inline Enquiry Form + Explore Other 7 Digital Solutions (WITH Thumbnails) */}
      <section id="service-enquiry" className="py-20 bg-slate-50/70 border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="eyebrow-orange">Direct Enquiry</span>
              <h2 className="text-3xl font-display font-black text-slate-950">
                Discuss Your {service.shortTitle} Goals
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Share a few lines about what you need or paste your current website link, and we will get back to you promptly.
              </p>
            </div>

            <Suspense fallback={<div className="py-8 text-sm text-slate-500">Loading form...</div>}>
              <ContactForm
                defaultSubject={`Digital Enquiry: ${service.title}`}
                sourceSite="digital.honestsol.com"
              />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          <div className="text-center space-y-2">
            <span className="eyebrow-cyan justify-center">More Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950">
              Explore Other Digital Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={getDigitalSiteUrl(`/${item.slug}`)}
                className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between group"
              >
                <div className="relative h-36 w-full bg-[#070B14] overflow-hidden">
                  <Image
                    src={item.studioImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-[#070B14]/85 text-white text-[10px] font-mono font-bold">
                    {item.num}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-display font-bold text-slate-950 group-hover:text-[#0284c7] truncate">
                    {item.shortTitle}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#e16922] shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
