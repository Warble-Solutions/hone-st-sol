import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { REAL_BLOG_POSTS } from '@/data/blogs';
import { DIGITAL_SERVICES, DIGITAL_CASE_STUDIES } from '@/data/digital-services';
import { MAIN_SITE_ORIGIN, DIGITAL_SITE_ORIGIN } from '@/lib/site-config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers();
  const host = (headersList.get('host') || '').toLowerCase();
  const now = new Date();

  if (host.startsWith('digital.') || host.startsWith('digital-')) {
    const base = DIGITAL_SITE_ORIGIN;
    return [
      { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
      ...DIGITAL_SERVICES.map((svc) => ({
        url: `${base}/${svc.slug}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      })),
      {
        url: `${base}/case-studies`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      },
      ...DIGITAL_CASE_STUDIES.map((cs) => ({
        url: `${base}/case-studies/${cs.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
      {
        url: `${base}/contact`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      },
    ];
  }

  const base = MAIN_SITE_ORIGIN;
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/bhagavad-gita`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/business-consulting`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/corporate-training`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/programs`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/training-center`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/our-books`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/blogs`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    ...REAL_BLOG_POSTS.map((post) => ({
      url: `${base}/blogs/${post.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${base}/digital`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    ...DIGITAL_SERVICES.map((svc) => ({
      url: `${base}/digital/${svc.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    { url: `${base}/digital/case-studies`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...DIGITAL_CASE_STUDIES.map((cs) => ({
      url: `${base}/digital/case-studies/${cs.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${base}/digital/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/brochure`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/testimonials`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms-and-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/cancellation-and-returns-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
