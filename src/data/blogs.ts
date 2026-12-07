export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'shloka'; lines: string[]; translation?: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  authorPortrait: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  blocks: BlogBlock[];
}

export const REAL_BLOG_POSTS: BlogPost[] = [
  {
    slug: 'the-bhagavad-gita-and-management',
    title: 'The Bhagavad Gita and Management',
    category: 'Leadership & Management',
    author: 'Mr Prasun Kundu',
    authorRole: 'Founder, Hone ST Solutions',
    authorPortrait: '/images/founders/prasun-kundu.avif',
    readTime: '6 min read',
    coverImage: '/images/curated/gita-scripture-rehal.jpg',
    excerpt:
      'Many of the principles presented in Shrimad Bhagavad Gita apply directly to modern management, including process-focused leadership, leading by example, and building the right domain knowledge.',
    blocks: [
      {
        type: 'p',
        text: 'Many of the principles and ideas presented in the Bhagavad Gita apply directly to everyday management practices.',
      },
      { type: 'h2', text: 'Focus on the Process, Not the Result' },
      {
        type: 'shloka',
        lines: [
          'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
          'मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि।। 2.47 ।।',
        ],
        translation:
          'Your right is to perform action only, never its fruits. Let not the fruits of action be your motive, nor let your attachment lead to inaction.',
      },
      {
        type: 'p',
        text: 'One of the central teachings of the Bhagavad Gita is to focus on what lies within our control instead of worrying over what sits outside it. Managers do their best work when they review the process (the input) regularly rather than obsessing only over the final score (the output).',
      },
      {
        type: 'p',
        text: 'Output is almost always a natural outcome of the input and process followed. We cannot control market swings, customer moods, external disruptions, or competitors, yet we can always control our preparation, focus, quality, effort, and discipline. As Peter Drucker put it, "Do what is right, not what is easy," and Stephen Covey’s "Circle of Influence" reminds us to put energy where our effort makes a real difference.',
      },
      { type: 'h3', text: 'Practical Management Lessons from Verse 2.47' },
      {
        type: 'ul',
        items: [
          'Review inputs and daily habits instead of chasing numbers in panic',
          'Put full attention into doing the work well and let go of anxiety over outcomes',
          'Work with shared purpose and pride in quality rather than only for short-term incentives',
          'Avoid overthinking: act on time, learn quickly, and improve along the way',
        ],
      },
      {
        type: 'quote',
        text: 'Do your best with commitment and care, and stay calm about results because they arrive naturally from right action.',
      },
      {
        type: 'p',
        text: 'When managers work this way, review meetings stay fair and action plans stay clear. Teams handle pressure better, stay honest about challenges, and stick together longer.',
      },
      { type: 'h2', text: 'Practice What You Preach' },
      {
        type: 'shloka',
        lines: [
          'यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः।',
          'स यत्प्रमाणं कुरुते लोकस्तदनुवर्तते।। 3.21 ।।',
        ],
        translation:
          'Whatsoever a great person does, others also do. Whatever standard a leader sets, the world follows.',
      },
      {
        type: 'p',
        text: 'A leader’s daily habits, work ethic, and values are watched closely by the whole team. People rarely follow speeches; they follow what they see their seniors actually do. Workplace culture is built not by posters on office walls, but by how leaders behave on ordinary Tuesdays.',
      },
      {
        type: 'p',
        text: 'When a manager respects time, cares about quality, and treats people fairly, the team naturally picks up those same standards. What leaders ignore becomes normal, and what they appreciate grows.',
      },
      {
        type: 'ul',
        items: [
          'Leadership is daily behaviour, not a title on a visiting card',
          'Team culture mirrors the standards that leaders live by themselves',
          'Written values matter only when practiced consistently under pressure',
          'People follow genuine example out of respect rather than fear',
        ],
      },
      { type: 'h2', text: 'Acquire the Right Knowledge to Perform the Right Action' },
      {
        type: 'shloka',
        lines: [
          'श्रेयान्द्रव्यमयाद्यज्ञाज्ज्ञानयज्ञः परन्तप।',
          'सर्वं कर्माखिलं पार्थ ज्ञाने परिसमाप्यते।। 4.33 ।।',
        ],
        translation:
          'Wisdom-sacrifice is superior to material sacrifice. All actions in their entirety culminate in knowledge.',
      },
      {
        type: 'p',
        text: 'In any managerial role, knowing your ground reality well (Product, Price, Promotion, Packaging, Competition, and Customer) gives you the confidence to handle both good quarters and tough ones with composure.',
      },
      {
        type: 'p',
        text: 'People are the real strength of any company. Taking the time to understand your team members removes personal bias, improves mentoring, and builds dependable teams. Our books "The Corporate Bhagavad Gita" and "Bhagavad Gita – A Story" share these practical lessons for everyday work and life.',
      },
    ],
  },
  {
    slug: 'relevance-of-the-bhagavad-gita',
    title: 'Relevance of The Bhagavad Gita',
    category: 'Corporate Gita',
    author: 'Mr Prasun Kundu',
    authorRole: 'Founder, Hone ST Solutions',
    authorPortrait: '/images/founders/prasun-kundu.avif',
    readTime: '4 min read',
    coverImage: '/images/gallery/arjuna-gunas-whiteboard.jpg',
    excerpt:
      'Unlike books that ask people to walk away from worldly duties, Shrimad Bhagavad Gita shows how to live a full life by doing good work in your own field of strength.',
    blocks: [
      {
        type: 'p',
        text: 'Our first book, "The Corporate Bhagavad Gita: Discover the Arjuna in You", was written to make The Bhagavad Gita approachable for working professionals and families alike.',
      },
      {
        type: 'p',
        text: 'Shrimad Bhagavad Gita was spoken more than 5,000 years ago as part of the Mahabharata. Across generations it has stayed relevant as a practical conversation in which Bhagawan Shri Krishna guides Arjuna through doubt and hesitation right before action.',
      },
      { type: 'h2', text: 'Living Well in the World, Not Walking Away from It' },
      {
        type: 'p',
        text: 'Unlike books that recommend giving up worldly life, Shrimad Bhagavad Gita teaches us how to enrich life by doing honest, capable work in our own area of strength. It lays out clear, logical ways to turn knowledge into action using steady judgement.',
      },
      {
        type: 'quote',
        text: 'The teachings of Shrimad Bhagavad Gita are like an ocean of practical wisdom: the deeper you read, the more useful insights you find for your own life.',
      },
      { type: 'h2', text: 'Addressing Everyday Workplace Challenges' },
      {
        type: 'p',
        text: 'Why do so few people read it today? One major reason is that the original verses are in Sanskrit, a language many of us stopped studying in school. Yet every shloka speaks directly to real situations we still face every week.',
      },
      {
        type: 'p',
        text: 'In companies today, teams regularly struggle with Ownership, Leadership, Communication, Values, Speed, Integrity, Engagement, Negotiation, Productivity, Initiative, Execution, and Workplace Relationships.',
      },
      {
        type: 'p',
        text: 'Shrimad Bhagavad Gita offers clear, grounded answers to each of these areas when we read and practice it actively. Its core message stays simple: "WHAT MIND CAN CONCEIVE, MAN CAN ACHIEVE."',
      },
    ],
  },
  {
    slug: 'experience-the-power-of-bhagavad-gita',
    title: 'Experience The Power of Bhagavad Gita',
    category: 'Holistic Living',
    author: 'Mr Prasun Kundu',
    authorRole: 'Founder, Hone ST Solutions',
    authorPortrait: '/images/founders/prasun-kundu.avif',
    readTime: '4 min read',
    coverImage: '/images/gallery/omnimd-mindfulness-session.jpg',
    excerpt:
      'In both personal life and corporate work, steady progress comes from having a clear inner compass that connects right knowledge (Gyan) with right action (Karma).',
    blocks: [
      {
        type: 'p',
        text: 'In life, we often run into situations that do not go according to plan. At such times it is easy to feel pushed around by outside events beyond our control.',
      },
      {
        type: 'p',
        text: 'When someone goes through such a phase and looks for a clear, steady way to regain perspective and course-correct, spending time with the Bhagavad Gita makes a remarkable difference.',
      },
      {
        type: 'quote',
        text: 'What is found in the Mahabharata can be seen in human life everywhere, and what is not there is rarely found anywhere else.',
      },
      { type: 'h2', text: 'Iti-Hasa: A Practical Guide for Everyday Battles' },
      {
        type: 'p',
        text: 'Even the word "Iti-hasa" means "thus it happened." Written by Bhagawan Ved Vyasa, the counsel Bhagawan Shri Krishna shared with Arjuna did far more than guide Arjuna at Kurukshetra. It became a practical companion for everyone facing tough choices at home or at work.',
      },
      {
        type: 'p',
        text: 'On the field and in the office alike, the person who succeeds over the long run is not always the flashiest talent, but the one with clear principles to stay steady under pressure. The Bhagavad Gita serves as that personal handbook.',
      },
      {
        type: 'p',
        text: 'Right knowledge (Gyan) guides our daily actions (Karma) in the right direction (Uchit Disha) toward meaningful success (Vijay).',
      },
    ],
  },
  {
    slug: 'gita-chanting-is-enchanting',
    title: 'Gita Chanting is Enchanting',
    category: 'Sanskrit Chanting',
    author: 'Mrs Sandhya Kundu',
    authorRole: 'Co-founder, Hone ST Solutions',
    authorPortrait: '/images/founders/sandhya-kundu.avif',
    readTime: '4 min read',
    coverImage: '/images/gallery/live-session-07.jpg',
    excerpt:
      'Our personal story of learning Bhagavad Gita chanting at Chinmaya Mission under a selfless teacher, and why we teach chanting completely free of charge.',
    blocks: [
      {
        type: 'shloka',
        lines: [
          'तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया।',
          'उपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः।। 4.34 ।।',
        ],
        translation:
          'Learn the Truth by approaching a spiritual master. Inquire with reverence and render service. Such an enlightened teacher can impart knowledge because they have seen the Truth.',
      },
      {
        type: 'p',
        text: 'Indian tradition has always valued the role of a Guru in learning well. "Gu" refers to darkness and "Ru" refers to light, meaning a true teacher helps remove confusion and brings clarity.',
      },
      { type: 'h2', text: 'Our Journey at Chinmaya Mission' },
      {
        type: 'p',
        text: 'When we decided to study the Bhagavad Gita seriously, we realized that accurate Sanskrit reading and chanting cannot be picked up casually on our own. Our search led us to Chinmaya Mission in Ahmedabad. Even though a batch had just finished, the teacher warmly invited us to her home the very next day.',
      },
      {
        type: 'p',
        text: 'For over a month we learned to chant Chapter 18 with her. She refused to take a single rupee for herself and simply encouraged us to contribute to the Mission if we wished. Soon after, we joined her full six-month Gita chanting course.',
      },
      {
        type: 'p',
        text: 'We had never met a more selfless teacher: always smiling, thorough in every rule, full of stories, and showing up for every class even when she had a sore throat. After six months we received our certificates on Guru Purnima from Swami Avyanandji at Chinmaya Mission.',
      },
      {
        type: 'quote',
        text: 'Gita chanting truly brings joy and calm. Today we pass on that exact gift free of cost to anyone who wishes to learn.',
      },
    ],
  },
  {
    slug: 'bhagavad-gita-shloka-construct',
    title: 'Bhagavad Gita Shloka Construct',
    category: 'Scripture Study',
    author: 'Mrs Sandhya Kundu',
    authorRole: 'Co-founder, Hone ST Solutions',
    authorPortrait: '/images/founders/sandhya-kundu.avif',
    readTime: '3 min read',
    coverImage: '/images/gallery/workshop-5.jpeg',
    excerpt:
      'A clear look at how the 700 shlokas of Shrimad Bhagavad Gita are distributed across speakers, and what Arjuna teaches us about patient listening.',
    blocks: [
      {
        type: 'p',
        text: 'There are 700 shlokas in Shrimad Bhagavad Gita, arranged as a direct conversation between seeker and teacher.',
      },
      { type: 'h2', text: 'Distribution of the 700 Shlokas' },
      {
        type: 'ul',
        items: [
          'Bhagawan Shri Krishna speaks 574 shlokas',
          'Arjuna speaks 84 shlokas, with 54 of them (62%) appearing in Chapter 1 (Arjuna Vishada Yoga) and Chapter 11 (Vishwaroopa Darshana Yoga)',
          'Sanjaya narrates 41 shlokas',
          'Dhritarashtra speaks 1 shloka, the opening verse of the Bhagavad Gita',
        ],
      },
      {
        type: 'p',
        text: 'Notice how patiently Arjuna listens to Bhagawan Shri Krishna, stepping in only with honest, specific questions whenever he needs clarity.',
      },
      { type: 'h2', text: 'Four Takeaways for Every Learner' },
      {
        type: 'ul',
        items: [
          'Approach learning with genuine humility and an open mind',
          'Careful listening matters far more than constant talking',
          'Ask clear, relevant questions whenever doubt remains',
          'Build right understanding first so right action follows naturally',
        ],
      },
    ],
  },
  {
    slug: 'why-learn-bhagavad-gita-chanting',
    title: 'Why Learn Bhagavad Gita Chanting?',
    category: 'हर घर गीता',
    author: 'Mr Prasun Kundu',
    authorRole: 'Founder, Hone ST Solutions',
    authorPortrait: '/images/founders/prasun-kundu.avif',
    readTime: '5 min read',
    coverImage: '/images/gallery/gita-auditorium-audience.jpg',
    excerpt:
      'Our simple 5-step way to go from merely keeping a copy of the Gita at home to reading, understanding, and practicing it daily.',
    blocks: [
      {
        type: 'p',
        text: 'Although Shrimad Bhagavad Gita is present in more than 80% of Indian homes, very few people open and read it regularly. Often, heavy commentaries stand in the way of connecting directly with the verses.',
      },
      { type: 'h2', text: 'Our 5-Step Way to Engage with the Gita' },
      {
        type: 'ul',
        items: [
          'Step 1: Learn to read the original Sanskrit shlokas by understanding word structure and clean pronunciation',
          'Step 2: Grasp the plain meaning of each word and sentence',
          'Step 3: Reflect on what the verse says to you in the middle of your own daily responsibilities',
          'Step 4: Practice one small takeaway at a time in daily work and family life',
          'Step 5: Keep improving steadily with patience and inner calm',
        ],
      },
      {
        type: 'p',
        text: 'As part of our #हरघरगीता effort, we teach Sanskrit shloka reading and chanting through free in-person classes at our Ahmedabad Training Centre, online batches, corporate sessions, and our YouTube channel (@har_ghar_gita).',
      },
      { type: 'h2', text: 'Everyday Benefits of Shloka Chanting' },
      {
        type: 'ul',
        items: [
          'Calms the mind and lowers daily stress',
          'Improves concentration and reduces mental clutter',
          'Builds positive energy and patience with others',
          'Sharpens pronunciation, voice clarity, and public speaking confidence',
          'Encourages daily discipline and personal accountability',
        ],
      },
      { type: 'h2', text: 'Who Can Benefit from Reading the Bhagavad Gita' },
      {
        type: 'ul',
        items: [
          'Students and young adults: for focus and purposeful choices',
          'Experienced leaders and learners alike: for humility and fresh perspective',
          'People carrying heavy responsibilities: for steady direction and strength',
          'Anyone going through uncertainty: for calm and clarity',
          'Every household: for timeless values and everyday balance',
        ],
      },
      {
        type: 'quote',
        text: 'Just as we use GPS on the road to reach a destination, building a daily Gita habit keeps us pointed toward a balanced, meaningful life.',
      },
      {
        type: 'p',
        text: 'More than 2,000 people have already learned to read and chant Bhagavad Gita shlokas through our classes and videos, alongside thousands more through corporate workshops. Subscribe to @har_ghar_gita on YouTube and join our #हरघरगीता effort. हरि ॐ',
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return REAL_BLOG_POSTS.find((b) => b.slug === slug);
}
