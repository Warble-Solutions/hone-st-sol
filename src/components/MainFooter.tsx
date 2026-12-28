import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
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
    <footer className="bg-white text-slate-700 border-t border-slate-200">
      {/* "Happy to Help" Banner (Matches Live Site Pre-Footer CTA) */}
      <div className="bg-[#fef4ee]/70 border-b border-slate-200/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1.5">
            <span className="eyebrow-orange justify-center sm:justify-start">
              Let&rsquo;s Get in Touch
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950 tracking-tight">
              Happy to Help
            </h2>
            <p className="text-sm text-slate-600">
              Connect with us for Bhagavad Gita programs, Business Consulting, Corporate Trainings, or Training Centre bookings.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm shadow-sm transition-colors shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer Columns (Matches Live Site Footer Structure) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-16 w-[124px]">
                <Image
                  src="/logo/hone-ST-logo.webp"
                  alt="Hone ST Solutions Logo"
                  fill
                  sizes="130px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed">
              Hone ST Solutions strives to equip businesses and individuals with the right systems and training to succeed in today&rsquo;s hyper competitive markets. Our team brings over 50+ years of collective corporate leadership experience.
            </p>

            <div className="pt-1 flex items-center gap-2.5 text-slate-600">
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
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-[#e16922] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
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

          {/* Column 2: Visit */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#e16922]">
              Visit
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/bhagavad-gita" className="hover:text-[#e16922] transition-colors">
                  Bhagavad Gita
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
                <Link href="/programs" className="hover:text-[#e16922] transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/our-books" className="hover:text-[#e16922] transition-colors">
                  Our Books
                </Link>
              </li>
              <li>
                <Link href="/training-center" className="hover:text-[#e16922] transition-colors">
                  Training Centre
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

          {/* Column 3: Additional Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-slate-900">
              Additional Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-[#e16922] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#e16922] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#e16922] transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#e16922] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-[#e16922] transition-colors">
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
                  Brochure
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2.5">
              <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-slate-900">
                Policies
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#e16922] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-[#e16922] transition-colors">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/cancellation-and-returns-policy" className="hover:text-[#e16922] transition-colors">
                    Cancellation and Returns Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0284c7] shrink-0" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:text-[#e16922] transition-colors">
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2 font-semibold text-slate-800">
                <Phone className="w-4 h-4 text-[#e16922] shrink-0" />
                <span>
                  <a href={SITE_CONFIG.contact.phonesHref[0]} className="hover:text-[#e16922]">
                    {SITE_CONFIG.contact.phones[0]}
                  </a>{' '}
                  /{' '}
                  <a href={SITE_CONFIG.contact.phonesHref[1]} className="hover:text-[#e16922]">
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Snippet with Round Hone ST Logo Next to Company Name */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-slate-700 text-center">
          <span>
            Copyright &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved. | Powered by
          </span>
          <Link href="/" className="inline-flex items-center gap-2 font-display font-bold text-slate-950 hover:text-[#e16922] transition-colors">
            <Image
              src="/logo/honest-footer-round.png"
              alt="Hone ST Solutions Logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain inline-block"
            />
            <span>{SITE_CONFIG.name}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
