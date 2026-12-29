export interface TestimonialItem {
  name: string;
  role: string;
  category: 'Corporate Leaders' | 'Gita Chanting' | 'Adani Solar Workshops';
  quote: string;
}

/** Single source for every testimonial, so a person is always quoted the same way */
export const TESTIMONIALS: TestimonialItem[] = [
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

const HOMEPAGE_NAMES = [
  'Amit Bose',
  'Varsha Adhikari',
  'Mr Amit Gulati',
  'Mr Biswajit Adhikari',
  'Khushal Lalwani',
];

export const HOMEPAGE_TESTIMONIALS = TESTIMONIALS.filter((t) => HOMEPAGE_NAMES.includes(t.name));
