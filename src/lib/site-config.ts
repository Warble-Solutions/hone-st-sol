export const SITE_CONFIG = {
  name: 'Hone ST Solutions',
  digitalName: 'Hone ST Digital Solutions',
  foundedYear: 2018,
  motto: 'What Mind Can Conceive, Man Can Achieve',
  acronym: {
    summary:
      'Harmonizing Opportunities to Enhance productivity by Nurturing Synergies to Transform organizations and Individuals',
    pillars: [
      {
        letter: 'H',
        word: 'Harmonizing Opportunities',
        desc: 'Identifying strengths across people and processes to align efforts toward clear organizational and personal goals',
      },
      {
        letter: 'E',
        word: 'Enhancing Productivity',
        desc: 'Streamlining systems, processes, and daily focus so individuals and teams deliver consistent, measurable outcomes',
      },
      {
        letter: 'N',
        word: 'Nurturing Synergies',
        desc: 'Connecting leadership vision with on-the-ground execution to build collaborative, high-trust workplaces',
      },
      {
        letter: 'T',
        word: 'Transforming Organizations & Individuals',
        desc: 'Creating lasting improvement in business performance, leadership ownership, and holistic personal well-being',
      },
    ],
  },
  contact: {
    phones: ['+91 98240 04696', '+91 96240 04696'],
    phonesHref: ['tel:+919824004696', 'tel:+919624004696'],
    email: 'support@honestsol.com',
    emailHref: 'mailto:support@honestsol.com',
    addressLine1: 'A-913, Titanium Business Park',
    addressLine2: 'Off Corporate Road, Makarba, Ahmedabad, Gujarat 380051, India',
    fullAddress:
      'A-913, Titanium Business Park, Off Corporate Road, Makarba, Ahmedabad, Gujarat, India',
    city: 'Ahmedabad',
    state: 'Gujarat',
    postalCode: '380051',
    country: 'IN',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/company/hone-st-solutions/',
    instagram: 'https://www.instagram.com/hone_st_solutions/',
    facebook: 'https://www.facebook.com/HoneST.Solutions.BhagavadGita',
    youtube: 'https://www.youtube.com/@har_ghar_gita',
    youtubeChannelId: 'UCHPXTufZ_8ocSWBi8TpOGiw',
    youtubeHandle: '@har_ghar_gita',
  },
  founders: {
    prasun: {
      name: 'Mr. Prasun Kundu',
      role: 'Founder',
      portrait: '/images/founders/prasun-kundu.avif',
      linkedin: 'https://www.linkedin.com/in/prasun-kundu',
      instagram: 'https://www.instagram.com/author_prasunkundu/',
      facebook: 'https://www.facebook.com/profile.php?id=1111494823',
    },
    sandhya: {
      name: 'Mrs. Sandhya Prasun Kundu',
      role: 'Co-founder',
      portrait: '/images/founders/sandhya-kundu.avif',
      linkedin: 'https://www.linkedin.com/in/sandhya-kundu-bbaa3a160',
      instagram: 'https://www.instagram.com/sandhyakundu/',
      facebook: 'https://www.facebook.com/sandhya.kundu',
    },
  },
  brochures: {
    corporate: '/brochures/corporate-brochure.pdf',
    digital: '/brochures/digital-transformation-brochure.pdf',
  },
  externalPortals: {
    register: 'https://users.honestsol.com/register',
    login: 'https://users.honestsol.com/',
  },
} as const;

const configuredMainOrigin = process.env.NEXT_PUBLIC_MAIN_SITE_URL?.replace(/\/+$/, '') || '';
const configuredDigitalOrigin = process.env.NEXT_PUBLIC_DIGITAL_SITE_URL?.replace(/\/+$/, '') || '';

export const MAIN_SITE_ORIGIN = configuredMainOrigin || 'https://honestsol.com';
export const DIGITAL_SITE_ORIGIN = configuredDigitalOrigin || 'https://digital.honestsol.com';

/** Handled in src/proxy.ts */
export const MAIN_HOME_PATH = '/main-site';

export function getMainSiteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (configuredMainOrigin) {
    return `${configuredMainOrigin}${normalized === '/' ? '' : normalized}`;
  }
  // Without a configured origin, "/" would loop back to the Digital homepage when
  // clicked on a digital.* host, so the proxy resolves this path to the main homepage.
  return normalized === '/' ? MAIN_HOME_PATH : normalized;
}

export function getDigitalSiteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (configuredDigitalOrigin) {
    return `${configuredDigitalOrigin}${normalized === '/' ? '' : normalized}`;
  }
  return normalized === '/' ? '/digital' : `/digital${normalized}`;
}
