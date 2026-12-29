import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Terms and Conditions',
  description: 'Terms and Conditions of Hone ST Solutions (honestsol.com).',
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-2xs space-y-6">
          <span className="eyebrow-orange">Policies</span>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Terms and Conditions
          </h1>

          <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Use of the Website
              </h2>
              <p>
                By accessing the website, you warrant to {SITE_CONFIG.name} that you are legally entitled to do so and to make use of the information available via the website.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Usage of Products &amp; Services
              </h2>
              <p>
                Our products/services are meant for the use of retail customers as well as commercial/non-retail use. In the event of any breach of the terms and conditions herein and/or misuse/unauthorized use, {SITE_CONFIG.name} reserves the right to withdraw all services from that particular subscription.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Accuracy of Content and Invitation to Offer
              </h2>
              <p>
                {SITE_CONFIG.name} has taken every care in the preparation of the content of this website to ensure that prices quoted are correct at the time of publishing and all products/programs have been fairly described. All prices displayed are exclusive of GST as applicable.
              </p>
              <p className="mt-2">
                All products/services and information displayed on the website constitute an invitation to offer. Your order for purchase constitutes your offer which shall be subject to the terms and conditions as listed herein. {SITE_CONFIG.name} reserves the right to accept or reject your offer in part or in full.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Trademarks
              </h2>
              <p>
                The trademarks, names, logos and service marks (collectively &ldquo;trademarks&rdquo;) displayed on this website are registered and unregistered trademarks of the website owner. Nothing contained on this website should be construed as granting any license or right to use any trademark without the prior written permission of the website owner.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                External Links &amp; Warranties
              </h2>
              <p>
                External links may be provided for your convenience, but they are beyond the control of the website owner and no representation is made as to their content. Use or reliance on any external links and the content is at your own risk. The website owner makes no warranties, representations, statements or guarantees (whether express, implied in law or residual) regarding the website.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Conflict of Terms
              </h2>
              <p>
                If there is a conflict or contradiction between the provisions of these website terms and conditions and any other relevant terms and conditions, policies or notices, the other relevant terms and conditions, policies or notices which relate specifically to a particular section or module of the website shall prevail in respect of your use of the relevant section or module of the website.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-display font-bold text-slate-900 mb-1">
                Applicable Laws
              </h2>
              <p>
                Use of this website shall in all respects be governed by the laws of the courts of <strong>Ahmedabad, Gujarat, India</strong>, regardless of the laws that might be applicable under principles of conflicts of law. The parties agree that the courts located in Ahmedabad, Gujarat, India shall have exclusive jurisdiction over all controversies arising under this agreement and agree that venue is proper in those courts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
