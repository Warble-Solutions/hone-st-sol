'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { getDigitalSiteUrl } from '@/lib/site-config';

interface DropdownLink {
  label: string;
  href: string;
  external?: boolean;
}

const serviceLinks: DropdownLink[] = [
  { label: 'Bhagavad Gita', href: '/bhagavad-gita' },
  { label: 'Business Consulting', href: '/business-consulting' },
  { label: 'Corporate Training', href: '/corporate-training' },
  { label: 'Our Books', href: '/our-books' },
];

const aboutLinks: DropdownLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Founders', href: '/about#founders' },
  { label: 'Our Journey', href: '/about#journey' },
  { label: 'Testimonials', href: '/testimonials' },
];

const resourceLinks: DropdownLink[] = [
  { label: 'Blogs', href: '/blogs' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Brochures', href: '/brochure' },
];

export default function MainNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const digitalUrl = getDigitalSiteUrl('/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isGroupActive = (links: DropdownLink[]) =>
    links.some((l) => !l.external && !l.href.includes('#') && (pathname === l.href || pathname.startsWith(`${l.href}/`)));

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200/70'
      }`}
    >
      <div className="w-full px-3 sm:px-5 lg:px-7">
        <div className="flex items-center justify-between h-20 sm:h-22 lg:h-[92px]">
          {/* Brand Logo: Large & Left-Aligned */}
          <Link
            href="/"
            className="relative h-14 w-[106px] sm:h-16 sm:w-[122px] lg:h-[74px] lg:w-[140px] shrink-0"
          >
            <Image
              src="/logo/hone-ST-logo.webp"
              alt="Hone ST Solutions"
              fill
              sizes="(max-width: 640px) 110px, 145px"
              priority
              className="object-contain object-left"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center justify-center gap-1">
            <Link
              href="/"
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors ${
                pathname === '/' ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors cursor-pointer ${
                  isGroupActive(serviceLinks) ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <div className="w-56 rounded-2xl bg-white border border-slate-200/90 shadow-xl p-2 space-y-0.5">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        pathname === item.href
                          ? 'bg-[#fef4ee] text-[#e16922]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#e16922]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/programs"
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors ${
                pathname === '/programs' ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
              }`}
            >
              Programs
            </Link>

            <Link
              href="/training-center"
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors ${
                pathname === '/training-center' ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
              }`}
            >
              Training Centre
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors cursor-pointer ${
                  isGroupActive(aboutLinks) ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <div className="w-52 rounded-2xl bg-white border border-slate-200/90 shadow-xl p-2 space-y-0.5">
                  {aboutLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#e16922] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 px-3.5 py-2 text-[15px] font-semibold rounded-lg transition-colors cursor-pointer ${
                  isGroupActive(resourceLinks) ? 'text-[#e16922]' : 'text-slate-700 hover:text-[#e16922]'
                }`}
              >
                <span>Resources</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <div className="w-56 rounded-2xl bg-white border border-slate-200/90 shadow-xl p-2 space-y-0.5">
                  {resourceLinks.map((item) =>
                    item.external ? (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#e16922] transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#e16922] transition-colors"
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>

            <a
              href={digitalUrl}
              className="ml-2 inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-[#0284c7] bg-[#eefaff] hover:bg-[#dff5ff] border border-[#28c2ff]/40 rounded-full transition-colors"
            >
              <span>Digital Solutions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-3 text-sm lg:text-[15px] font-display font-bold text-white bg-[#e16922] hover:bg-[#c95919] rounded-full transition-colors shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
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
            className="xl:hidden fixed inset-0 top-20 sm:top-22 bg-slate-950/25 backdrop-blur-[1px] z-40"
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
          />
          <div className="xl:hidden absolute inset-x-0 top-full z-50 border-t border-slate-100 bg-white shadow-2xl px-5 pb-6 pt-4 space-y-3 max-h-[80svh] overflow-y-auto overscroll-contain">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-4 py-2.5 rounded-xl text-base font-bold text-slate-900 hover:bg-slate-50">
              Home
            </Link>

            <div className="space-y-1">
              <p className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-[#e16922]">Services</p>
              {serviceLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="space-y-1">
              <Link href="/programs" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-slate-50">
                Programs
              </Link>
              <Link href="/training-center" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-bold text-slate-900 hover:bg-slate-50">
                Training Centre
              </Link>
            </div>

            <div className="space-y-1">
              <p className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">About &amp; Resources</p>
              {[...aboutLinks, ...resourceLinks.filter((r) => !r.external)].map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {link.label}
                </Link>
              ))}
            </div>

            <a
              href={digitalUrl}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-[#0284c7] bg-[#eefaff]/70 border border-[#28c2ff]/30"
            >
              <span>Digital Solutions</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-bold text-white bg-[#e16922] rounded-full"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
