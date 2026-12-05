import React from 'react';
import Image from 'next/image';
import { Play, ArrowRight } from 'lucide-react';
import { YouTubeIcon } from './SocialIcons';
import { SITE_CONFIG } from '@/lib/site-config';

const mediaCards = [
  {
    title: 'Discover the Arjuna in You — Full Seminar at AMA, Ahmedabad',
    type: 'Keynote Session',
    category: 'Corporate Bhagavad Gita',
    image: '/images/gallery/workshop-2.jpeg',
    desc: 'Recorded at the Seminar Hall of Ahmedabad Management Association (AMA) before 200+ participants, followed by an interactive Q&A with Author Prasun Kundu.',
    speaker: 'Mr Prasun Kundu',
    link: 'https://youtu.be/68fLyFiaDoM',
  },
  {
    title: 'Daily Bhagavad Gita Chanting Tutorials — Chapter 2 Shlokas',
    type: 'YouTube Playlist',
    category: 'Gita Chanting is Enchanting',
    image: '/images/curated/chanting-harmony.jpg',
    desc: 'Learn to read and chant original Sanskrit shlokas accurately at your convenience with clear verse breakdowns and pronunciation guidance.',
    speaker: 'Sandhya & Prasun Kundu',
    link: 'https://www.youtube.com/watch?v=fzNIxAa9Ccg',
  },
  {
    title: 'Bhagavad Gita Chanting — Chapter 10 (Vibhuti Yoga)',
    type: 'Chanting Tutorial',
    category: 'हर घर गीता Initiative',
    image: '/images/curated/gita-wisdom.jpg',
    desc: 'Experience the rhythm and sound energy of Shrimad Bhagavad Gita Chapter 10 chanting from our free YouTube learning repository.',
    speaker: 'Hone ST Solutions Channel',
    link: 'https://www.youtube.com/watch?v=QXHicZfwxLE',
  },
];

export default function VideoWisdom() {
  return (
    <section className="py-20 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="eyebrow-orange">Our YouTube Channel</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Bhagavad Gita Chanting <span className="text-[#0284c7]">Tutorials &amp; Talks</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Subscribe to our YouTube channel <strong>Prasun Kundu</strong> — equipped with free playlists on Bhagavad Gita Chanting Tutorials and corporate talks so you can learn at your convenience.
            </p>
          </div>

          <a
            href={SITE_CONFIG.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-colors shrink-0"
          >
            <YouTubeIcon className="w-4 h-4" />
            <span>Subscribe on YouTube</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mediaCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between card-clean group"
            >
              <a
                href={card.link}
                target="_blank"
                rel="noreferrer"
                className="relative h-48 bg-slate-100 overflow-hidden block"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/95 shadow-md flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="px-2.5 py-1 rounded-md bg-white/95 text-[11px] text-slate-800 font-bold">
                    {card.category}
                  </span>
                </div>
              </a>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#e16922]">
                    {card.type}
                  </span>
                  <h3 className="text-lg font-display font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">{card.speaker}</span>
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0284c7] hover:underline"
                  >
                    <span>Watch Video</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
