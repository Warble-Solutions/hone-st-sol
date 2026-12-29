import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowUpRight,
  MapPin,
  Heart,
  ExternalLink,
} from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';

export default function SignatureProgram() {
  return (
    <section
      id="bhagavad-gita"
      className="py-20 bg-slate-50/70 border-t border-slate-200/80 scroll-mt-20"
    >
      <div id="arjuna-program" className="scroll-mt-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 lg:p-14 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow-orange">Signature Corporate &amp; Individual Program</span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.1]">
                Discover the <span className="text-ink-orange">Arjuna</span> in You
              </h2>

              <p className="text-base text-slate-700 leading-relaxed">
                Organizations today regularly deal with gaps in Ownership, Leadership, Communication, Values, Speed, Integrity, Negotiation, and Execution. Shrimad Bhagavad Gita addresses each of these directly, helping people stay clear-headed, do the right work well, and handle pressure with composure.
              </p>

              <blockquote className="border-l-4 border-[#e16922] pl-5 py-2.5 italic text-slate-800 text-sm sm:text-base font-medium bg-[#fef4ee]/70 rounded-r-xl">
                &ldquo;Chapter 18 of The Bhagavad Gita shows us how to live life by DESIGN and not DEFAULT, doing our work with full focus and commitment without fear of failure.&rdquo;
              </blockquote>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-ink-orange shrink-0 mt-1" />
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Conducted Across Leading Companies &amp; Campuses
                    </strong>
                    <span className="text-xs text-slate-600">
                      Delivered for teams at Apple Inc, Adani Solar, Reliance Retail, OLX, Volansys, OmniMD, and AMA Ahmedabad
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-ink-cyan shrink-0 mt-1" />
                  <div>
                    <strong className="text-slate-900 text-sm block">
                      Gita Chanting Is Enchanting (FREE In-Person &amp; Online)
                    </strong>
                    <span className="text-xs text-slate-600">
                      Learn Sanskrit shloka structure and accurate pronunciation free of cost at our Ahmedabad Training Centre (Mon to Fri for Adults, Sundays for Children)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/bhagavad-gita"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm shadow-sm transition-all"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Explore All Gita Programs</span>
                </Link>

                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-sm transition-colors shadow-sm"
                >
                  <YouTubeIcon className="w-4 h-4" />
                  <span>Watch @har_ghar_gita on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Card: Framed Books Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50/80 rounded-2xl border border-slate-200/90 p-6 sm:p-7 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70">
                  <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                    <Image
                      src="/images/books/bhagavad-gita-story-en.png"
                      alt="Bhagavad Gita: A Story (English)"
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                    <Image
                      src="/images/books/bhagavad-gita-story-hi.png"
                      alt="भगवद् गीता: एक कहानी स्वरूप (Hindi)"
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                    <Image
                      src="/images/books/corporate-bhagavad-gita.png"
                      alt="The Corporate Bhagavad Gita First Edition"
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative w-full aspect-[2/3] book-frame overflow-hidden bg-white">
                    <Image
                      src="/images/books/corporate-bhagavad-gita-2nd-edition.jpg"
                      alt="The Corporate Bhagavad Gita Second Edition"
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                  <h3 className="text-lg font-display font-black text-slate-900">
                    Books Written by {SITE_CONFIG.founders.prasun.name}
                  </h3>
                  <p>
                    <em>&lsquo;Bhagavad Gita – A Story&rsquo;</em> (English &amp; Hindi) and <em>&lsquo;The Corporate Bhagavad Gita&rsquo;</em> (First &amp; Second Editions) make the original verses approachable for readers of every age.
                  </p>

                  <div className="p-3.5 rounded-xl bg-[#eefaff] border border-[#28c2ff]/30 flex items-center gap-3">
                    <Heart className="w-4 h-4 text-ink-orange fill-[#e16922] shrink-0" />
                    <p className="text-xs text-slate-800 font-medium leading-snug">
                      <strong className="text-ink-orange">50% of all book proceeds</strong> go toward educating girls and underprivileged children
                    </p>
                  </div>

                  <div className="pt-1">
                    <Link
                      href="/our-books"
                      className="w-full py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Explore Our Books &amp; Reviews</span>
                      <ArrowUpRight className="w-4 h-4 text-[#28c2ff]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
