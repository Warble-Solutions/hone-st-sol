'use client';

import React, { useState } from 'react';
import CinematicBanner from '@/components/CinematicBanner';
import { Star, Quote } from 'lucide-react';

interface TestimonialItem {
  name: string;
  role: string;
  category: 'Corporate Leaders' | 'Gita Chanting' | 'Adani Solar Workshops';
  quote: string;
}

const allTestimonials: TestimonialItem[] = [
  {
    name: 'Amit Bose',
    role: 'Business Director, DSM B2C BusinessMANDI',
    category: 'Corporate Leaders',
    quote:
      'While reading verses and reflecting is great, chanting in a group lifts the whole experience, bringing thoughts into one rhythm and creating strong positive energy.',
  },
  {
    name: 'Varsha Adhikari',
    role: 'Managing Director, Tinctura Colour',
    category: 'Corporate Leaders',
    quote:
      'Chanting with Prasun opened a new perspective on sound energy. He improved my diction with his own chaste uccharan and helped my family welcome the Gita with love and reverence.',
  },
  {
    name: 'Mr Amit Gulati',
    role: 'CEO, My Car My Ride',
    category: 'Corporate Leaders',
    quote:
      'I had no background in Sanskrit and got stuck on the first shloka for 20 minutes. Prasun’s patience and teaching style helped me read Bhagavad Gita shlokas daily and stay composed.',
  },
  {
    name: 'Mr Biswajit Adhikari',
    role: 'AVP, VIVRO Financial Services Pvt Ltd',
    category: 'Gita Chanting',
    quote:
      'Gita chanting is eternally enchanting. Prasun made it simpler and easier to learn the nuances of chanting, and I fall short of words to explain the peace of doing Gita chanting daily.',
  },
  {
    name: 'Geet Anjali',
    role: 'Associate Project Manager, Infostretch',
    category: 'Gita Chanting',
    quote:
      'Prasun’s pronunciation of shlokas was so authentic and melodic that attendees got mesmerized. I learned the rules and nitty-gritties of chanting and now know how to chant properly.',
  },
  {
    name: 'Shrabani Ghorai',
    role: 'Teacher',
    category: 'Gita Chanting',
    quote:
      'After joining Mr Prasun Kundu’s "Gita Chanting Is Enchanting" batch, his explanation of how to pronounce every word, symbol, and meaning of each shloka made chanting a blissful experience.',
  },
  {
    name: 'Khushal Lalwani',
    role: 'Entrepreneur, Ahmedabad',
    category: 'Gita Chanting',
    quote:
      'With every shloka I felt decluttered and clearer. Beyond its corporate relevance explained by Prasun, what makes me a big fan is how it keeps us equipoised in any situation.',
  },
  {
    name: 'Deepak Merchant',
    role: 'Business Partner, MeraMsg',
    category: 'Gita Chanting',
    quote:
      'Gita chanting with Prasun Sir is a deeply calming practice that helps us understand Mind, Heart, Body, and Soul and work through inner weaknesses.',
  },
  {
    name: 'Omkar Nath',
    role: 'Online Chanting Batch Participant',
    category: 'Gita Chanting',
    quote:
      'Gita chanting creates a soothing, positive vibe at the start of the day. Chapter after chapter, Sanskrit pronunciation improves and deeper life meanings unravel naturally.',
  },
  {
    name: 'Mr Ashish Mankar',
    role: 'Senior Engineer, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'We were too focused on results. Now I realize inputs are more important than results, as outcomes depend directly on the quality of inputs.',
  },
  {
    name: 'Mr Alpesh Parikh',
    role: 'Manager, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'Evaluation of Vision, Action, Doer, Intellect and Fortitude: I am on my path of Discovering the Arjuna in me!',
  },
  {
    name: 'Mr Sagar Taliyan',
    role: 'Senior Engineer, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'This training helped me discover the Arjuna within, doing the right things ethically and staying calm even in tough situations.',
  },
  {
    name: 'Mr Anil Dave',
    role: 'Associate Manager, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'By far one of the best trainings attended till date. Relating Bhagavad Gita with professional and personal life was an invaluable learning.',
  },
  {
    name: 'Mr Ashok Kumar',
    role: 'Senior Engineer, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'I discovered the Arjuna in me which will help me as a leader in an organization, as a person, and to tide through difficult tests in life.',
  },
  {
    name: 'Mr Viraj Vala',
    role: 'Assistant Manager, Adani Solar',
    category: 'Adani Solar Workshops',
    quote:
      'The 2-day programme on "Discover The Arjuna in You" helped me clearly understand my obligatory duties through a holistic view of life.',
  },
];

const tabs = ['All', 'Corporate Leaders', 'Gita Chanting', 'Adani Solar Workshops'] as const;

export default function TestimonialsPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('All');

  const visible =
    activeTab === 'All'
      ? allTestimonials
      : allTestimonials.filter((t) => t.category === activeTab);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      <CinematicBanner
        image="/images/gallery/nutan-bank-cohort.jpg"
        imageAlt="Hone ST Solutions Participant Testimonials"
        label="25,000+ Lives Touched"
        labelColor="orange"
        titlePrefix="Participant"
        titleHighlight="Testimonials"
        highlightColor="orange"
        subtitle="Feedback from corporate leaders, teams, and daily Bhagavad Gita learners."
      />

      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap gap-2.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-display font-bold border transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#e16922] text-white border-[#e16922]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white border border-slate-200/90 p-7 card-clean flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-200" />
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-[11px] font-bold text-[#0284c7]">
                  {item.category}
                </span>

                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-base font-display font-bold text-slate-950">{item.name}</h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
