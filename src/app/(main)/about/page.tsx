import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Heart,
  CheckCircle2,
  ArrowRight,
  Building2,
} from 'lucide-react';
import {
  LinkedInIcon,
  FacebookIcon,
  InstagramIcon,
} from '@/components/SocialIcons';
import HonestBlueprintSection from '@/components/HonestBlueprintSection';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Us & Founders',
  description:
    'Learn about Hone ST Solutions, founded in 2018 in Ahmedabad by Mr Prasun Kundu and Mrs Sandhya Kundu — adding value to 75+ organizations and 25,000+ individuals.',
};

const journeyMilestones = [
  {
    period: 'Jul – Dec 2018',
    title: 'Foundation of Hone ST Solutions & First Corporate Workshops',
    desc: 'Founded in Ahmedabad in July 2018 by Mr Prasun Kundu and Mrs Sandhya Kundu. Conducted two sessions of our signature program "Discover the Arjuna in You" for employees of Apple Inc (West India Zone — Gujarat, Maharashtra & MP).',
  },
  {
    period: '6 Jan 2019',
    title: 'World Book Fair Launch — The Corporate Bhagavad Gita',
    desc: 'Unveiled Mr Prasun Kundu’s first book, "The Corporate Bhagavad Gita – Discover the Arjuna in You", at the World Book Fair, Pragati Maidan, New Delhi.',
  },
  {
    period: '2019',
    title: 'Corporate, AMA & Institutional Expansion',
    desc: 'Conducted "Discover the Arjuna in You" and leadership programs for Reliance Retail, Adani Solar & Power, GLS University, IIMM, Calorx Public School, Tourist Guides deployed at the Statue of Unity (SoU), RBSK teams, and a 200+ attendee seminar at Ahmedabad Management Association (AMA).',
  },
  {
    period: '2020 – 2021',
    title: 'Gita Chanting is Enchanting Batches & Management Institutes',
    desc: 'Launched 24–28 hour online batches of "Gita Chanting is Enchanting" alongside interactive sessions for OLX Cash My Car, Volansys, Amity University, MICA, NL Dalmia Institute, Visamo Kids Foundation, and Nutan Nagarik Sahakari Bank.',
  },
  {
    period: '2022 – 2023',
    title: '15+ AMA Certification Batches, Chinmaya Mission & Bhagavad Gita – A Story',
    desc: 'Completed 15+ batches of the Sales & Marketing Certification Course at AMA, served on the judging panel at Chinmaya Mission Ahmedabad Geeta Chanting Competition, trained 50+ employees at OmniMD, and launched "Bhagavad Gita – A Story" (English & Hindi) pledging 50% proceeds to girls’ education.',
  },
  {
    period: 'Present',
    title: 'State-of-the-Art Training Centre at Titanium Business Park, Ahmedabad',
    desc: 'Operating our dedicated training and recording facility at Makarba, Ahmedabad — hosting FREE weekly Bhagavad Gita chanting sessions for adults and children, corporate TNI workshops, and business consulting.',
  },
];

