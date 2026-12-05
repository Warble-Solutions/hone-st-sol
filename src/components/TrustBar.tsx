import React from 'react';

export default function TrustBar() {
  const stats = [
    {
      value: '75+',
      label: 'Organizations Benefitted',
      detail: 'Mentored across Business Consulting & TNI Corporate Trainings',
      color: 'text-[#e16922]',
      tag: 'Since 2018',
    },
    {
      value: '25,000+',
      label: 'Individuals Touched',
      detail: 'Employees, Entrepreneurs, Students & Home Makers',
      color: 'text-[#0284c7]',
      tag: 'Holistic Reach',
    },
    {
      value: '100+ Yrs',
      label: 'Collective Experience',
      detail: 'Boardroom strategies executed on the ground with empathy',
      color: 'text-slate-900',
      tag: 'Renowned Faculty',
    },
    {
      value: '50%',
      label: 'Book Proceeds Donated',
      detail: 'Utilized towards education of girls & underprivileged children',
      color: 'text-[#e16922]',
      tag: 'Noble Cause',
    },
  ];

  return (
    <section className="py-14 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5"
            >
              <span className="text-[11px] font-display font-bold uppercase tracking-wider text-slate-400">
                {item.tag}
              </span>
              <div className={`text-3xl lg:text-4xl font-display font-black tracking-tight ${item.color}`}>
                {item.value}
              </div>
              <h3 className="text-sm font-display font-bold text-slate-900">
                {item.label}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
