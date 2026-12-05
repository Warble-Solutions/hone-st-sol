'use client';

import React, { useState } from 'react';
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
  Send,
  Phone,
  TrendingUp,
  MonitorSmartphone,
  LayoutGrid,
} from 'lucide-react';
import ClientTicker from '@/components/ClientTicker';
import FAQAccordion from '@/components/FAQAccordion';
import { SITE_CONFIG } from '@/lib/site-config';

const digitalPillars = [
  {
    id: 'web-app',
    num: '01',
    title: 'Website & App Development',
    subtitle: 'Responsive Websites, Mobile Apps & Ongoing Maintenance',
    desc: 'We build responsive websites and custom web/mobile applications for a sleek, engaging online presence — backed by reliable ongoing support and maintenance so your business stays fast, secure, and accessible.',
    icon: Globe,
    accent: '#e16922',
    points: [
      'Responsive corporate websites tailored to your brand identity',
      'Custom mobile & web application development',
      'Ongoing website & app support and maintenance',
      'Fast loading, mobile-friendly & enquiry-focused layouts',
    ],
  },
  {
    id: 'seo-ads',
    num: '02',
    title: 'SEO & Google Ads',
    subtitle: 'Search Engine Optimization & Paid Search Visibility',
    desc: 'Boost traffic and visibility with our expert SEO strategies and targeted Google Ads campaigns — helping customers find your business right when they are searching online.',
    icon: Search,
    accent: '#0284c7',
    points: [
      'On-page, technical & local Search Engine Optimization (SEO)',
      'Targeted Google Ads campaigns for high-intent enquiries',
      'Keyword research & competitor visibility tracking',
      'Clear monthly reporting on rankings, traffic & leads',
    ],
  },
  {
    id: 'social-media',
    num: '03',
    title: 'Social Media Marketing & Management',
    subtitle: 'Rebuild & Grow Your Personal or Corporate Image Online',
    desc: 'Grow your brand with targeted social media campaigns that drive engagement. Rebuild your personal or corporate image on the web — we help strengthen your name and promote the positive across platforms.',
    icon: Share2,
    accent: '#e16922',
    points: [
      'End-to-end social media channel management & calendars',
      'Targeted social campaigns across LinkedIn, Instagram & Facebook',
      'Executive & corporate reputation building',
      'Consistent audience engagement and community growth',
    ],
  },
  {
    id: 'content-digitalization',
    num: '04',
    title: 'Content Digitalization & LMS Courses',
    subtitle: 'Convert Physical Materials into Searchable Digital & E-Learning Assets',
    desc: 'Transform your physical content into digital formats with our content digitization services. We ensure that your materials are easily accessible, organized, and ready for the digital age — including interactive LMS courses.',
    icon: Layers,
    accent: '#0284c7',
    points: [
      'Scanning and converting documents to clean digital formats',
      'Optical Character Recognition (OCR) for searchable text',
      'Digital archiving & multi-platform file formatting',
      'LMS Interactive Courses & secure storage solutions',
    ],
  },
  {
    id: 'email-marketing',
    num: '05',
    title: 'Email Marketing',
    subtitle: 'Nurture Leads & Engage Customers Personally',
    desc: 'Our tailored email marketing solutions help you connect with your audience on a personal level. From crafting compelling newsletters to automating drip campaigns, we drive engagement through strategic, well-timed emails.',
    icon: Mail,
    accent: '#e16922',
    points: [
      'List segmentation for targeted messaging',
      'Automated drip campaigns to nurture leads',
      'Engaging templates designed for conversions',
      'A/B testing & detailed analytics on open rates, clicks and conversions',
    ],
  },
  {
    id: 'video-creation',
    num: '06',
    title: 'Video Creation & Editing',
    subtitle: 'Visual Storytelling for YouTube, Social & Corporate Training',
    desc: 'Bring your brand’s story to life with our video creation and editing services. Whether you need promotional videos, tutorials, or corporate storytelling, we craft captivating videos that inspire your audience.',
    icon: Video,
    accent: '#0284c7',
    points: [
      'Scriptwriting and concept development',
      'High-definition filming and sound production',
      'Professional editing with transitions, effects & soundtracks',
      'Animation, motion graphics & YouTube/social optimization',
    ],
  },
  {
    id: 'brochure-graphic',
    num: '07',
    title: 'Brochure & Graphic Designing',
    subtitle: 'Visual Identity for Both Digital Distribution & Print',
    desc: 'Make a lasting impression with our custom brochure and graphic design services. We create visually clear, professional brochures and creatives that communicate your brand’s message effectively.',
    icon: PenTool,
    accent: '#e16922',
    points: [
      'Eye-catching layouts with high-quality visuals',
      'Custom designs tailored to your brand identity',
      'Multiple formats ready for digital sharing and print',
      'Clear, structured layouts for effortless readability',
    ],
  },
  {
    id: 'blog-transformation',
    num: '08',
    title: 'SEO Blog Writing & Digital Transformation',
    subtitle: 'Consistent Thought Leadership & Modernized Workflows',
    desc: 'Boost your brand with SEO-optimized, engaging blog content while modernizing day-to-day business workflows so your organization stays ahead in today’s fast-paced, ever-evolving digital world.',
    icon: FileText,
    accent: '#0284c7',
    points: [
      'SEO-optimized, industry-relevant blog & article writing',
      'Corporate website copywriting & content refreshes',
      'Practical digital transformation for SMEs & enterprises',
      'Process digitization & CRM/enquiry workflow setup',
    ],
  },
];

