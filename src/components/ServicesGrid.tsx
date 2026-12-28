import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Users,
  Award,
  CheckCircle2,
  Globe,
  ExternalLink,
} from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';

export default function ServicesGrid() {
  const digitalUrl = getDigitalSiteUrl('/');

  const coreVerticals = [
    {
      num: '01',
      eyebrow: 'हर घर गीता • @har_ghar_gita on YouTube',
      title: 'The Bhagavad Gita',
      summary:
        'Daily shloka chanting tutorials on our @har_ghar_gita YouTube channel, paired with free classes in Ahmedabad, corporate workshops, and story editions for every age.',
      image: '/images/gallery/live-session-07.jpg',
      href: '/bhagavad-gita',
      cta: 'Explore Bhagavad Gita',
      youtubeCta: true,
      accent: 'orange' as const,
      highlights: [
        'Daily shloka chanting & meaning tutorials on @har_ghar_gita (YouTube)',
        'FREE weekly Gita Chanting classes for Adults & Children in Ahmedabad',
        'Corporate workshop "Discover the Arjuna in You" & books (50% to girls’ education)',
      ],
    },
    {
      num: '02',
      eyebrow: 'Start Up to Scale Up • INR 50 Cr – 500 Cr',
      title: 'Business Consulting',
      summary:
        'Hands-on guidance that reviews processes rather than blaming people, helping mid-sized companies put clear systems and field discipline in place.',
      image: '/images/curated/business-strategy.jpg',
      href: '/business-consulting',
      cta: 'Explore Business Consulting',
      accent: 'cyan' as const,
      highlights: [
        'Practical Strategic Planning & market positioning',
        'Ground-level Route-to-Market (RTM) & Go-to-Market (GTM) execution',
        'Operations SOPs & second-line leadership mentoring',
      ],
    },
    {
      num: '03',
      eyebrow: 'Training Need Identification (TNI)',
      title: 'Corporate Training',
      summary:
        'Interactive workshops led by trainers with over 100 years of combined corporate experience, built around the real challenges managers face every day.',
      image: '/images/gallery/live-session-10.jpg',
      href: '/corporate-training',
      cta: 'Explore Corporate Training',
      accent: 'orange' as const,
      highlights: [
        'Sales & Marketing programs for middle management & SMEs',
        '7 Habits, Finance for Non-Finance, Ownership & Public Speaking',
        'Modern Ahmedabad Training Centre with a 75" Smart Board',
      ],
    },
  ];

  const metrics = [
    { icon: Building2, value: '75+', label: 'Organizations Served', color: '#e16922' },
    { icon: Users, value: '25,000+', label: 'Individuals Reached', color: '#0284c7' },
    { icon: Award, value: '100+ Yrs', label: 'Faculty Experience', color: '#e16922' },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-white border-b border-slate-200/80 scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
        {/* Foundation Quote + 3-Stat Strip */}
        <div className="space-y-10 text-center">
          <div className="space-y-3 max-w-4xl mx-auto">
            <span className="eyebrow-orange justify-center">Since 2018 &bull; One Stop Solution</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight leading-tight">
              &ldquo;WHAT MIND CAN CONCEIVE, <span className="text-[#e16922]">MAN CAN ACHIEVE</span>&rdquo;
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-center gap-4 shadow-2xs"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: m.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-3xl sm:text-4xl font-display font-black text-slate-950 leading-none">
                      {m.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mt-1.5">
                      {m.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Heading */}
        <div className="text-center space-y-2.5 max-w-3xl mx-auto">
          <span className="eyebrow-cyan justify-center">What We Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
            Our Business Verticals
          </h2>
        </div>

        {/* 3 Alternating Split Rows */}
        <div className="space-y-12 lg:space-y-16">
          {coreVerticals.map((v, idx) => {
            const imageOnRight = idx % 2 === 1;
            const isOrange = v.accent === 'orange';
            return (
              <div
                key={v.num}
                className="rounded-3xl bg-slate-50/70 border border-slate-200/90 overflow-hidden shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Visual Half */}
                  <div
                    className={`lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] bg-slate-200 overflow-hidden ${
                      imageOnRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Image
                      src={v.image}
                      alt={v.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-sm text-sm font-display font-black text-slate-950 shadow-sm">
                      {v.num}
                    </span>
                  </div>

                  {/* Content Half */}
                  <div
                    className={`lg:col-span-6 p-8 sm:p-12 lg:p-14 bg-white flex flex-col justify-center space-y-6 ${
                      imageOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className={isOrange ? 'eyebrow-orange' : 'eyebrow-cyan'}>
                      {v.eyebrow}
                    </span>

                    <h3 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
                      {v.title}
                    </h3>

                    <p className="text-base text-slate-600 leading-relaxed">
                      {v.summary}
                    </p>

                    <ul className="space-y-3 pt-1">
                      {v.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 text-sm font-semibold text-slate-800"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isOrange ? 'text-[#e16922]' : 'text-[#0284c7]'
                            }`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={v.href}
                        className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-display font-bold text-sm text-white transition-colors shadow-sm ${
                          isOrange
                            ? 'bg-[#e16922] hover:bg-[#c95919]'
                            : 'bg-[#0284c7] hover:bg-[#0369a1]'
                        }`}
                      >
                        <span>{v.cta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {'youtubeCta' in v && v.youtubeCta && (
                        <a
                          href={SITE_CONFIG.socials.youtube}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-sm transition-colors shadow-sm"
                        >
                          <YouTubeIcon className="w-4 h-4" />
                          <span>Watch @har_ghar_gita</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Bridge Banner to Hone ST Digital Solutions */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 shadow-lg overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
                <Globe className="w-4 h-4" />
                <span>Digital Division &bull; Hone ST Digital Solutions</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black tracking-tight">
                AI Automation, SEO / AEO / GEO, Web Software &amp; LMS
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Visit our dedicated Digital Solutions site for AI Agents &amp; Workflow Automation, SEO / AEO / GEO search visibility, Web, App &amp; Custom Software, and Interactive LMS &amp; Content Digitization.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={digitalUrl}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#28c2ff] hover:bg-[#0284c7] text-slate-950 hover:text-white font-display font-black text-sm transition-colors shadow-md"
              >
                <span>Visit Digital Solutions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Shloka 18.66 Floral Banner */}
        <div className="max-w-4xl mx-auto pt-4">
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
  );
}
