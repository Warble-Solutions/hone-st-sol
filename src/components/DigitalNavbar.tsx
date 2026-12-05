'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, ArrowUpLeft } from 'lucide-react';
import { SITE_CONFIG, getMainSiteUrl } from '@/lib/site-config';

const digitalNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services-breakdown' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQs', href: '/#faqs' },
];

export default function DigitalNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mainUrl = getMainSiteUrl('/');

  // Normalize internal rewritten pathname (/digital/case-studies -> /case-studies)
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

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-xl shadow-sm border-b border-slate-200/70'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[74px]">
          {/* Logo + Digital Badge */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="relative h-10 w-36">
              <Image
                src="/logo/hone-ST-logo.webp"
                alt="Hone ST Digital Solutions"
                fill
                sizes="144px"
                priority
                className="object-contain object-left"
              />
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#eefaff] text-[#0284c7] border border-[#28c2ff]/40 text-[11px] font-display font-extrabold uppercase tracking-wider">
              Digital
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {digitalNavLinks.map((link) => {
              const isActive =
                !link.href.includes('#') && cleanPathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[14px] font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#0284c7]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#0284c7] rounded-full" />
                  )}
                </Link>
              );
            })}

            <a
              href={SITE_CONFIG.brochures.digital}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 text-[14px] font-semibold text-slate-600 hover:text-[#e16922] rounded-lg transition-colors"
            >
              Brochure
            </a>

            <a
              href={mainUrl}
              className="ml-2 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#e16922] bg-[#fef4ee] hover:bg-orange-100/70 border border-[#e16922]/30 rounded-full transition-colors"
            >
              <ArrowUpLeft className="w-3.5 h-3.5" />
              <span>Hone ST Main Site</span>
            </a>
          </nav>

          {/* CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#e16922] hover:bg-[#d05a18] rounded-full transition-colors shadow-sm"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-5 pb-6 pt-4 space-y-1">
          {digitalNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <a
            href={SITE_CONFIG.brochures.digital}
            target="_blank"
            rel="noreferrer"
            className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            Digital Transformation Brochure
          </a>

          <a
            href={mainUrl}
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold text-[#e16922] bg-[#fef4ee] border border-[#e16922]/30"
          >
            <span>Visit Hone ST Main Site</span>
            <ArrowUpLeft className="w-4 h-4" />
          </a>

          <div className="pt-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold text-white bg-[#e16922] rounded-full"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
