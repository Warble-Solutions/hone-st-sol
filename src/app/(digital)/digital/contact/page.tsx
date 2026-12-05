import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact Digital Team',
  description:
    'Get in touch with Hone ST Digital Solutions for Website & App Development, SEO, Google Ads, Social Media, Email Marketing, and Content Digitalization.',
};

export default function DigitalContactPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="eyebrow-cyan">Happy to Help</span>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-950 tracking-tight">
            Contact Hone ST Digital Solutions
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
            Let&rsquo;s build and grow your digital presence — reach out for Website &amp; App Development, SEO, Social Media, Email Marketing, Video Creation, or Content Digitalization.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-5">
              <h2 className="text-2xl font-display font-black text-slate-950">
                Direct Contact Details
              </h2>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#fef4ee] text-[#e16922] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Mobile Numbers
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[0]}
                    className="block text-base font-display font-bold text-slate-900 hover:text-[#e16922] transition-colors mt-0.5"
                  >
                    {SITE_CONFIG.contact.phones[0]}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.phonesHref[1]}
                    className="block text-base font-display font-bold text-slate-900 hover:text-[#e16922] transition-colors"
                  >
                    {SITE_CONFIG.contact.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#eefaff] text-[#0284c7] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="block text-base font-display font-bold text-slate-900 hover:text-[#0284c7] transition-colors mt-0.5"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#fef4ee] text-[#e16922] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Ahmedabad Office
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed mt-0.5 font-medium">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
              <h2 className="text-2xl font-display font-black text-slate-950 mb-2">
                Send a Digital Project Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Share your requirements below and our digital team will respond promptly.
              </p>

              <Suspense fallback={<div className="py-12 text-sm text-slate-500">Loading form...</div>}>
                <ContactForm defaultSubject="Digital Solutions Enquiry" />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
