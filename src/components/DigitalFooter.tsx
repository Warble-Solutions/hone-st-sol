import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpLeft,
  FileDown,
} from 'lucide-react';
import {
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from './SocialIcons';
import { SITE_CONFIG, getMainSiteUrl } from '@/lib/site-config';

export default function DigitalFooter() {
  const mainUrl = getMainSiteUrl('/');

  return (
    <footer className="bg-white text-slate-700 pt-16 pb-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-200">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative h-11 w-40">
                <Image
                  src="/logo/hone-ST-logo.webp"
                  alt="Hone ST Digital Solutions"
                  fill
                  sizes="160px"
                  className="object-contain object-left"
                />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#eefaff] text-[#0284c7] border border-[#28c2ff]/40 text-[11px] font-display font-extrabold uppercase tracking-wider">
                Digital
              </span>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed">
              In the current context, businesses without digital presence are non-existent. Our Digital Solutions are helping organizations across the globe make their presence felt and be omnipresent.
            </p>

            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-[#eefaff] border border-slate-200 hover:border-[#28c2ff]/50 text-xs font-bold text-slate-800 transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#0284c7]" />
              <span>Download Digital Transformation Brochure</span>
            </a>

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

          {/* Digital Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#0284c7]">
              Digital Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/#web-app" className="hover:text-[#e16922] transition-colors">
                  Website &amp; App Development
                </Link>
              </li>
              <li>
                <Link href="/#seo-ads" className="hover:text-[#e16922] transition-colors">
                  SEO &amp; Google Ads
                </Link>
              </li>
              <li>
                <Link href="/#social-media" className="hover:text-[#e16922] transition-colors">
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link href="/#content-digitalization" className="hover:text-[#e16922] transition-colors">
                  Content Digitalization &amp; LMS
                </Link>
              </li>
              <li>
                <Link href="/#email-marketing" className="hover:text-[#e16922] transition-colors">
                  Email Marketing
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-[#0284c7] font-semibold transition-colors">
                  Digital Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Hone ST Main Verticals */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#e16922]">
              Hone ST Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href={mainUrl}
                  className="inline-flex items-center gap-1 font-semibold text-[#e16922] hover:underline"
                >
                  <ArrowUpLeft className="w-3.5 h-3.5" />
                  <span>Main Website</span>
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/bhagavad-gita')} className="hover:text-[#e16922] transition-colors">
                  Bhagavad Gita
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/business-consulting')} className="hover:text-[#e16922] transition-colors">
                  Business Consulting
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/corporate-training')} className="hover:text-[#e16922] transition-colors">
                  Corporate Training
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/our-books')} className="hover:text-[#e16922] transition-colors">
                  Our Books
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e16922] transition-colors">
                  Contact Digital Team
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

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Copyright &copy; {new Date().getFullYear()} {SITE_CONFIG.digitalName} (digital.honestsol.com) &bull; All rights reserved
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={getMainSiteUrl('/privacy-policy')} className="hover:text-slate-800 transition-colors">
              Privacy Policy
            </a>
            <a href={getMainSiteUrl('/terms-and-conditions')} className="hover:text-slate-800 transition-colors">
              Terms and Conditions
            </a>
            <a href={mainUrl} className="hover:text-[#e16922] transition-colors font-medium">
              A division of {SITE_CONFIG.name}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
