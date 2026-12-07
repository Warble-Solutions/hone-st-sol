import type { Metadata } from 'next';
import DigitalNavbar from '@/components/DigitalNavbar';
import DigitalFooter from '@/components/DigitalFooter';
import ProposalModalProvider from '@/components/ProposalModalProvider';

export const metadata: Metadata = {
  title: {
    default: 'Hone ST Digital Solutions | Websites, Apps, SEO & Digital Transformation',
    template: '%s | Hone ST Digital Solutions',
  },
  description:
    'Practical Digital Solutions by Hone ST Solutions including Website & App Development, SEO, Google Ads, Social Media Management, Email Marketing, Content Digitalization & Online LMS Courses.',
  keywords: [
    'Hone ST Digital Solutions',
    'Website Development Ahmedabad',
    'App Development Ahmedabad',
    'SEO and Google Ads Agency',
    'Content Digitalization',
    'Social Media Marketing Ahmedabad',
    'LMS Interactive Courses',
  ],
  openGraph: {
    title: 'Hone ST Digital Solutions | Websites, SEO, Social Media & Content',
    description:
      'Website & App Development, SEO, Social Media Marketing, Email Marketing, Video Creation & Content Digitalization.',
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
