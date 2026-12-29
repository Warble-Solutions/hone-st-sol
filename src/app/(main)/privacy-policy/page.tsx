import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy Policy of Hone ST Solutions (honestsol.com).',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-2xs space-y-6">
          <span className="eyebrow-orange">Policies</span>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Privacy Policy
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              At <strong>{SITE_CONFIG.name}</strong>, we are committed to safeguarding your privacy. You can read our{' '}
              <Link href="/terms-and-conditions" className="text-ink-cyan font-semibold hover:underline">
                Terms and Conditions
              </Link>{' '}
              to know more. In case you do not agree with these terms and conditions, please do not sign up and use the services of {SITE_CONFIG.name}.
            </p>
            <p>
              When you access the {SITE_CONFIG.name} website (website, mobile site, mobile search, SMS, WAP and any other medium collectively referred to as &lsquo;Media&rsquo;) you may be required to share certain information such as your name, address, contact number, payment details and similar personal information with us (collectively referred to as &lsquo;Personal Information&rsquo;).
            </p>
            <p>
              This information is collected to help us process your order or registration and to offer you the best possible services. We do <strong>NOT sell your information or share it with third parties for their marketing</strong>. We use trusted service providers to run this website, including website hosting, secure database storage, and email delivery, and they process your information only on our behalf. Beyond this, we will share your personal information only if we have your written consent to do so or if we are required to do so by a court of law. You can rest assured that your information is safe with us.
            </p>
            <p>
              We have sufficient anti-hacking, defense and security mechanisms in place to protect your identity and information so you can engage with {SITE_CONFIG.name} without having to be troubled by privacy issues.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-200 text-xs text-slate-500">
            Questions? Write to us at{' '}
            <a href={SITE_CONFIG.contact.emailHref} className="font-semibold text-ink-orange hover:underline">
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
