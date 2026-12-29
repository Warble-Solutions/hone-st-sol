'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useProposalModal } from './ProposalModalProvider';

interface OpenProposalButtonProps {
  serviceSlug?: string;
  label?: string;
  variant?: 'orange' | 'cyan' | 'white' | 'dark';
  fullWidth?: boolean;
  className?: string;
}

export default function OpenProposalButton({
  serviceSlug,
  label = 'Get a Proposal',
  variant = 'orange',
  fullWidth = false,
  className = '',
}: OpenProposalButtonProps) {
  const { openProposalModal } = useProposalModal();

  const styles =
    variant === 'cyan'
      ? 'bg-[#28c2ff] hover:bg-[#0ea5e9] text-slate-950 font-black focus-visible:ring-[#28c2ff]'
      : variant === 'white'
      ? 'bg-white hover:bg-slate-100 text-slate-950 font-bold focus-visible:ring-slate-900'
      : variant === 'dark'
      ? 'bg-[#070B14] hover:bg-slate-800 text-white font-bold focus-visible:ring-[#0284c7]'
      : 'bg-action-orange hover:bg-action-orange-hover text-white font-bold shadow-md shadow-[#e16922]/25 focus-visible:ring-[#ff8c42]';

  return (
    <button
      type="button"
      onClick={() => openProposalModal(serviceSlug)}
      className={`btn-press inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