const caseStudiesPreview = [
  {
    slug: 'seo-renewable-energy',
    title: 'SEO Optimization for a Renewable Energy Company',
    category: 'Search Engine Optimization',
    sector: 'Renewable Energy & Engineering',
    icon: TrendingUp,
    accent: '#e16922',
    highlight: 'Sustained organic keyword rankings & qualified B2B search enquiries',
    summary:
      'Technical site optimization, keyword architecture, and content structuring for an industrial renewable energy enterprise.',
  },
  {
    slug: 'website-renewable-energy',
    title: 'Website Development for a Renewable Energy Company',
    category: 'Website Development',
    sector: 'Renewable Energy & Engineering',
    icon: MonitorSmartphone,
    accent: '#0284c7',
    highlight: 'Responsive corporate platform with streamlined B2B enquiry pathways',
    summary:
      'Designed and delivered a modern corporate web platform showcasing technical capabilities, executed projects, and client trust.',
  },
  {
    slug: 'email-renewable-energy',
    title: 'Email Marketing for a Renewable Energy Company',
    category: 'Email Marketing',
    sector: 'Renewable Energy & Engineering',
    icon: Mail,
    accent: '#e16922',
    highlight: 'Segmented B2B newsletters & automated follow-up sequences',
    summary:
      'Structured audience segmentation, custom brand templates, and drip campaigns with measurable open and click engagement.',
  },
  {
    slug: 'website-consulting-training',
    title: 'Website Development for a Business Consulting & Training Co',
    category: 'Corporate Web Platform',
    sector: 'Management Consulting & Training',
    icon: LayoutGrid,
    accent: '#0284c7',
    highlight: 'Unified multi-vertical portal for consulting, training & publications',
    summary:
      'Consolidated multiple service verticals, program registrations, book showcases, and downloadable brochures into one clean platform.',
  },
];

const digitalFaqs = [
  {
    q: 'Why does Hone ST Solutions emphasize an omnipresent digital presence?',
    a: 'In the current context, businesses without a digital presence are virtually non-existent to modern buyers. Digital solutions connect your business with customers right when they are online — across search engines, social platforms, email, and mobile devices — and are effective across every industry.',
  },
  {
    q: 'Do you provide ongoing website and app maintenance after launch?',
    a: 'Yes. Support & Maintenance is a core part of our Website and App Development offering. We take care of regular updates, content changes, performance checks, and security so your team can focus on running the business.',
  },
  {
    q: 'What is included in Content Digitalization and LMS Interactive Courses?',
    a: 'We convert physical manuals, books, documents, and training materials into clean digital formats using scanning, Optical Character Recognition (OCR) for searchable text, digital archiving, multi-platform formatting, and interactive LMS e-learning courses.',
  },
  {
    q: 'Can we engage Hone ST Digital Solutions for a single service like SEO, Brochure Design, or Email Marketing?',
    a: 'Absolutely. Whether you need a complete digital transformation or a focused engagement such as SEO, Google Ads, Social Media Management, Email Marketing, Video Editing, or Brochure Designing, we tailor the scope to your specific goals.',
  },
];