export default function AboutUsPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Clean Header */}
      <section className="bg-white border-b border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-4xl space-y-4">
            <span className="eyebrow-orange">About Hone ST Solutions</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.1] text-slate-950">
              &ldquo;What Mind Can Conceive, <span className="text-[#e16922]">Man Can Achieve</span>&rdquo;
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Germination of an idea in the year 2018 has resulted in adding value to <strong>75+ organizations</strong> and <strong>25,000+ individuals</strong> — made possible by boardroom strategies executed on the ground, training, and mentoring of the workforce spanning over 100 years.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <p className="text-3xl font-display font-black text-slate-950">75+</p>
              <p className="text-xs text-slate-500 font-semibold mt-1 uppercase">Organizations</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <p className="text-3xl font-display font-black text-[#e16922]">25,000+</p>
              <p className="text-xs text-slate-500 font-semibold mt-1 uppercase">Individuals</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <p className="text-3xl font-display font-black text-[#0284c7]">100+ Yrs</p>
              <p className="text-xs text-slate-500 font-semibold mt-1 uppercase">Faculty Experience</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
              <p className="text-3xl font-display font-black text-slate-900">50%</p>
              <p className="text-xs text-slate-500 font-semibold mt-1 uppercase">Book Proceeds to CSR</p>
            </div>
          </div>
        </div>
      </section>

      {/* Native Hone ST Acronym & Vision/Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HonestBlueprintSection />
      </section>

      {/* Founders Section */}
      <section id="founders" className="py-20 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="eyebrow-orange">Leadership &amp; Faculty</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
              Meet Our Founders
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Combining decades of corporate leadership across multinational organizations with a life devoted to disseminating the wisdom of Shrimad Bhagavad Gita.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Founder 1: Mr Prasun Kundu */}
            <div className="rounded-2xl bg-slate-50/70 border border-slate-200/90 overflow-hidden flex flex-col justify-between card-clean">
              <div>
                <div className="bg-white p-6 sm:p-8 border-b border-slate-200/80 flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-32 h-40 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-xs">
                    <Image
                      src={SITE_CONFIG.founders.prasun.portrait}
                      alt={SITE_CONFIG.founders.prasun.name}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="text-center sm:text-left space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-[#fef4ee] text-[#e16922] border border-[#e16922]/25 inline-block">
                      Founder &bull; Author &bull; Coach &amp; Consultant
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                      Mr Prasun Kundu
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-slate-600">
                      27+ Years in Sales &amp; Marketing Leadership &bull; 3,000+ Hours of Bhagavad Gita Study
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>Corporate Experience (Dec &rsquo;94 – Jun &rsquo;18):</strong> Having joined <strong>Nestl&eacute; India Limited</strong> at the grassroots as a Sales Officer, Mr Prasun Kundu climbed the ladder to Area Sales Manager and served the organization for 12 years where strong fundamentals and values were sown early. Across a career spanning over two and a half decades (more than 22 years in leadership positions), he also served <strong>Reliance Retail Ltd</strong>, <strong>Idea Cellular Ltd</strong>, and <strong>McCormick</strong>.
                  </p>
                  <p>
                    <strong>Entrepreneur &amp; Gita Educator (Since Jul &rsquo;18):</strong> After hanging up his boots in the corporate world, Prasun, along with Sandhya, devoted his life to learning Shrimad Bhagavad Gita (training in Gita chanting at <strong>Chinmaya Mission, Ahmedabad</strong> under Guru Anju Amma) and disseminating its teachings across households and corporate boardrooms.
                  </p>
                  <p>
                    <strong>Author:</strong> Author of <strong>&lsquo;The Corporate Bhagavad Gita – Discover the Arjuna in You&rsquo;</strong>, <strong>&lsquo;Bhagavad Gita – A Story&rsquo;</strong> (English &amp; Hindi), and <strong>&lsquo;अनुभूति – अनुभूति स्पर्श&rsquo;</strong>.
                  </p>

                  <blockquote className="p-4 rounded-xl bg-white border-l-4 border-[#e16922] text-xs text-slate-700 italic">
                    &ldquo;यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः। तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम।। 18.78 ।। — Wherever there is Bhagawan Shri Krishna and Arjuna, there is bound to be prosperity, victory, and happiness through ethical policies and practices.&rdquo;
                  </blockquote>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Ahmedabad, Gujarat</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={SITE_CONFIG.founders.prasun.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#e16922] hover:text-white transition-colors"
                    aria-label="Prasun Kundu LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.founders.prasun.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-pink-600 hover:text-white transition-colors"
                    aria-label="Prasun Kundu Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.founders.prasun.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0284c7] hover:text-white transition-colors"
                    aria-label="Prasun Kundu Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Founder 2: Mrs Sandhya Kundu */}
            <div className="rounded-2xl bg-slate-50/70 border border-slate-200/90 overflow-hidden flex flex-col justify-between card-clean">
              <div>
                <div className="bg-white p-6 sm:p-8 border-b border-slate-200/80 flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative w-32 h-40 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-xs">
                    <Image
                      src={SITE_CONFIG.founders.sandhya.portrait}
                      alt={SITE_CONFIG.founders.sandhya.name}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="text-center sm:text-left space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-[#eefaff] text-[#0284c7] border border-[#28c2ff]/35 inline-block">
                      Co-founder &bull; Trainer &amp; Consultant
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                      Mrs Sandhya Prasun Kundu
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-slate-600">
                      Corporate Professional &bull; Gita Chanting Facilitator &bull; Certified IELTS Trainer
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>Corporate Experience (Sep &rsquo;94 – Aug &rsquo;12):</strong> Mrs Sandhya Kundu brings extensive corporate sales, technology, and life-sciences experience — including 2 years with <strong>Tulip Software</strong> (Area Sales Manager), 4 years across <strong>Ask Me Information Services</strong>, <strong>Samtech Engineering Pvt Ltd</strong>, and <strong>Multiple Zones India</strong>, and 8 years with <strong>Applied Biosystems</strong> and <strong>Life Technologies</strong>.
                  </p>
                  <p>
                    <strong>Co-Founder, Hone ST Solutions (Since Jul &rsquo;18):</strong> Sandhya leads corporate and individual trainings based on Shrimad Bhagavad Gita, co-facilitates <strong>Gita Chanting is Enchanting</strong> for children and adults, and serves as Facilitator for the Bhagavad Gita Chanting Tutorials on YouTube.
                  </p>
                  <p>
                    <strong>Consulting &amp; Cultural Initiatives:</strong> She has engaged in Business Consultancy with <strong>Sora Global Pte Ltd</strong> (Singapore), is a <strong>Certified IELTS Trainer</strong>, and is a researcher and founding member of <em>Saree Speak</em>.
                  </p>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Core Areas</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Bhagavad Gita Chanting
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Corporate &amp; Kids Trainings
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Business Consultancy
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        Certified IELTS Trainer
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Ahmedabad, Gujarat</span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={SITE_CONFIG.founders.sandhya.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0284c7] hover:text-white transition-colors"
                    aria-label="Sandhya Kundu LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.founders.sandhya.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-pink-600 hover:text-white transition-colors"
                    aria-label="Sandhya Kundu Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.founders.sandhya.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-[#0284c7] hover:text-white transition-colors"
                    aria-label="Sandhya Kundu Facebook"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State-of-the-Art Training Centre Spotlight with High-Res Architectural Photo */}
      <section id="centre" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="rounded-2xl bg-white overflow-hidden border border-slate-200/90 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
              <span className="eyebrow-orange">Makarba, Ahmedabad</span>

              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight leading-[1.15]">
                Our State-of-the-Art Training Centre
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Located at {SITE_CONFIG.contact.addressLine1}, Makarba, Ahmedabad — our facility features a <strong>75&Prime; Smart Board</strong>, audio/AV support, <strong>25+ ergonomic chairs with writing pads</strong>, high-speed Wi-Fi, and a calm professional atmosphere for corporate workshops, FREE weekly Gita chanting, podcast recording, and video shoots.
              </p>

              <ul className="space-y-2.5 pt-1">
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0" />
                  <span>FREE In-Person Bhagavad Gita Chanting (Adults Mon–Fri, Children Sundays)</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
                  <span>75&Prime; HD Smart Board, 25+ Ergonomic Seating &amp; Power Backup</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#e16922] shrink-0" />
                  <span>Available for Hourly to Full-Day Corporate Seminar &amp; Studio Bookings</span>
                </li>
              </ul>

              <div className="pt-3 flex flex-wrap gap-3.5">
                <Link
                  href="/corporate-training#training-centre"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-bold text-sm transition-colors"
                >
                  <span>View Centre Details &amp; Photos</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-300 transition-colors"
                >
                  <span>Contact for Bookings</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-80 sm:h-96 lg:h-[460px] w-full bg-slate-100">
              <Image
                src="/images/centre/centre-1.png"
                alt="Hone ST Solutions State-of-the-Art Training Centre in Ahmedabad"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md text-xs">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#e16922]" /> {SITE_CONFIG.contact.addressLine1}
                </p>
                <p className="text-slate-500 text-[11px] mt-0.5">Off Corporate Road, Makarba, Ahmedabad</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CSR Noble Cause Section */}
      <section id="csr" className="py-20 bg-white border-y border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-red-600">
                  <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                  <span>Noble Cause Initiative</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
                  50% of Book Proceeds Support Education for Girls &amp; Underprivileged Children
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  By buying <strong>&lsquo;Bhagavad Gita – A Story&rsquo;</strong> or <strong>&lsquo;भगवद् गीता – एक कहानी स्वरूप&rsquo;</strong>, you receive two-fold benefits: engage with Shrimad Bhagavad Gita easily as a story/song faithful to the original Sanskrit shlokas, and directly support funding for the education of the girl child and underprivileged children.
                </p>
                <div className="pt-2">
                  <Link
                    href="/our-books"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white text-sm font-bold transition-colors"
                  >
                    <span>Explore Our Books &amp; Author&rsquo;s Words</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5 flex items-center justify-center gap-6">
                <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/bhagavad-gita-story-en.png"
                    alt="Bhagavad Gita – A Story"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div className="relative w-36 sm:w-40 aspect-[2/3] book-frame overflow-hidden bg-white">
                  <Image
                    src="/images/books/bhagavad-gita-story-hi.png"
                    alt="भगवद् गीता – एक कहानी स्वरूप"
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section id="journey" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="mb-14 space-y-3">
          <span className="eyebrow-cyan">Our Journey</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-950 tracking-tight">
            Milestones Since 2018
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            From corporate boardrooms and management institutes to #हरघरगीता community sessions across India.
          </p>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-36 space-y-10">
          {journeyMilestones.map((m, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#e16922] border-4 border-[#f8fafc]" />
              <span className="md:absolute md:-left-36 md:w-28 md:text-right md:top-0.5 text-xs font-extrabold uppercase tracking-wider text-[#e16922] block mb-1 md:mb-0">
                {m.period}
              </span>
              <h3 className="text-lg font-display font-bold text-slate-900">{m.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
