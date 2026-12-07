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
import OpenProposalButton from './OpenProposalButton';
import { SITE_CONFIG, getMainSiteUrl, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_SERVICES } from '@/data/digital-services';

export default function DigitalFooter() {
  const mainUrl = getMainSiteUrl('/');

  return (
    <footer className="bg-[#070B14] text-slate-300 border-t border-white/10">
      {/* Dark Studio Pre-Footer Conversion Band */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#0B1222] via-[#0F182D] to-[#0B1222] py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
              <span className="w-6 h-0.5 bg-[#28c2ff] inline-block" />
              Ready to Grow Online
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
              Need a Faster Website, Better Search Rankings or Clearer Content?
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Tell us what you want to build or improve, and our team in Ahmedabad will share a clear, practical plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <OpenProposalButton label="Start a Project" variant="orange" />
            <Link
              href={getDigitalSiteUrl('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-display font-bold text-sm transition-colors"
            >
              <span>Contact Team</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Dark Studio Footer Columns */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={getDigitalSiteUrl('/')} className="inline-flex items-center gap-3">
              <div className="bg-white rounded-xl p-2 shadow-sm">
                <div className="relative h-12 w-[96px]">
                  <Image
                    src="/logo/hone-ST-logo.webp"
                    alt="Hone ST Digital Solutions"
                    fill
                    sizes="100px"
                    className="object-contain object-left"
                  />
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#28c2ff]/15 text-[#28c2ff] border border-[#28c2ff]/30 text-xs font-display font-extrabold uppercase tracking-wider">
                Digital
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Practical digital work for growing companies: fast websites, custom apps, SEO, Google Ads, social media, email, brochures, video editing, and document digitization.
            </p>

            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#28c2ff]" />
              <span>Digital Transformation Brochure (PDF)</span>
            </a>

            <div className="pt-1 flex items-center gap-2.5 text-slate-300">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#e16922] hover:border-[#e16922] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#0284c7] hover:border-[#0284c7] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-600 hover:border-red-600 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* All 8 Digital Landing Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#28c2ff]">
              Digital Services
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {DIGITAL_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={getDigitalSiteUrl(`/${svc.slug}`)} className="hover:text-white transition-colors">
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hone ST Main Ecosystem */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-[#ff8c42]">
              Hone ST Group
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={mainUrl}
                  className="inline-flex items-center gap-1 font-semibold text-[#ff8c42] hover:text-white transition-colors"
                >
                  <ArrowUpLeft className="w-3.5 h-3.5" />
                  <span>Main Website</span>
                </a>
              </li>
              <li>
                <Link href={getDigitalSiteUrl('/case-studies')} className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <a href={getMainSiteUrl('/bhagavad-gita')} className="hover:text-white transition-colors">
                  Bhagavad Gita
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/business-consulting')} className="hover:text-white transition-colors">
                  Business Consulting
                </a>
              </li>
              <li>
                <a href={getMainSiteUrl('/corporate-training')} className="hover:text-white transition-colors">
                  Corporate Training
                </a>
              </li>
              <li>
                <Link href={getDigitalSiteUrl('/contact')} className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2.5">
              <h4 className="text-xs font-display font-extrabold uppercase tracking-wider text-white">
                Policies
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href={getMainSiteUrl('/privacy-policy')} className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href={getMainSiteUrl('/terms-and-conditions')} className="hover:text-white transition-colors">
                    Terms and Conditions
                  </a>
                </li>
                <li>
                  <a href={getMainSiteUrl('/cancellation-and-returns-policy')} className="hover:text-white transition-colors">
                    Cancellation and Returns Policy
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs text-slate-400">
              <p className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#28c2ff] shrink-0" />
                <a href={SITE_CONFIG.contact.emailHref} className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2 font-semibold text-white">
                <Phone className="w-4 h-4 text-[#e16922] shrink-0" />
                <span>
                  <a href={SITE_CONFIG.contact.phonesHref[0]} className="hover:text-[#28c2ff]">
                    {SITE_CONFIG.contact.phones[0]}
                  </a>{' '}
                  /{' '}
                  <a href={SITE_CONFIG.contact.phonesHref[1]} className="hover:text-[#28c2ff]">
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Snippet with Round Hone ST Logo Next to Company Name */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-slate-300 text-center">
          <span>
            Copyright &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved. | Powered by
          </span>
          <a
            href={mainUrl}
            className="inline-flex items-center gap-2 font-display font-bold text-white hover:text-[#28c2ff] transition-colors"
          >
            <Image
              src="/logo/honest-footer-round.png"
              alt="Hone ST Solutions Logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain inline-block"
            />
            <span>{SITE_CONFIG.name}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
