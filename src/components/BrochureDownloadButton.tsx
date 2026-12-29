'use client';

import React from 'react';
import { FileDown } from 'lucide-react';
import { useBrochureModal } from './BrochureModalProvider';
import type { BrochureId } from './BrochureModal';

export default function BrochureDownloadButton({
  brochureId,
  label = 'Download Brochure',
  variant = 'orange',
  className = '',
}: {
  brochureId: BrochureId;
  label?: string;
  variant?: 'orange' | 'cyan' | 'white' | 'ghost-dark';
  className?: string;
}) {
  const { openBrochureModal } = useBrochureModal();

  const styles =
    variant === 'cyan'
      ? 'bg-action-cyan hover:bg-[#0369a1] text-white font-bold focus-visible:ring-[#0284c7]'
      : variant === 'white'
      ? 'bg-white hover:bg-slate-100 text-slate-950 font-bold focus-visible:ring-[#28c2ff]'
      : variant === 'ghost-dark'
      ? 'bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold rounded-xl px-4 py-2.5 text-xs focus-visible:ring-[#28c2ff]'
      : 'bg-action-orange hover:bg-action-orange-hover text-white font-bold shadow-md shadow-[#e16922]/20 focus-visible:ring-[#e16922]';

  const baseShape =
    variant === 'ghost-dark'
      ? 'btn-press inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2'
      : 'btn-press inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  const iconColor =
    variant === 'white'
      ? 'text-ink-cyan'
      : variant === 'ghost-dark'
      ? 'text-[#28c2ff]'
      : '';

  return (
    <button
      type="button"
      onClick={() => openBrochureModal(brochureId)}
      className={`${baseShape} ${styles} ${className}`}
    >
      <FileDown className={`w-4 h-4 ${iconColor}`} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
