import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { MAIN_SITE_ORIGIN, DIGITAL_SITE_ORIGIN } from '@/lib/site-config';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host = (headersList.get('host') || '').toLowerCase();
  const origin =
    host.startsWith('digital.') || host.startsWith('digital-')
      ? DIGITAL_SITE_ORIGIN
      : MAIN_SITE_ORIGIN;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
