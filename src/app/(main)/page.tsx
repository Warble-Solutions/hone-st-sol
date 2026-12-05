import React from 'react';
import Link from 'next/link';
import HeroRollingBanner from '@/components/HeroRollingBanner';
import TrustBar from '@/components/TrustBar';
import HonestBlueprintSection from '@/components/HonestBlueprintSection';
import ServicesGrid from '@/components/ServicesGrid';
import SignatureProgram from '@/components/SignatureProgram';
import ClientTicker from '@/components/ClientTicker';
import TestimonialsSection from '@/components/TestimonialsSection';
import VideoWisdom from '@/components/VideoWisdom';
import FAQAccordion from '@/components/FAQAccordion';
import { ArrowRight, ArrowUpRight, Globe, Building2 } from 'lucide-react';
import { getDigitalSiteUrl } from '@/lib/site-config';

export default function HomePage() {
  const digitalUrl = getDigitalSiteUrl('/');

  const homeFaqs = [
    {
      q: 'What does Hone ST Solutions stand for?',
      a: 'Our Business Verticals help in providing a One Stop Solution to organizations and individuals by Harmonizing Opportunities to Enhance productivity by Nurturing Synergies to Transform organizations and Individuals. Since 2018, we have added value to 75+ organizations and 25,000+ individuals.',
    },
    {
      q: 'How does "Discover the Arjuna in You" benefit corporate teams?',
      a: 'Organizations today face challenges around Ownership, Leadership, Communication, Values, Speed, Negotiation, and Productivity. Rooted in Shrimad Bhagavad Gita (and our in-depth research on Chapter 18), "Discover the Arjuna in You" helps individuals live and work by DESIGN rather than DEFAULT — increasing individual focus and organizational productivity.',
    },
    {
      q: 'Are the Bhagavad Gita chanting classes genuinely free of cost?',
      a: 'Yes. In alignment with our vision of "हर घर गीता" (Har Ghar Gita), individuals and children can learn Shrimad Bhagavad Gita chanting in person, FREE of cost, at our State-of-the-Art Training Centre in Makarba, Ahmedabad, or learn anytime from our free YouTube playlist.',
    },
    {
      q: 'What kind of businesses benefit from your Business Consulting services?',
      a: 'From Start Up to Scale Up — we mentor startups, SMEs, and enterprises (especially those with INR 50 Cr. to INR 500 Cr. turnover) across industries to bring in a professional approach, review processes rather than people, streamline operations, and execute RTM/GTM plans down to the last mile.',
    },
    {
      q: 'How are proceeds from your Bhagavad Gita books utilized?',
      a: '50% of the proceeds from "Bhagavad Gita – A Story" (English & Hindi) and our publications are utilized directly towards sponsoring education for the girl child and underprivileged children.',
    },
  ];

  return (
    <div className="space-y-0">
      {/* 1. Crisp Split-Frame Rolling Hero */}
      <HeroRollingBanner />

      {/* 2. Key Metrics Strip */}
      <TrustBar />

      {/* 3. Guiding Philosophy & Native Hone ST Blueprint */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow-orange">Our Guiding Philosophy</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-tight">
              &ldquo;What Mind Can Conceive, <span className="text-[#e16922]">Man Can Achieve</span>&rdquo;
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Germination of an idea in the year 2018 has resulted in adding value to <strong>75+ organizations</strong> and <strong>25,000+ individuals</strong>. This has been made possible by countless boardroom strategies executed on the ground, training, and mentoring of the workforce spanning over <strong>100 years</strong> — resulting in experience, expertise, empathy, and exuberance that build highly productive teams and great places to work.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white text-sm font-semibold transition-colors"
              >
                <span>About Hone ST &amp; Founders</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/corporate-training#training-centre"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold border border-slate-200 transition-colors"
              >
                <Building2 className="w-4 h-4 text-[#0284c7]" />
                <span>Explore Our Training Centre</span>
              </Link>
            </div>
          </div>

          <HonestBlueprintSection />
        </div>
      </section>

      {/* 4. Core Business Verticals Showcase */}
      <ServicesGrid />

      {/* 5. Signature Program & Books Spotlight */}
      <SignatureProgram />

      {/* 6. Real Client Logos & Institutional Engagements */}
      <ClientTicker />

      {/* 7. Authentic Testimonials */}
      <TestimonialsSection />

      {/* 8. YouTube Chanting Tutorials & Talks */}
      <VideoWisdom />

      {/* 9. Frequently Asked Questions */}
      <FAQAccordion
        faqs={homeFaqs}
        title="Frequently Asked Questions"
        subtitle="Learn more about our Bhagavad Gita initiatives, Business Consulting, and Corporate Trainings"
      />

      {/* 10. Clean Bridge Card to digital.honestsol.com */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#eefaff] text-[#0284c7] border border-[#28c2ff]/30 flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7] mb-1">
                  Dedicated Digital Division &bull; digital.honestsol.com
                </div>
                <h3 className="text-xl font-display font-extrabold text-slate-900">
                  Looking for Website Development, SEO, Social Media or Content Digitalization?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Explore our dedicated Digital Solutions portal helping organizations across industries make their presence felt online.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={digitalUrl}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Visit Digital Solutions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#e16922]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