export default function DigitalHomePage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Website & App Development',
    'SEO & Google Ads',
  ]);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== title));
      }
    } else {
      setSelectedServices([...selectedServices, title]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Split-Frame Hero */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-18 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-cyan">Hone ST Digital Solutions</span>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Helping Organizations Make Their Digital Presence{' '}
                <span className="text-[#e16922]">Felt &amp; Omnipresent</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                In the current context, businesses without digital presence are non-existent. At <strong>Hone ST Solutions</strong>, we provide innovative, result-driven digital solutions — connecting your business with customers online and helping you achieve your goals efficiently and confidently.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm shadow-sm transition-all"
                >
                  <span>Discuss Your Digital Needs</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.brochures.digital}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-white text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
                >
                  <FileDown className="w-4 h-4 text-[#0284c7]" />
                  <span>Digital Brochure</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-md">
                <div className="relative aspect-[16/10] w-full bg-slate-50">
                  <Image
                    src="/images/curated/digital-engineering.jpg"
                    alt="Hone ST Digital Solutions Architecture"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 bg-white border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    Web &bull; Mobile &bull; Search &bull; Digitization
                  </span>
                  <span className="font-bold text-[#0284c7]">8 Core Pillars</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Service Lineup (Clean Architectural Cards) */}
      <section id="services-breakdown" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="eyebrow-orange">Our Digital Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
            Comprehensive Digital Solutions for Every Industry
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            With a customer-centric approach and a proven track record of success, our experienced team partners with you at every step to drive meaningful change and growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {digitalPillars.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-8 card-clean flex flex-col justify-between space-y-6 scroll-mt-24"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                      style={{ backgroundColor: service.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-display font-black text-slate-300">
                      {service.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-black text-slate-950">
                      {service.title}
                    </h3>
                    <p className="text-xs font-bold text-[#0284c7] mt-1">{service.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {service.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#enquiry"
                  onClick={() => {
                    if (!selectedServices.includes(service.title)) {
                      setSelectedServices([...selectedServices, service.title]);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-slate-100 hover:bg-[#e16922] hover:text-white text-slate-800 text-xs font-bold text-center block transition-colors"
                >
                  Enquire About {service.title} &rarr;
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case Studies Section (Crisp Native Cards — Zero Canva Flyers) */}
      <section id="case-studies" className="py-20 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="eyebrow-cyan">Proven Track Record</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                Digital Case Studies
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Real client engagements across Website Development, Search Engine Optimization (SEO), and Email Marketing.
              </p>
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>View Detailed Case Studies</span>
              <ArrowRight className="w-4 h-4 text-[#28c2ff]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudiesPreview.map((cs, idx) => {
              const Icon = cs.icon;
              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies#${cs.slug}`}
                  className="bg-slate-50/70 rounded-2xl border border-slate-200/90 p-7 card-clean flex flex-col justify-between space-y-5 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: cs.accent }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#e16922] block">
                            {cs.category}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {cs.sector}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-display font-black text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-slate-950 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {cs.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-slate-700">
                      {cs.highlight}
                    </span>
                    <span className="text-xs font-bold text-[#0284c7] shrink-0 inline-flex items-center gap-1">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital Transformation Brochure Spotlight */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                Official Resource
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                Download Our Digital &amp; Content Transformation Brochure
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Explore our complete capabilities in Content Digitalization, OCR archiving, LMS Interactive Courses, Website &amp; App Development, SEO, and Social Media Growth in a concise PDF overview.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={SITE_CONFIG.brochures.digital}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Brochure (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Client Strip */}
      <ClientTicker />

      {/* Interactive Digital Enquiry Form */}
      <section id="enquiry" className="py-20 bg-slate-50/70 relative scroll-mt-20">
        <div id="audit" className="scroll-mt-24" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-xs">
            <div className="max-w-2xl mb-8 space-y-2.5">
              <span className="eyebrow-orange">Happy to Help</span>
              <h2 className="text-3xl font-display font-black text-slate-950 tracking-tight">
                Tell Us Which Digital Services You Need
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select one or more services below and share your contact details — our team will get in touch to understand your goals and share a tailored plan.
              </p>
            </div>

            {/* Service Chips */}
            <div className="space-y-3 mb-8">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block">
                1. Select Services of Interest
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {digitalPillars.map((s) => {
                  const isSelected = selectedServices.includes(s.title);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleService(s.title)}
                      className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#e16922] bg-[#e16922] text-white shadow-xs'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-white' : 'text-slate-300'
                        }`}
                      />
                      <span className="text-xs sm:text-sm font-bold">{s.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-bold text-emerald-950">
                  Thank You — Your Digital Enquiry Has Been Noted
                </h3>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                  We have recorded your interest in <strong>{selectedServices.join(', ')}</strong>. Our team will reach out to <strong>{email}</strong> / <strong>{phone}</strong> shortly, or you can call us directly at{' '}
                  <strong>{SITE_CONFIG.contact.phones[0]}</strong>.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                      `Digital Solutions Enquiry — ${company || name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nEmail: ${email}\nServices: ${selectedServices.join(', ')}\n\n${notes}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider"
                  >
                    <span>Send via Email Client</span>
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[0]}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-emerald-300 text-emerald-900 text-xs font-bold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call {SITE_CONFIG.contact.phones[0]}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 pt-6 border-t border-slate-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company Name"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98240 04696"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Project Details / Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your website, app, SEO, or content digitization requirement..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Digital Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <div id="faqs" className="scroll-mt-20">
        <FAQAccordion
          faqs={digitalFaqs}
          title="Digital Solutions FAQs"
          subtitle="Answers to common questions about our website, marketing, maintenance, and content digitalization services"
        />
      </div>
    </div>
  );
}
