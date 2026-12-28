import React from 'react';
import { Sparkles } from 'lucide-react';

export default function CorporateGitaPart2Cover({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className="relative w-full h-full bg-gradient-to-br from-[#0F172A] via-[#0A1328] to-[#1E293B] text-white flex flex-col justify-between p-3 sm:p-4 select-none"
      aria-label="The Corporate Bhagavad Gita Part 2 (New Release)"
    >
      <div className="flex items-center justify-between gap-1">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e16922] text-white text-[8px] sm:text-[9px] font-display font-extrabold uppercase tracking-wider">
          <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
          <span>New</span>
        </span>
        <span className="text-[8px] sm:text-[9px] font-display font-bold uppercase tracking-widest text-[#28c2ff]">
          Part 2
        </span>
      </div>

      <div className="space-y-1.5 text-center my-auto py-1">
        <div className="w-7 h-0.5 bg-[#e16922] mx-auto rounded-full" />
        <p
          className={`font-display font-black tracking-tight leading-tight text-white ${
            compact ? 'text-[11px] sm:text-xs' : 'text-sm sm:text-base'
          }`}
        >
          The Corporate Bhagavad Gita
        </p>
        <p
          className={`font-display font-bold text-[#ff8c42] uppercase tracking-wider ${
            compact ? 'text-[9px]' : 'text-[11px]'
          }`}
        >
          Part 2
        </p>
      </div>

      <div className="border-t border-white/15 pt-1.5 text-center">
        <p className="text-[8px] sm:text-[9px] font-semibold text-slate-300 tracking-wide">
          Prasun Kundu
        </p>
      </div>
    </div>
  );
}
