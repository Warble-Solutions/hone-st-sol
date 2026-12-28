import type { Metadata } from 'next';
import DigitalNavbar from '@/components/DigitalNavbar';
import DigitalFooter from '@/components/DigitalFooter';
import ProposalModalProvider from '@/components/ProposalModalProvider';

export const metadata: Metadata = {
  title: {
    default: 'Hone ST Digital Solutions | AI Automation, SEO/AEO/GEO, Web Software & LMS',
    template: '%s | Hone ST Digital Solutions',
  },
  description:
    'Practical digital solutions by Hone ST Solutions: AI Agents & Workflow Automation, SEO/AEO/GEO Search Visibility, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
  keywords: [
    'Hone ST Digital Solutions',
    'AI Agents & Workflow Automation',
    'SEO AEO GEO Services',
    'Web App & Custom Software Development',
    'Interactive LMS E-Learning Development',
    'Instructional Design & Content Digitization',
  ],
  openGraph: {
    title: 'Hone ST Digital Solutions | AI Automation, SEO/AEO/GEO, Web Software & LMS',
    description:
      'AI Agents & Automation, SEO/AEO/GEO, Web, App & Custom Software, and Interactive LMS & Content Digitization.',
    url: 'https://digital.honestsol.com',
    siteName: 'Hone ST Digital Solutions',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function DigitalSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProposalModalProvider>
      <DigitalNavbar />
      <main className="flex-grow">{children}</main>
      <DigitalFooter />
    </ProposalModalProvider>
  );
}
