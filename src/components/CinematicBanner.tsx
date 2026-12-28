import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import OpenProposalButton from './OpenProposalButton';
import BrochureDownloadButton from './BrochureDownloadButton';
import type { BrochureId } from './BrochureModal';

export interface CinematicBannerProps {
  image: string;
  imageAlt: string;
  label?: string;
  labelColor?: 'orange' | 'cyan' | 'red';
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  highlightColor?: 'orange' | 'cyan';
  subtitle: string;
  ctaType?: 'link' | 'anchor' | 'external' | 'youtube' | 'proposal' | 'brochure' | 'none';
  ctaLabel?: string;
  ctaHref?: string;
  proposalServiceSlug?: string;
  brochureId?: BrochureId;
  tall?: boolean;
  backLink?: { label: string; href: string };
}

export default function CinematicBanner({
  image,
  imageAlt,
  label,
  labelColor = 'orange',
  titlePrefix,
  titleHighlight,
  titleSuffix,
  highlightColor = 'orange',
  subtitle,
  ctaType = 'none',
  ctaLabel,
  ctaHref,
  proposalServiceSlug,
  brochureId = 'digital',
  tall = false,
  backLink,
}: CinematicBannerProps) {
  const labelClass =
    labelColor === 'cyan'
      ? 'text-[#28c2ff]'
      : labelColor === 'red'
      ? 'text-red-400'
      : 'text-[#ff8c42]';

  const highlightClass =
    highlightColor === 'cyan' ? 'text-[#28c2ff]' : 'text-[#ff8c42]';

  return (
    <section
      className={`relative w-full bg-[#070B14] text-white overflow-hidden flex items-center justify-center ${
        tall
          ? 'min-h-[68vh] sm:min-h-[76vh] max-h-[820px] py-24 sm:py-32'
          : 'min-h-[48vh] sm:min-h-[56vh] max-h-[600px] py-20 sm:py-26'
      }`}
    >
      {/* Full-Bleed Background Photograph */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.58]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(7,11,20,0.32) 0%, rgba(7,11,20,0.72) 55%, rgba(7,11,20,0.92) 100%)',
          }}
        />
      </div>

      {/* Optional Quiet Top-Left Back Link */}
      {backLink && (
        <div className="absolute top-6 left-4 sm:left-8 lg:left-12 z-20">
          <Link
            href={backLink.href}
            className="text-xs font-display font-bold uppercase tracking-[0.16em] text-slate-300 hover:text-white transition-colors"
          >
            &larr; {backLink.label}
          </Link>
        </div>
      )}

      {/* Centered Minimal Content Stack */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
        {label && (
          <p
            className={`text-xs font-display font-extrabold uppercase tracking-[0.24em] ${labelClass}`}
          >
            {label}
          </p>
        )}

        <h1 className="text-4xl sm:text-5xl lg:text-[66px] font-display font-black tracking-[-0.03em] leading-[1.05] text-white">
          {titlePrefix}
          {titleHighlight && (
            <>
              {' '}
              <span className={highlightClass}>{titleHighlight}</span>
            </>
          )}
          {titleSuffix ? ` ${titleSuffix}` : ''}
        </h1>

        <p className="text-base sm:text-lg text-slate-200 max-w-xl mx-auto leading-relaxed">
          {subtitle.replace(/\.+$/, '')}
        </p>

        {ctaType !== 'none' && ctaLabel && (
          <div className="pt-3 flex items-center justify-center">
            {ctaType === 'proposal' && (
              <OpenProposalButton
                serviceSlug={proposalServiceSlug}
                label={ctaLabel}
                variant="orange"
                className="px-8 py-4 text-sm uppercase tracking-wider"
              />
            )}

            {ctaType === 'brochure' && (
              <BrochureDownloadButton
                brochureId={brochureId}
                label={ctaLabel}
                variant="orange"
                className="px-8 py-4 text-sm uppercase tracking-wider"
              />
            )}

            {ctaType === 'youtube' && ctaHref && (
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-red-600 hover:bg-red-500 text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-red-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>{ctaLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            {ctaType === 'external' && ctaHref && (
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
              >
                <span>{ctaLabel}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {ctaType === 'anchor' && ctaHref && (
              <a
                href={ctaHref}
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {ctaType === 'link' && ctaHref && (
              <Link
                href={ctaHref}
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
