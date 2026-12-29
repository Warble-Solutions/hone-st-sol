import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Users, BookOpen } from 'lucide-react';
import HeroRollingBanner from '@/components/HeroRollingBanner';
import HindiText from '@/components/HindiText';
import ServicesGrid from '@/components/ServicesGrid';
import { VisionMissionSection, OurValuesSection } from '@/components/HonestBlueprintSection';
import SignatureProgram from '@/components/SignatureProgram';
import ClientTicker from '@/components/ClientTicker';
import VideoWisdom from '@/components/VideoWisdom';
import TestimonialsSection from '@/components/TestimonialsSection';
import RegisterProgramButton from '@/components/RegisterProgramButton';
import { pageMetadata } from '@/lib/seo';
import { REAL_BLOG_POSTS } from '@/data/blogs';

export const metadata: Metadata = pageMetadata({
  description:
    'Supporting organizations and individuals since 2018 through Bhagavad Gita programs ("Discover the Arjuna in You"), Business Consulting (Start Up to Scale Up), and customized Corporate Trainings in Ahmedabad.',
  path: '/',
});

export default function HomePage() {
  const featuredBlogs = REAL_BLOG_POSTS.slice(0, 4);

  return (
    <div className="space-y-0">
      {/* 1. Split-Frame Rolling Hero */}
      <HeroRollingBanner />

      {/* 2. Quote + Metrics + 3 Alternating Business Verticals + Digital Bridge + Shloka 18.66 */}
      <ServicesGrid />

      {/* 3. Our Vision & Mission (Live Site Graphic) */}
      <VisionMissionSection />

      {/* 4. Programs (Live Popup Booking Modal on Register) */}
      <section id="programs" className="py-20 lg:py-24 bg-slate-50/70 scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-5">
            <div className="space-y-2.5">
              <span className="eyebrow-orange">Free at Ahmedabad Training Centre</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
                Programs
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4 text-[#28c2ff]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Program 1: Children */}
            <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between">
              <div>
                <div className="relative h-72 sm:h-80 w-full bg-slate-100">
                  <Image
                    src="/images/gallery/children-gita-batch.jpg"
                    alt="Gita Chanting Is Enchanting for Children"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-5 left-5 px-3.5 py-1 rounded-md bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    Free &bull; Children
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                    Gita Chanting Is Enchanting for Children
                  </h3>
                  <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100">
                      <Users className="w-4 h-4 text-ink-orange" /> Below 18 Years
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100">
                      <Clock className="w-4 h-4 text-ink-cyan" /> Sundays &bull; 11:00 AM – 12:00 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-8">
                <RegisterProgramButton
                  programSlug="gita-chanting-children"
                  label="Register Now"
                  variant="orange"
                  fullWidth
                />
              </div>
            </div>

            {/* Program 2: Adults */}
            <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden card-clean flex flex-col justify-between">
              <div>
                <div className="relative h-72 sm:h-80 w-full bg-slate-100">
                  <Image
                    src="/images/gallery/live-session-06.jpg"
                    alt="Gita Chanting Is Enchanting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-5 left-5 px-3.5 py-1 rounded-md bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    Free &bull; Adults
                  </span>
                </div>

                <div className="p-7 sm:p-8 space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                    Gita Chanting Is Enchanting
                  </h3>
                  <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100">
                      <Users className="w-4 h-4 text-ink-orange" /> 18 Years Onwards
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100">
                      <Clock className="w-4 h-4 text-ink-cyan" /> Mon – Fri &bull; 3:00 PM – 4:00 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-7 sm:px-8 pb-8">
                <RegisterProgramButton
                  programSlug="gita-chanting-adults"
                  label="Register Now"
                  variant="cyan"
                  fullWidth
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Values (Live Site Graphic) */}
      <OurValuesSection />

      {/* 6. Signature Program & Books 50% CSR Showcase */}
      <SignatureProgram />

      {/* 7. Our Clients & Engagements */}
      <ClientTicker />

      {/* 8. Our YouTube Channel (@har_ghar_gita) */}
      <VideoWisdom limit={6} />

      {/* 9. Real Blogs */}
      <section id="blogs" className="py-20 lg:py-24 bg-white border-t border-slate-200/80 scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-5">
            <div className="space-y-2.5">
              <span className="eyebrow-cyan">Articles &amp; Perspectives</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-950 tracking-tight">
                Blogs
              </h2>
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <BookOpen className="w-4 h-4 text-[#28c2ff]" />
              <span>View All 6 Articles</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBlogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white card-clean group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[12px] font-bold text-ink-orange">
                      <HindiText>{post.category}</HindiText>
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-lg font-display font-bold text-slate-950 group-hover:text-ink-cyan transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {post.author} &bull; {post.readTime}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-ink-cyan group-hover:text-ink-orange transition-colors">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Testimonials */}
      <TestimonialsSection />
    </div>
  );
}
