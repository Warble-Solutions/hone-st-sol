'use client';

import React, { useState, useEffect } from 'react';
import { Play, X, ExternalLink, Calendar, BookOpen, Repeat, Sparkles } from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';
import type { YouTubeVideoItem } from '@/lib/youtube';

function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const channelTracks = [
  {
    icon: Repeat,
    title: 'Daily Shloka-by-Shloka Chanting',
    detail: 'Short daily videos breaking down compound Sanskrit words and pronunciation one verse at a time',
  },
  {
    icon: BookOpen,
    title: 'Complete Chapter Recitations',
    detail: 'Full chapter chanting playlists so learners can listen, repeat, and practice along at home',
  },
  {
    icon: Sparkles,
    title: 'Plain-English Life & Work Insights',
    detail: 'Practical explanations connecting Shrimad Bhagavad Gita shlokas to everyday decisions',
  },
];

export default function VideoWisdomClient({
  id = 'youtube-channel',
  videos,
  heading = 'Our YouTube Channel',
  eyebrow = '@har_ghar_gita • Latest Uploads',
  showChannelTracks = true,
}: {
  id?: string;
  videos: YouTubeVideoItem[];
  heading?: string;
  eyebrow?: string;
  showChannelTracks?: boolean;
}) {
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo]);

  return (
    <section
      id={id}
      className="py-20 lg:py-24 bg-slate-50/80 border-t border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <span className="eyebrow-orange">{eyebrow}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Follow our free daily shloka tutorials and full chapter chanting lessons directly on YouTube at{' '}
              <strong className="text-slate-900">@har_ghar_gita</strong>.
            </p>
          </div>

          <a
            href={SITE_CONFIG.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-red-600/20 transition-colors shrink-0"
          >
            <YouTubeIcon className="w-4 h-4" />
            <span>Subscribe to @har_ghar_gita</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {videos.map((vid) => (
            <div
              key={vid.videoId}
              className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white card-clean group flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative aspect-video w-full bg-slate-900 overflow-hidden cursor-pointer text-left"
                aria-label={`Play ${vid.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.fallbackApplied) {
                      target.dataset.fallbackApplied = 'true';
                      target.src = '/images/curated/gita-scripture-rehal.jpg';
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:scale-110 transition-all">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
                {vid.publishedAt && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-white text-[12px] font-semibold inline-flex items-center gap-1.5 backdrop-blur-sm">
                    <Calendar className="w-3 h-3 text-[#28c2ff]" />
                    {formatDate(vid.publishedAt)}
                  </span>
                )}
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="text-left cursor-pointer"
                >
                  <h3 className="text-base font-display font-bold text-slate-950 group-hover:text-ink-orange transition-colors leading-snug line-clamp-2">
                    {vid.title}
                  </h3>
                </button>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="text-xs font-bold text-ink-cyan hover:text-ink-orange transition-colors cursor-pointer"
                  >
                    Play Preview &rarr;
                  </button>
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showChannelTracks && (
          <div className="rounded-3xl bg-slate-950 text-white p-7 sm:p-10 shadow-lg space-y-7">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-red-400">
                  <YouTubeIcon className="w-4 h-4" />
                  <span>youtube.com/@har_ghar_gita</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                  Start Learning Directly on Our YouTube Channel
                </h3>
              </div>

              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-sm transition-colors shrink-0 shadow-md"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>Open @har_ghar_gita on YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {channelTracks.map((tr) => {
                const Icon = tr.icon;
                return (
                  <a
                    key={tr.title}
                    href={SITE_CONFIG.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors space-y-2 block"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#ff8c42] shrink-0" />
                      <h4 className="text-sm sm:text-base font-display font-bold text-white">
                        {tr.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {tr.detail}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Inline Video Player Lightbox Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
              <div className="min-w-0">
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#28c2ff] block">
                  @har_ghar_gita &bull; {formatDate(activeVideo.publishedAt)}
                </span>
                <h3 className="text-sm sm:text-base font-display font-bold text-white truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Close video player"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
