import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getDigitalSiteUrl, getMainSiteUrl } from '@/lib/site-config';

type ServiceKey = 'bhagavad-gita' | 'business-consulting' | 'corporate-training' | 'digital-solutions';

interface OtherServicesProps {
  exclude: ServiceKey;
  fromDigitalSubdomain?: boolean;
}

export default function OtherServicesSection({
  exclude,
  fromDigitalSubdomain = false,
}: OtherServicesProps) {
  const allServices: {
    key: ServiceKey;
    title: string;
    image: string;
    href: string;
    external?: boolean;
  }[] = [
    {
      key: 'bhagavad-gita',
      title: 'Bhagavad Gita',
      image: '/images/gallery/live-session-06.jpg',
      href: fromDigitalSubdomain ? getMainSiteUrl('/bhagavad-gita') : '/bhagavad-gita',
      external: fromDigitalSubdomain,
    },
    {
      key: 'business-consulting',
      title: 'Business Consulting',
      image: '/images/digital-work/case-b2b-boardroom.jpg',
      href: fromDigitalSubdomain ? getMainSiteUrl('/business-consulting') : '/business-consulting',
      external: fromDigitalSubdomain,
    },
    {
      key: 'corporate-training',
      title: 'Corporate Training',
      image: '/images/gallery/live-session-12.jpg',
      href: fromDigitalSubdomain ? getMainSiteUrl('/corporate-training') : '/corporate-training',
      external: fromDigitalSubdomain,
    },
    {
      key: 'digital-solutions',
      title: 'Digital Solutions',
      image: '/images/digital-work/digital-hero-automation.jpg',
      href: getDigitalSiteUrl('/'),
      external: true,
    },
  ];

  const items = allServices.filter((s) => s.key !== exclude);

  return (
    <section className="py-16 bg-slate-50/80 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center space-y-2">
          <span className="eyebrow-orange justify-center">Explore More</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Our Other Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => {
            const inner = (
              <div className="relative h-60 w-full bg-slate-900 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                  <h3 className="text-xl font-display font-black text-white">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-[#28c2ff] group-hover:text-[#ff8c42] transition-colors shrink-0">
                    <span>Learn More</span>
                    {item.external ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </span>
                </div>
              </div>
            );

            return item.external ? (
              <a
                key={item.key}
                href={item.href}
                className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg transition-all group block"
              >
                {inner}
              </a>
            ) : (
              <Link
                key={item.key}
                href={item.href}
                className="rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-lg transition-all group block"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
