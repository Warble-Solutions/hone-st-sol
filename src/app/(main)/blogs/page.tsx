import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import HindiText from '@/components/HindiText';
import CinematicBanner from '@/components/CinematicBanner';
import { REAL_BLOG_POSTS } from '@/data/blogs';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Blogs | Bhagavad Gita, Leadership & Chanting Articles',
  description:
    'Read articles by Mr Prasun Kundu and Mrs Sandhya Kundu on applying Shrimad Bhagavad Gita to management, leadership, shloka structure, and daily chanting.',
  path: '/blogs',
});

export default function BlogsIndexPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <CinematicBanner
        image="/images/gallery/arjuna-gunas-whiteboard.jpg"
        imageAlt="Hone ST Solutions Insights and Blogs"
        label="Hone ST Insights"
        labelColor="orange"
        titlePrefix="Articles &"
        titleHighlight="Reflections"
        highlightColor="orange"
        subtitle="Bhagavad Gita insights, management principles, and daily chanting guides by our founders"
      />

      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {REAL_BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-white/95 text-[12px] font-bold text-ink-orange">
                    <HindiText>{post.category}</HindiText>
                  </span>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                    <span>{post.author}</span>
                    <span>&bull;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-ink-cyan" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-display font-black text-slate-950 group-hover:text-ink-cyan transition-colors leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-ink-orange group-hover:text-ink-cyan transition-colors">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
