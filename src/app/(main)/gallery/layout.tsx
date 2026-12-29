import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page itself is a client component, so its metadata is exported from here
export const metadata: Metadata = pageMetadata({
  title: 'Photo Gallery',
  description:
    'Photos from Hone ST Solutions Bhagavad Gita sessions, corporate workshops, book events, and the Training Centre at Titanium Business Park, Ahmedabad.',
  path: '/gallery',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
