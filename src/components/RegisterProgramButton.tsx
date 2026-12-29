'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useBookingModal } from './BookingModalProvider';

interface RegisterProgramButtonProps {
  programSlug: string;
  label?: string;
  variant?: 'orange' | 'cyan' | 'dark';
  fullWidth?: boolean;
  className?: string;
}

export default function RegisterProgramButton({
  programSlug,
  label = 'Register Now',
  variant = 'orange',
  fullWidth = false,
  className = '',
}: RegisterProgramButtonProps) {
  const { openBookingModal } = useBookingModal();

  const colorClasses =
    variant === 'cyan'
      ? 'bg-action-cyan hover:bg-[#0369a1] text-white'
      : variant === 'dark'
      ? 'bg-slate-900 hover:bg-slate-800 text-white'
      : 'bg-action-orange hover:bg-action-orange-hover text-white';

  return (
    <button
      type="button"
      onClick={() => openBookingModal(programSlug)}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display font-bold text-sm transition-colors shadow-xs cursor-pointer ${colorClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}
