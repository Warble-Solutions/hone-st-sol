import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page itself is a client component, so its metadata is exported from here
export const metadata: Metadata = pageMetadata({
  title: 'Programs & Workshops in Ahmedabad',
  description:
    'Browse Hone ST Solutions programs in Ahmedabad: Bhagavad Gita chanting for children and adults, Discover the Arjuna in You, Finance for Non-Finance, and leadership workshops.',
  path: '/programs',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
