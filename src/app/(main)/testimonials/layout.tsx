import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page itself is a client component, so its metadata is exported from here
export const metadata: Metadata = pageMetadata({
  title: 'Participant Testimonials',
  description:
    'Read what corporate leaders, workshop teams, and Bhagavad Gita chanting learners say about programs by Hone ST Solutions, Ahmedabad.',
  path: '/testimonials',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
