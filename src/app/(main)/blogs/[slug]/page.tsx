import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, BookOpen } from 'lucide-react';
import { REAL_BLOG_POSTS, getBlogBySlug } from '@/data/blogs';
import HindiText from '@/components/HindiText';
import { pageMetadata } from '@/lib/seo';
import RegisterProgramButton from '@/components/RegisterProgramButton';

export const dynamicParams = false;

export function generateStaticParams() {
  return REAL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: 'Article Not Found' };

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    type: 'article',
    image: { url: post.coverImage, alt: post.title },
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = REAL_BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Article Hero */}
      <section className="bg-white border-b border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-slate-500 hover:text-ink-orange transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blogs</span>
          </Link>

          <div className="space-y-3">
            <span className="eyebrow-orange"><HindiText>{post.category}</HindiText></span>
            <h1 className="text-3xl sm:text-5xl font-display font-black text-slate-950 tracking-tight leading-[1.12]">
              {post.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-200 shrink-0">
                <Image
                  src={post.authorPortrait}
                  alt={post.author}
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-sm font-display font-bold text-slate-950">{post.author}</p>
                <p className="text-xs text-slate-500">{post.authorRole}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
              <Clock className="w-3.5 h-3.5 text-ink-cyan" />
              {post.readTime}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-sm mt-4">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 850px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full Authentic Article Content */}
      <article className="py-14 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-12 shadow-2xs space-y-6">
          {post.blocks.map((block, idx) => {
            if (block.type === 'h2') {
              return (
                <h2
                  key={idx}
                  className="text-2xl sm:text-3xl font-display font-black text-slate-950 pt-4 leading-snug"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'h3') {
              return (
                <h3
                  key={idx}
                  className="text-xl font-display font-bold text-slate-900 pt-2 leading-snug"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === 'shloka') {
              return (
                <div
                  key={idx}
                  className="my-4 p-6 sm:p-8 rounded-2xl bg-[#fef4ee]/80 border border-[#e16922]/25 text-center space-y-3"
                >
                  <div className="space-y-1">
                    {block.lines.map((line, i) => (
                      <p
                        key={i}
                        className="text-lg sm:text-xl font-display font-bold text-[#c95919] leading-relaxed"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  {block.translation && (
                    <p className="text-xs sm:text-sm italic text-slate-700 max-w-2xl mx-auto pt-2 border-t border-[#e16922]/15">
                      {block.translation}
                    </p>
                  )}
                </div>
              );
            }
            if (block.type === 'quote') {
              return (
                <blockquote
                  key={idx}
                  className="border-l-4 border-[#0284c7] bg-[#eefaff]/60 pl-5 pr-5 py-4 rounded-r-xl text-sm sm:text-base italic font-semibold text-slate-800"
                >
                  &ldquo;{block.text}&rdquo;
                </blockquote>
              );
            }
            if (block.type === 'ul') {
              return (
                <ul key={idx} className="space-y-2.5 pl-1">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-ink-orange shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {block.text}
              </p>
            );
          })}

          {/* Bottom Article CTA */}
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-6 rounded-2xl">
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xs font-extrabold uppercase tracking-wider text-ink-orange">
                Experience Shrimad Bhagavad Gita
              </p>
              <h3 className="text-lg font-display font-black text-slate-950">
                Join Free Gita Chanting or Explore Our Books
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RegisterProgramButton
                programSlug="gita-chanting-adults"
                label="Register Free Chanting"
                variant="orange"
              />
              <Link
                href="/our-books"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-slate-300 text-slate-900 font-display font-bold text-sm hover:bg-slate-100 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-ink-cyan" />
                <span>Our Books</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="pb-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
          More Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/blogs/${r.slug}`}
              className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden card-clean group block"
            >
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={r.coverImage}
                  alt={r.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[12px] font-bold uppercase tracking-wider text-ink-orange">
                  <HindiText>{r.category}</HindiText>
                </span>
                <h3 className="text-base font-display font-bold text-slate-950 group-hover:text-ink-cyan transition-colors">
                  {r.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-ink-cyan pt-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
