import type { Metadata } from 'next';
import { SITE_CONFIG, MAIN_SITE_ORIGIN, DIGITAL_SITE_ORIGIN } from './site-config';

const SITES = {
  main: {
    origin: MAIN_SITE_ORIGIN,
    name: SITE_CONFIG.name,
    image: { url: '/images/og/main.jpg', width: 1200, height: 630, alt: SITE_CONFIG.name },
  },
  digital: {
    origin: DIGITAL_SITE_ORIGIN,
    name: SITE_CONFIG.digitalName,
    image: { url: '/images/og/digital.jpg', width: 1200, height: 630, alt: SITE_CONFIG.digitalName },
  },
} as const;

interface PageMetadataInput {
  site?: keyof typeof SITES;
  /** Omit on a homepage to keep the layout's default title. */
  title?: string;
  description: string;
  /** Public path on that site. Digital paths exclude the internal /digital prefix. */
  path: string;
  image?: { url: string; alt: string };
  type?: 'website' | 'article';
  keywords?: string[];
}

/**
 * Canonical URL plus matching Open Graph and Twitter tags for one page.
 * Next.js replaces nested openGraph objects instead of merging them, so every
 * page needs the complete set.
 */
export function pageMetadata({
  site = 'main',
  title,
  description,
  path,
  image,
  type = 'website',
  keywords,
}: PageMetadataInput): Metadata {
  const { origin, name, image: defaultImage } = SITES[site];
  const url = path === '/' ? origin : `${origin}${path}`;
  const socialTitle = title ? `${title} | ${name}` : name;
  const images = [image ?? defaultImage];

  return {
    ...(title ? { title } : {}),
    ...(keywords ? { keywords } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { title: socialTitle, description, url, siteName: name, locale: 'en_IN', type, images },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images },
  };
}
