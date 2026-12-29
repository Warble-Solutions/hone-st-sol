import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import HindiText from './HindiText';
import OpenProposalButton from './OpenProposalButton';
import BrochureDownloadButton from './BrochureDownloadButton';
import type { BrochureId } from './BrochureModal';

export type StudioTheme =
  | 'default'
  | 'automation'
  | 'search'
  | 'engineering'
  | 'learning';

export interface CinematicBannerProps {
  variant?: 'photo' | 'studio';
  studioTheme?: StudioTheme;
  image?: string;
  imageAlt?: string;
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
  variant = 'photo',
  studioTheme = 'default',
  image,
  imageAlt = '',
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

  const isStudio = variant === 'studio';
  const studioLightMap: Record<StudioTheme, string> = {
    default:
      labelColor === 'cyan' || highlightColor === 'cyan'
        ? 'radial-gradient(ellipse 68% 58% at 50% 18%, rgba(40, 194, 255, 0.22) 0%, transparent 70%), radial-gradient(ellipse 46% 42% at 84% 82%, rgba(225, 105, 34, 0.14) 0%, transparent 68%)'
        : 'radial-gradient(ellipse 68% 58% at 50% 18%, rgba(225, 105, 34, 0.24) 0%, transparent 70%), radial-gradient(ellipse 46% 42% at 84% 82%, rgba(40, 194, 255, 0.15) 0%, transparent 68%)',
    automation:
      'radial-gradient(ellipse 58% 54% at 78% 20%, rgba(225, 105, 34, 0.28) 0%, transparent 68%), radial-gradient(ellipse 52% 48% at 18% 82%, rgba(40, 194, 255, 0.14) 0%, transparent 68%)',
    search:
      'radial-gradient(ellipse 66% 52% at 50% 12%, rgba(40, 194, 255, 0.26) 0%, transparent 70%), radial-gradient(ellipse 42% 38% at 20% 78%, rgba(40, 194, 255, 0.12) 0%, transparent 70%), radial-gradient(ellipse 38% 34% at 86% 74%, rgba(225, 105, 34, 0.12) 0%, transparent 68%)',
    engineering:
      'radial-gradient(ellipse 54% 52% at 22% 24%, rgba(225, 105, 34, 0.24) 0%, transparent 66%), radial-gradient(ellipse 56% 52% at 82% 76%, rgba(40, 194, 255, 0.20) 0%, transparent 68%)',
    learning:
      'radial-gradient(ellipse 62% 54% at 50% 88%, rgba(40, 194, 255, 0.22) 0%, transparent 68%), radial-gradient(ellipse 52% 46% at 82% 18%, rgba(225, 105, 34, 0.18) 0%, transparent 66%)',
  };

  const studioGridStyle =
    studioTheme === 'automation'
      ? {
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }
      : {
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.055) 1px, transparent 1px)',
          backgroundSize: studioTheme === 'engineering' ? '72px 72px' : '56px 56px',
        };

  return (
    <section
      className={`relative w-full bg-[#070B14] text-white overflow-hidden flex items-center justify-center ${
        tall
          ? 'min-h-[min(82svh,960px)] sm:min-h-[min(88svh,960px)] py-28 sm:py-36'
          : 'min-h-[min(60svh,750px)] sm:min-h-[min(70svh,750px)] py-24 sm:py-32'
      }`}
    >
      {/* Background Layer: Either Full-Bleed Photography OR Linear/Stripe-Style Dark Architectural Canvas */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {isStudio || !image ? (
          <>
            {/* Sculpted Directional Light Fields */}
            <div
              className="absolute inset-0"
              style={{ backgroundImage: studioLightMap[studioTheme] }}
            />

            {/* Precision Architectural Grid or Dot Matrix Masked Smoothly Into Obsidian */}
            <div
              className="absolute inset-0"
              style={{
                ...studioGridStyle,
                maskImage:
                  'radial-gradient(ellipse 78% 72% at 50% 48%, black 18%, transparent 88%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 78% 72% at 50% 48%, black 18%, transparent 88%)',
              }}
            />

            {/* Bespoke Subtle Architectural Geometry per Studio Theme */}
            <svg
              viewBox="0 0 1440 700"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 w-full h-full opacity-35"
            >
              <defs>
                <linearGradient id={`bannerArcGlow-${studioTheme}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#28c2ff" stopOpacity="0" />
                  <stop offset="35%" stopColor="#28c2ff" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#e16922" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#e16922" stopOpacity="0" />
                </linearGradient>
              </defs>
              {studioTheme === 'automation' ? (
                <>
                  <circle cx="1140" cy="180" r="320" stroke={`url(#bannerArcGlow-${studioTheme})`} strokeWidth="1.2" />
                  <circle cx="1140" cy="180" r="460" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <line x1="120" y1="620" x2="1320" y2="110" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                </>
              ) : studioTheme === 'engineering' ? (
                <>
                  <path d="M 160 700 L 580 0 M 1280 700 L 860 0" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
                  <rect x="260" y="96" width="920" height="508" rx="48" stroke={`url(#bannerArcGlow-${studioTheme})`} strokeWidth="1.1" />
                </>
              ) : studioTheme === 'learning' ? (
                <>
                  <path d="M -80 560 Q 360 390 720 480 T 1520 380" stroke={`url(#bannerArcGlow-${studioTheme})`} strokeWidth="1.3" />
                  <path d="M -80 620 Q 360 460 720 545 T 1520 445" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
                </>
              ) : (
                <>
                  <ellipse
                    cx="720"
                    cy="760"
                    rx="780"
                    ry="440"
                    stroke={`url(#bannerArcGlow-${studioTheme})`}
                    strokeWidth="1.25"
                  />
                  <ellipse
                    cx="720"
                    cy="810"
                    rx="980"
                    ry="520"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                </>
              )}
            </svg>

            {/* Bottom Specular Horizon Hairline */}
            <div
              className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent ${
                highlightColor === 'orange' ? 'via-[#e16922]/45' : 'via-[#28c2ff]/45'
              } to-transparent`}
            />
          </>
        ) : (
          <>
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              sizes="100vw"
              className="object-cover object-center brightness-[0.62]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(7,11,20,0.32) 0%, rgba(7,11,20,0.72) 55%, rgba(7,11,20,0.92) 100%)',
              }}
            />
          </>
        )}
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

      {/* Centered Minimal Content Stack (+25% Wider Stage) */}
      <div className="relative z-10 w-full max-w-5xl xl:max-w-6xl mx-auto px-6 sm:px-10 text-center space-y-6">
        {label && (
          <p
            className={`text-xs font-display font-extrabold uppercase tracking-[0.24em] ${labelClass}`}
          >
            <HindiText>{label}</HindiText>
          </p>
        )}

        <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-display font-black tracking-[-0.03em] leading-[1.04] text-white">
          {titlePrefix}
          {titleHighlight && (
            <>
              {' '}
              <span className={highlightClass}>{titleHighlight}</span>
            </>
          )}
          {titleSuffix ? ` ${titleSuffix}` : ''}
        </h1>

        <p className="text-base sm:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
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
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
              >
                <span>{ctaLabel}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {ctaType === 'anchor' && ctaHref && (
              <a
                href={ctaHref}
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {ctaType === 'link' && ctaHref && (
              <Link
                href={ctaHref}
                className="btn-press inline-flex items-center gap-2 px-8 py-4 rounded-full bg-action-orange hover:bg-action-orange-hover text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e16922]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8c42]"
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
