import React from 'react';
import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Cancellation and Returns Policy',
  description: 'Cancellation and Returns Policy of Hone ST Solutions (honestsol.com).',
  path: '/cancellation-and-returns-policy',
});

const policyRules = [
  'Order can be cancelled within 2 (two) hours of placing or registration',
  'Orders once shipped or delivered cannot be cancelled',
  'A cancellation fee of 2% of the order value will be charged and you will receive a refund of the remaining amount',
  'We will initiate refund or add credit to your account within 48 hours of cancellation receipt',
];

export default function CancellationAndReturnsPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-2xs space-y-6">
          <span className="eyebrow-orange">Policies</span>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Cancellation and Returns Policy
          </h1>

          <ul className="space-y-3 pt-2">
            {policyRules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm sm:text-base text-slate-700"
              >
                <CheckCircle2 className="w-5 h-5 text-ink-orange shrink-0 mt-0.5" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-slate-200 text-sm text-slate-600">
            <strong>Contact us:</strong>{' '}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="font-bold text-ink-orange hover:underline"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
