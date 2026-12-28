export interface ProgramItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Bhagavad Gita' | 'Corporate & Leadership' | 'Upskilling';
  badge: string;
  audience: string;
  schedule: string;
  timeSlot: string;
  venue: string;
  faculty: string;
  image: string;
  isFree: boolean;
  priceInr: number;
  dateRule: 'weekdays' | 'sundays' | 'saturdays' | 'flexible';
  highlights: string[];
}

export const PROGRAMS_CATALOG: ProgramItem[] = [
  {
    slug: 'gita-chanting-children',
    title: 'Gita Chanting Is Enchanting – For Children',
    shortTitle: 'Gita Chanting – For Children',
    category: 'Bhagavad Gita',
    badge: 'Free • Sundays',
    audience: 'Below 18 Years (Boys & Girls)',
    schedule: 'Every Sunday',
    timeSlot: '11:00 AM – 12:00 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Mrs Sandhya Prasun Kundu & Mr Prasun Kundu',
    image: '/images/gallery/children-gita-batch.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'sundays',
    highlights: [
      'Simple rules for breaking and reading Sanskrit shlokas',
      'Builds memory, concentration, and clear pronunciation',
      'Friendly weekly batch for school children below 18',
    ],
  },
  {
    slug: 'gita-chanting-adults',
    title: 'Gita Chanting Is Enchanting (Adults)',
    shortTitle: 'Gita Chanting – Adults',
    category: 'Bhagavad Gita',
    badge: 'Free • Mon – Fri',
    audience: '18 Years Onwards',
    schedule: 'Monday to Friday',
    timeSlot: '3:00 PM – 4:00 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Mrs Sandhya Prasun Kundu & Mr Prasun Kundu',
    image: '/images/gallery/live-session-07.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'weekdays',
    highlights: [
      'Accurate Sanskrit pronunciation and shloka structure',
      'Reduces everyday stress and calms the mind',
      'No prior Sanskrit background needed',
    ],
  },
  {
    slug: 'discover-the-arjuna-in-you',
    title: 'Discover the Arjuna in You',
    shortTitle: 'Discover the Arjuna in You',
    category: 'Corporate & Leadership',
    badge: 'Signature Program',
    audience: 'Leaders, Managers, Professionals & Teams',
    schedule: 'Upcoming Cohort / Corporate Batch',
    timeSlot: 'Half-Day / Full-Day Workshop',
    venue: 'Ahmedabad Training Centre / Client Campus',
    faculty: 'Mr Prasun Kundu',
    image: '/images/gallery/arjuna-gunas-whiteboard.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'saturdays',
    highlights: [
      'Chapter 18 lessons on living by DESIGN, not DEFAULT',
      'Strengthens ownership, speed, and day-to-day execution',
      'Conducted at Apple Inc, Adani Solar & Reliance Retail',
    ],
  },
  {
    slug: 'finance-for-non-finance',
    title: 'Finance for Non-Finance',
    shortTitle: 'Finance for Non-Finance',
    category: 'Upskilling',
    badge: 'Executive Workshop',
    audience: 'Non-Finance Managers, Founders & SME Owners',
    schedule: 'Weekend Batch',
    timeSlot: '10:00 AM – 1:00 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Hone ST Senior Corporate Faculty',
    image: '/images/curated/finance-review.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'saturdays',
    highlights: [
      'Plain-language P&L, balance sheet, and cashflow reading',
      'Better commercial decisions for non-finance managers',
      'Practical Indian business examples and exercises',
    ],
  },
  {
    slug: 'nuances-of-gita-chanting',
    title: 'Nuances of The Bhagavad Gita Chanting',
    shortTitle: 'Nuances of Gita Chanting',
    category: 'Bhagavad Gita',
    badge: '2-Hour Practical Lab',
    audience: 'Students, Professionals, Teachers & Homemakers',
    schedule: 'Saturday Session',
    timeSlot: '4:00 PM – 6:00 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Mrs Sandhya Prasun Kundu & Mr Prasun Kundu',
    image: '/images/gallery/live-session-06.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'saturdays',
    highlights: [
      'Basics of sound energy and clean Sanskrit uccharan',
      'How to split long compound Sanskrit words easily',
      'Confidence to read all 700 shlokas independently',
    ],
  },
  {
    slug: 'ownership-from-gita',
    title: 'Ownership from The Bhagavad Gita',
    shortTitle: 'Ownership from The Gita',
    category: 'Corporate & Leadership',
    badge: '3-Hour Seminar',
    audience: 'First-Time, Middle & Senior Managers, Entrepreneurs',
    schedule: 'Saturday Leadership Seminar',
    timeSlot: '10:00 AM – 1:00 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Mr Prasun Kundu',
    image: '/images/gallery/omnimd-mindfulness-session.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'saturdays',
    highlights: [
      'Build Highly Engaged Individuals (HEI) across teams',
      'Practical habits for prioritization and accountability',
      'Turn individual focus into consistent team output',
    ],
  },
  {
    slug: 'seven-habits',
    title: '7 Habits of Highly Effective People',
    shortTitle: '7 Habits of Effective People',
    category: 'Upskilling',
    badge: '7 Modules',
    audience: 'Corporate Professionals, Leaders & Youth',
    schedule: 'Upcoming Modular Cohort',
    timeSlot: '10:30 AM – 1:30 PM',
    venue: 'A-913, Titanium Business Park, Makarba, Ahmedabad',
    faculty: 'Mr Prasun Kundu',
    image: '/images/gallery/corporate-handbook-session.jpg',
    isFree: true,
    priceInr: 0,
    dateRule: 'saturdays',
    highlights: [
      'Taking initiative and setting clear daily priorities',
      'Better listening, trust, and teamwork across roles',
      'Practical habits for steady personal growth',
    ],
  },
];

export function getProgramBySlug(slug: string): ProgramItem {
  return PROGRAMS_CATALOG.find((p) => p.slug === slug) || PROGRAMS_CATALOG[0];
}

export function getUpcomingDatesForProgram(rule: ProgramItem['dateRule'], count = 12): string[] {
  const results: string[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  let guard = 0;
  while (results.length < count && guard < 180) {
    const day = cursor.getDay();
    const matches =
      (rule === 'weekdays' && day >= 1 && day <= 5) ||
      (rule === 'sundays' && day === 0) ||
      (rule === 'saturdays' && day === 6) ||
      (rule === 'flexible' && day >= 1 && day <= 6);

    if (matches) {
      const formatted = cursor.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      results.push(formatted);
    }
    cursor.setDate(cursor.getDate() + 1);
    guard++;
  }

  return results;
}
