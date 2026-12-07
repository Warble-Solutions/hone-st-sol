import type { Metadata } from 'next';
import MainNavbar from '@/components/MainNavbar';
import MainFooter from '@/components/MainFooter';
import BookingModalProvider from '@/components/BookingModalProvider';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: {
    default: 'Hone ST Solutions | Bhagavad Gita, Business Consulting & Corporate Training',
    template: '%s | Hone ST Solutions',
  },
  description:
    'Supporting organizations and individuals since 2018 through Bhagavad Gita programs ("Discover the Arjuna in You"), Business Consulting (Start Up to Scale Up), and customized Corporate Trainings in Ahmedabad.',
  keywords: [
    'Hone ST Solutions',
    'Bhagavad Gita Training Ahmedabad',
    'Discover the Arjuna in You',
    'Gita Chanting is Enchanting',
    'Business Consulting Ahmedabad',
    'Corporate Training Ahmedabad',
    'Prasun Kundu',
    'Sandhya Kundu',
  ],
  authors: [{ name: 'Prasun Kundu' }],
  openGraph: {
    title: 'Hone ST Solutions | What Mind Can Conceive, Man Can Achieve',
    description:
      'Harmonizing Opportunities to Enhance productivity by Nurturing Synergies to Transform organizations and Individuals.',
    url: 'https://honestsol.com',
    siteName: 'Hone ST Solutions',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function MainSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.name,
    image: 'https://honestsol.com/logo/hone-ST-logo.webp',
    '@id': 'https://honestsol.com',
    url: 'https://honestsol.com',
    telephone: SITE_CONFIG.contact.phones[0],
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_CONFIG.contact.addressLine1}, Off Corporate Road, Makarba`,
      addressLocality: SITE_CONFIG.contact.city,
      addressRegion: SITE_CONFIG.contact.state,
      postalCode: SITE_CONFIG.contact.postalCode,
      addressCountry: SITE_CONFIG.contact.country,
    },
    sameAs: [
      SITE_CONFIG.socials.linkedin,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.youtube,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BookingModalProvider>
        <MainNavbar />
        <main className="flex-grow">{children}</main>
        <MainFooter />
      </BookingModalProvider>
    </>
  );
}
