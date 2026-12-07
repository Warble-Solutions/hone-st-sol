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
      ? 'bg-[#28c2ff] hover:bg-[#0ea5e9] text-slate-950 font-black'
      : variant === 'white'
      ? 'bg-white hover:bg-slate-100 text-slate-950 font-bold'
      : variant === 'dark'
      ? 'bg-[#070B14] hover:bg-slate-800 text-white font-bold'
      : 'bg-[#e16922] hover:bg-[#c95919] text-white font-bold shadow-md shadow-[#e16922]/25';

  return (
    <button
      type="button"
      onClick={() => openProposalModal(serviceSlug)}
      className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-display text-sm transition-all cursor-pointer ${styles} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
