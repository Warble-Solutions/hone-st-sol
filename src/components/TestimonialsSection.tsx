'use client';

import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amit Bose',
    title: 'Business Director',
    company: 'DSM B2C BusinessMANDI (Making a Nutritional Difference to India)',
    tag: 'Bhagavad Gita & Group Chanting',
    quote:
      "The Bhagavad Gita is an incredible scripture that teaches one and all how to live life, and how in progressing in spiritual life, it's not really denouncing and giving up actions, but actually how to do the action with full devotion and single minded focus, without the attraction and expectation of results, and neither a fear of failure. While reading the verses and reflecting on the same is great, chanting in a group elevates the entire experience. During the group chanting, different individuals' thoughts become one and merge into one rhythm, creating a huge positive energy that empowers, enlivens and awakens us.",
    rating: 5,
    initials: 'AB',
  },
  {
    id: 2,
    name: 'Varsha Adhikari',
    title: 'Managing Director',
    company: 'Tinctura Colour',
    tag: 'Chaste Uccharan & Sound Energy',
    quote:
      "Earlier, chanting for me was to recite some selective shlokas. Though I read Gita, I never gave a real try to Gita chanting. But chanting with Prasun opened up a new vista, a new perspective to understand the importance of sound energy. Prasun helped me to improve my diction with his own chaste uccharan and with simple yet specific instructions. He also made us repeat and absorb the verse completely. The whole process helped me and my family to welcome Gita with love and reverence to our lives.",
    rating: 5,
    initials: 'VA',
  },
  {
    id: 3,
    name: 'Mr Amit Gulati',
    title: 'CEO',
    company: 'My Car My Ride',
    tag: 'Discover the Arjuna in You (AMA, Ahmedabad)',
    quote:
      "I distinctly remember going to a workshop conducted by Mr. Prasun Kundu at AMA, Ahmedabad on the topic, 'Discover the Arjuna in You'. The workshop was nice, and I was awestruck by Prasun's pronunciation of the shlokas of Bhagavad Gita. We started with Chapter 18 and it was Prasun's patience and methodology of teaching that helped me learn. Now I go through Bhagavad Gita shlokas every day — it helps me ease down, betters my composure, solves a lot of day-to-day problems, and helps me overcome delusion each and every time.",
    rating: 5,
    initials: 'AG',
  },
  {
    id: 4,
    name: 'Mr Biswajit Adhikari',
    title: 'AVP',
    company: 'VIVRO Financial Services Private Limited',
    tag: 'Gita Chanting is Enchanting',
    quote:
      'Gita chanting is eternally enchanting. For the first time in my life, I attempted to do Gita chanting by joining the session. There were two distinct takeaways for me: first, Gita chanting is not as difficult as I always thought, and Prasun made it simpler and easier to learn the nuances of chanting. Second, I never thought Gita chanting would be as blissful as I personally experienced. I fall short of words to explain the bliss and peace of doing Gita chanting on a daily basis.',
    rating: 5,
    initials: 'BA',
  },
  {
    id: 5,
    name: 'Khushal Lalwani',
    title: 'Entrepreneur',
    company: 'Ahmedabad',
    tag: 'Corporate Relevance & Equipoise',
    quote:
      'Blessed to be a part of enchanting and enticing Shri Bhagavad Gita chanting with Prasun. With every Shloka I felt much decluttered and many confusions were cleared. Every chanting session prepared us for more learning and understanding of modern world day-to-day challenges. Other than the relevance of Bhagavad Gita in today’s corporate world explained by Prasun, what also makes me a big fan is its importance in making us more equipoised in any situation.',
    rating: 5,
    initials: 'KL',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="eyebrow-orange">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Experiences Shared by <span className="text-[#0284c7]">Leaders &amp; Participants</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Authentic reflections from corporate leaders, entrepreneurs, and participants of our workshops and chanting sessions.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-[#e16922] hover:text-[#e16922] transition-colors bg-white flex items-center justify-center cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-slate-200 hover:border-[#0284c7] hover:text-[#0284c7] transition-colors bg-white flex items-center justify-center cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-6 right-8 text-slate-200/70 pointer-events-none">
            <Quote className="w-20 h-20 sm:w-28 sm:h-28 opacity-40" />
          </div>

          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200/80">
                {t.tag}
              </span>
            </div>

            <blockquote className="text-base sm:text-lg lg:text-xl text-slate-800 font-medium leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            <div className="pt-5 border-t border-slate-200 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#e16922] text-white font-black text-sm flex items-center justify-center">
                {t.initials}
              </div>
              <div>
                <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  {t.name}
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7]" />
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  {t.title} &bull; <strong className="text-slate-800">{t.company}</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-3 flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === current ? 'w-10 bg-[#e16922]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
