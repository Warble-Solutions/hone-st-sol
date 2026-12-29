'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, ArrowUpLeft, ChevronDown } from 'lucide-react';
import { getMainSiteUrl, getDigitalSiteUrl } from '@/lib/site-config';
import { DIGITAL_SERVICES } from '@/data/digital-services';
import { useProposalModal } from './ProposalModalProvider';

export default function DigitalNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mainUrl = getMainSiteUrl('/');
  const { openProposalModal } = useProposalModal();

  const cleanPathname =
    pathname === '/digital'
      ? '/'
      : pathname.startsWith('/digital/')
      ? pathname.slice('/digital'.length)
      : pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isServiceActive = DIGITAL_SERVICES.some((s) => cleanPathname === `/${s.slug}`);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="w-full px-3 sm:px-5 lg:px-7">
        <div className="flex items-center justify-between h-20 sm:h-22 lg:h-[92px]">
          {/* Brand Logo + Digital Tag */}
          <Link href={getDigitalSiteUrl('/')} className="flex items-center gap-3 shrink-0">
            <div className="relative h-14 w-[106px] sm:h-16 sm:w-[122px] lg:h-[74px] lg:w-[140px]">
              <Image
                src="/logo/hone-ST-logo.webp"
                alt="Hone ST Digital Solutions"
                fill
                sizes="(max-width: 640px) 110px, 145px"
                priority
                className="object-contain object-left"
              />
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#eefaff] text-[#0284c7] border border-[#28c2ff]/40 text-xs font-display font-extrabold uppercase tracking-wider">
              Digital
            </span>
          </Link>

          {/* Desktop Navigation with Dedicated Services Dropdown */}
          <nav className="hidden lg:flex items-center justify-center gap-1.5">
            <Link
              href={getDigitalSiteUrl('/')}
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors ${
                cleanPathname === '/' ? 'text-[#0284c7]' : 'text-slate-700 hover:text-[#0284c7]'
              }`}
            >
              Home
            </Link>

            {/* 4 Core Service Landing Pages Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors cursor-pointer ${
                  isServiceActive ? 'text-[#0284c7]' : 'text-slate-700 hover:text-[#0284c7]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150">
                <div className="w-[540px] rounded-2xl bg-white border border-slate-200/90 shadow-2xl p-3 grid grid-cols-2 gap-2">
                  {DIGITAL_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={getDigitalSiteUrl(`/${svc.slug}`)}
                      className={`p-3.5 rounded-xl transition-colors ${
                        cleanPathname === `/${svc.slug}`
                          ? 'bg-[#eefaff] text-[#0284c7]'
                          : 'hover:bg-slate-50 text-slate-800 hover:text-[#0284c7]'
                      }`}
                    >
                      <span className="text-sm font-display font-bold block">{svc.shortTitle}</span>
                      <span className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{svc.tagline}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href={getDigitalSiteUrl('/case-studies')}
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors ${
                cleanPathname.startsWith('/case-studies')
                  ? 'text-[#0284c7]'
                  : 'text-slate-700 hover:text-[#0284c7]'
              }`}
            >
              Case Studies
            </Link>

            <a
              href={getMainSiteUrl('/brochure')}
              className="px-3.5 py-2 text-[15px] font-semibold text-slate-700 hover:text-[#e16922] rounded-lg transition-colors"
            >
              Brochures
            </a>

            <a
              href={mainUrl}
              className="ml-2 inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-[#e16922] bg-[#fef4ee] hover:bg-orange-100/70 border border-[#e16922]/30 rounded-full transition-colors"
            >
              <ArrowUpLeft className="w-3.5 h-3.5" />
              <span>Hone ST Main Site</span>
            </a>
          </nav>

          {/* CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openProposalModal()}
              className="btn-press hidden sm:inline-flex items-center gap-2 px-6 py-3 text-sm lg:text-[15px] font-display font-bold text-white bg-[#e16922] hover:bg-[#c95919] rounded-full shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e16922] focus-visible:ring-offset-2"
            >
              <span>Get a Proposal</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay Drawer (Out of Document Flow -> 0px Layout Shift) */}
      {isOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-20 sm:top-22 bg-slate-950/25 backdrop-blur-[1px] z-40"
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />
          <div className="lg:hidden absolute inset-x-0 top-full z-50 border-t border-slate-100 bg-white shadow-2xl px-5 pb-6 pt-4 space-y-2 max-h-[80svh] overflow-y-auto overscroll-contain">
            <Link href={getDigitalSiteUrl('/')} onClick={() => setIsOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-slate-900 hover:bg-slate-50">
              Home
            </Link>

            <div className="space-y-1">
              <p className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-[#0284c7]">
                Digital Services
              </p>
              {DIGITAL_SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={getDigitalSiteUrl(`/${svc.slug}`)}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {svc.shortTitle}
                </Link>
              ))}
            </div>

            <Link href={getDigitalSiteUrl('/case-studies')} onClick={() => setIsOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-900 hover:bg-slate-50">
              Case Studies
            </Link>

            <a
              href={getMainSiteUrl('/brochure')}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Brochures
            </a>

            <a
              href={mainUrl}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-[#e16922] bg-[#fef4ee] border border-[#e16922]/30"
            >
              <span>Visit Hone ST Main Site</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openProposalModal();
                }}
                className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-bold text-white bg-[#e16922] rounded-full cursor-pointer"
              >
                <span>Get a Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
