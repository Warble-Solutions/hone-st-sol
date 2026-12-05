import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ScrollText,
  FileDown,
} from 'lucide-react';
import {
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from './SocialIcons';
import { SITE_CONFIG, getDigitalSiteUrl } from '@/lib/site-config';

export default function MainFooter() {
  const digitalUrl = getDigitalSiteUrl('/');

  return (
    <footer className="bg-white text-slate-700 pt-20 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dual-Path Inquiry Section */}
        <div id="contact-cta" className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
          {/* Organizations & SMEs */}
          <div className="rounded-2xl p-8 sm:p-10 bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#0284c7] mb-3">
                <Building2 className="w-4 h-4" />
                <span>For Organizations &amp; Entrepreneurs</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-snug">
                From Start Up to Scale Up — Systems, Processes &amp; Training
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                More than 75 organizations have benefitted from our Business Consulting Services and customized Corporate Trainings based on Training Need Identification (TNI).
              </p>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm transition-colors"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_CONFIG.brochures.corporate}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
              >
                <FileDown className="w-4 h-4 text-[#0284c7]" />
                <span>Corporate Brochure</span>
              </a>
            </div>
          </div>

          {/* Individuals & Bhagavad Gita */}
          <div className="rounded-2xl p-8 sm:p-10 bg-[#fef4ee]/60 border border-[#e16922]/25 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-[#e16922] mb-3">
                <ScrollText className="w-4 h-4" />
                <span>हर घर गीता &bull; For Individuals &amp; Families</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 tracking-tight leading-snug">
                Gita Chanting is Enchanting &amp; Our Books
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Individuals can learn The Bhagavad Gita Chanting in person, FREE of cost, at our State-of-the-Art Training Centre in Ahmedabad or from our YouTube Channel at their convenience.
              </p>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <Link
                href="/bhagavad-gita"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-display font-bold text-sm transition-colors"
              >
                <span>Explore Gita Programs</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/our-books"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-sm border border-slate-300 transition-colors"
              >
                <span>Explore Our Books</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-200">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-11 w-44">
                <Image
                  src="/logo/hone-ST-logo.webp"
                  alt="Hone ST Solutions Logo"
                  fill
                  sizes="176px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed">
              Hone ST Solutions strives to equip you with the right resources to help your business succeed in today&rsquo;s hyper competitive markets. Our team with collective experience of 50+ years will take care of all your needs.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
              <p className="font-display font-black text-[#e16922] uppercase tracking-wide">
                One Stop Solution
              </p>
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-slate-950">H</strong>armonizing <strong className="text-slate-950">O</strong>pportunities to <strong className="text-slate-950">E</strong>nhance productivity by <strong className="text-slate-950">N</strong>urturing <strong className="text-slate-950">S</strong>ynergies to <strong className="text-slate-950">T</strong>ransform organizations and Individuals
              </p>
            </div>

            <div className="pt-1 flex items-center gap-2.5 text-slate-600">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#e16922] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#0284c7] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Verticals */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#e16922]">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/bhagavad-gita" className="hover:text-[#e16922] transition-colors">
                  Bhagavad Gita Programs
                </Link>
              </li>
              <li>
                <Link href="/business-consulting" className="hover:text-[#e16922] transition-colors">
                  Business Consulting
                </Link>
              </li>
              <li>
                <Link href="/corporate-training" className="hover:text-[#e16922] transition-colors">
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link href="/corporate-training#training-centre" className="hover:text-[#e16922] transition-colors">
                  State-of-the-Art Training Centre
                </Link>
              </li>
              <li>
                <Link href="/our-books" className="hover:text-[#e16922] transition-colors font-semibold text-[#e16922]">
                  Our Books &amp; 50% CSR Cause
                </Link>
              </li>
              <li>
                <a
                  href={digitalUrl}
                  className="inline-flex items-center gap-1 font-semibold text-[#0284c7] hover:text-[#e16922] transition-colors"
                >
                  <span>Digital Solutions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Additional Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-slate-900">
              Additional Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-[#e16922] transition-colors">
                  About Us &amp; Founders
                </Link>
              </li>
              <li>
                <Link href="/about#journey" className="hover:text-[#e16922] transition-colors">
                  Our Journey
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-[#e16922] transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.brochures.corporate}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#e16922] transition-colors"
                >
                  Corporate Brochure
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e16922] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-slate-900">
              Visit &amp; Contact Us
            </h4>
            <div className="space-y-3 text-xs text-slate-600">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0284c7] shrink-0" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:text-[#e16922] transition-colors">
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <a href={SITE_CONFIG.contact.phonesHref[0]} className="block hover:text-[#e16922] transition-colors font-semibold text-slate-800">
                    {SITE_CONFIG.contact.phones[0]}
                  </a>
                  <a href={SITE_CONFIG.contact.phonesHref[1]} className="block hover:text-[#e16922] transition-colors font-semibold text-slate-800">
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Copyright &copy; {new Date().getFullYear()} {SITE_CONFIG.name} &bull; All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-800 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-800 transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/cancellation-and-returns-policy" className="hover:text-slate-800 transition-colors">
              Cancellation and Returns Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
