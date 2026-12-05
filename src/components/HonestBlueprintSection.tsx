import React from 'react';
import { Compass, TrendingUp, Users, Sparkles, CheckCircle2 } from 'lucide-react';

const acronymItems = [
  {
    letter: 'H',
    highlight: 'Harmonizing Opportunities',
    detail: 'Aligning latent capabilities across people and systems into one clear direction',
    accent: 'orange',
  },
  {
    letter: 'E',
    highlight: 'Enhancing Productivity',
    detail: 'Streamlining processes and daily focus for consistent measurable outcomes',
    accent: 'cyan',
  },
  {
    letter: 'N',
    highlight: 'Nurturing Synergies',
    detail: 'Bridging boardroom strategy with frontline workforce energy and trust',
    accent: 'orange',
  },
  {
    letter: 'T',
    highlight: 'Transforming Organizations & Individuals',
    detail: 'Creating lasting growth in business performance and personal composure',
    accent: 'cyan',
  },
];

const missionDrivers = [
  'Upgrading business systems & processes',
  'Data-driven insights & objective decision-making',
  'In-depth organizational & market research',
  'Experiential L&D for enhanced productivity',
  'End-to-end digital transformation',
];

export default function HonestBlueprintSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left 7 Cols: H-O-N-E-S-T Acronym Matrix */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-[11px] font-display font-extrabold uppercase tracking-widest text-[#e16922]">
              One Stop Solution Framework
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-black text-slate-950 mt-0.5">
              The Meaning of Hone ST Solutions
            </h3>
          </div>
          <div className="hidden sm:flex items-center gap-1 font-display font-black text-lg tracking-tight">
            <span className="px-2 py-0.5 rounded bg-[#fef4ee] text-[#e16922]">Hone</span>
            <span className="px-2 py-0.5 rounded bg-[#eefaff] text-[#0284c7]">ST</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {acronymItems.map((item) => {
            const isOrange = item.accent === 'orange';
            return (
              <div
                key={item.letter}
                className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-9 h-9 rounded-lg font-display font-black text-base flex items-center justify-center text-white shrink-0 ${
                      isOrange ? 'bg-[#e16922]' : 'bg-[#0284c7]'
                    }`}
                  >
                    {item.letter}
                  </span>
                  <h4 className="text-sm font-display font-bold text-slate-900 leading-snug">
                    {item.highlight}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right 5 Cols: Vision & Mission Pillars (Replaces values-1.png PowerPoint graphic) */}
      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-md">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-widest text-[#28c2ff]">
            <Compass className="w-4 h-4 text-[#28c2ff]" />
            <span>Vision &amp; Mission</span>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff8c42]">
              Our Vision
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Harmonize Opportunities to Enhance Productivity by Nurturing Synergies to Transform individuals and organizations.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#28c2ff] block">
              Our Mission — Help Businesses Scale Up Via
            </span>
            <ul className="space-y-2">
              {missionDrivers.map((m) => (
                <li key={m} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#28c2ff] shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <span>Founded in 2018 &bull; Ahmedabad</span>
          <span className="font-bold text-white">75+ Organizations</span>
        </div>
      </div>
    </div>
  );
}
