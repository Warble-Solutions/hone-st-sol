import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host = (headersList.get('host') || '').toLowerCase();
  const origin = host.startsWith('digital.') || host.startsWith('digital-')
    ? 'https://digital.honestsol.netlify.app'
    : 'https://honestsol.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
