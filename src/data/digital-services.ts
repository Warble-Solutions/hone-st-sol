export interface DigitalServiceCapability {
  title: string;
  summary: string;
  points: string[];
}

export interface DigitalServiceItem {
  slug: string;
  num: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroHeadline: string;
  heroSummary: string;
  studioImage: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  painPointsSolved: string[];
  capabilities: DigitalServiceCapability[];
  idealFor: string[];
  platformsAndFormats: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accent: '#e16922' | '#0284c7';
  iconName:
    | 'globe'
    | 'search'
    | 'share'
    | 'mail'
    | 'pen'
    | 'layers'
    | 'video'
    | 'file';
  deliverables: string[];
  processSteps: { step: string; title: string; detail: string }[];
  outcomes: { metric: string; label: string }[];
  faqs: { q: string; a: string }[];
  relatedCaseStudySlug?: string;
}

export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    slug: 'website-app-development',
    num: '01',
    title: 'Website & App Development',
    shortTitle: 'Website & App Development',
    tagline: 'Fast Websites, Custom Apps & Ongoing Maintenance',
    heroHeadline: 'Fast, Practical Websites & Apps Built for Real Customers',
    heroSummary:
      'Most people check your website on their phone before they call or email you. We design, code, and maintain clean corporate websites and custom web or mobile apps that load quickly, explain what you do clearly, and make it easy to get in touch.',
    studioImage: '/images/digital-work/web-app-office.jpg',
    overviewTitle: 'Clean Design, Solid Code & Someone Who Picks Up the Phone After Launch',
    overviewParagraphs: [
      'A slow, cluttered, or outdated website quietly costs you enquiries every week. Whether you need a straightforward corporate website, a booking system, or a custom web and mobile application, we build around how your actual customers browse and buy.',
      'We also do not disappear once the site goes live. Our ongoing Support and Annual Maintenance (AMC) team handles text and photo updates, security patches, backups, and new pages whenever your business needs them.',
    ],
    painPointsSolved: [
      'Old websites that look dated or break on mobile screens',
      'Slow page loading that makes visitors leave early',
      'Confusing menus and hard-to-find contact or enquiry forms',
      'Developers who vanish after launch when you need small updates',
    ],
    capabilities: [
      {
        title: 'Corporate & Business Websites',
        summary: 'Clear, multi-page company websites that present your services, team, projects, and credentials cleanly.',
        points: [
          'Mobile-friendly layouts designed around your brand',
          'Direct enquiry forms, call buttons, and WhatsApp links',
        ],
      },
      {
        title: 'Custom Web Applications & Portals',
        summary: 'Browser-based tools, booking portals, client dashboards, and internal workflow systems built to spec.',
        points: [
          'Clean user logins, admin panels, and database design',
          'Connections to email, payment gateways, and CRM tools',
        ],
      },
      {
        title: 'Mobile App Development',
        summary: 'Practical Android, iOS, and cross-platform mobile apps for customers, field teams, or learners.',
        points: [
          'Simple, responsive screens tested on real phones',
          'App Store and Play Store publishing and version updates',
        ],
      },
      {
        title: 'Campaign & Ad Landing Pages',
        summary: 'Focused single-service pages built specifically for Google Ads, SEO keywords, and new product launches.',
        points: [
          'Fast load times and clean page structure',
          'Clear call-to-action forms with instant email alerts',
        ],
      },
      {
        title: 'Website Redesign & Cleanup',
        summary: 'Rebuild an older WordPress or static site into a modern, easy-to-manage site without losing search traffic.',
        points: [
          'Proper URL redirects so old links keep working',
          'Cleaner page copy and sharper visual layout',
        ],
      },
      {
        title: 'Ongoing Support & Maintenance (AMC)',
        summary: 'Regular care after go-live so your website stays secure, backed up, and current all year.',
        points: [
          'Scheduled backups, SSL renewals, and uptime checks',
          'Quick turnaround on content, banner, and brochure updates',
        ],
      },
    ],
    idealFor: [
      'Manufacturing, Engineering & Renewable Energy Companies',
      'Consulting, Training & Professional Service Firms',
      'Startups & SMEs Launching a Product or Booking Portal',
      'Businesses Replacing a Slow or Outdated Website',
    ],
    platformsAndFormats: [
      'Responsive Corporate Sites',
      'Next.js & React Web Apps',
      'WordPress & Custom CMS',
      'Android & iOS Apps',
      'Ad Landing Pages',
      'Annual Maintenance (AMC)',
    ],
    metaTitle: 'Website & App Development Services in Ahmedabad',
    metaDescription:
      'Responsive corporate website development, custom mobile and web apps, and ongoing maintenance by Hone ST Digital Solutions.',
    keywords: [
      'Website Development Ahmedabad',
      'App Development India',
      'Corporate Website Design',
      'Website Maintenance Services',
    ],
    accent: '#e16922',
    iconName: 'globe',
    deliverables: [
      'Custom desktop, tablet, and mobile design layouts',
      'Clean front-end and backend development',
      'Basic technical SEO setup (sitemaps, meta tags, clean URLs, speed)',
      'Working enquiry forms, call/WhatsApp links, and email alerts',
      'Browser testing, SSL setup, and live deployment on your domain',
      'Post-launch Support and Maintenance options',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Scope & Page Structure',
        detail: 'We list out every page, feature, and enquiry flow clearly before design starts',
      },
      {
        step: '02',
        title: 'Screen & Layout Design',
        detail: 'We share clean desktop and mobile layouts so you can review how everything looks early on',
      },
      {
        step: '03',
        title: 'Coding & Device Testing',
        detail: 'We build the pages, connect forms and databases, check load speed, and test on phones and laptops',
      },
      {
        step: '04',
        title: 'Launch & Regular Support',
        detail: 'We take the site live cleanly and stay available for updates, backups, and maintenance',
      },
    ],
    outcomes: [
      { metric: '100%', label: 'Mobile Friendly' },
      { metric: 'Fast', label: 'Clean Page Speed' },
      { metric: 'AMC', label: 'Ongoing Support' },
    ],
    faqs: [
      {
        q: 'How long does it take to build a company website or custom app?',
        a: 'A standard corporate website usually takes 3 to 5 weeks from start to launch. Custom web portals or mobile apps typically take 6 to 12 weeks depending on the features involved.',
      },
      {
        q: 'Will our website work properly on phones and show up on Google?',
        a: 'Yes. Every website we build is tested on mobile screens first and includes clean headings, fast images, meta tags, and an XML sitemap for Google.',
      },
      {
        q: 'Do we own our domain name, code, and website content?',
        a: 'Yes, completely. Your domain, hosting account, images, copy, and code belong 100% to your company.',
      },
      {
        q: 'What is covered under ongoing Support and Maintenance?',
        a: 'We handle text and photo edits, adding new pages or brochures, security updates, uptime checks, and regular backups so your team does not have to worry about technical upkeep.',
      },
    ],
    relatedCaseStudySlug: 'website-renewable-energy',
  },
  {
    slug: 'seo-google-ads',
    num: '02',
    title: 'SEO & Google Ads',
    shortTitle: 'SEO & Google Ads',
    tagline: 'Organic Google Rankings & Targeted Search Ads',
    heroHeadline: 'Show Up on Google When Buyers Search for What You Sell',
    heroSummary:
      'When someone searches Google for your product or service, they already have a requirement in hand. We fix technical issues on your site, improve organic search rankings through practical SEO, and run focused Google Ads that bring real enquiries.',
    studioImage: '/images/digital-work/seo-planning-table.jpg',
    overviewTitle: 'Steady Organic Rankings Paired with Well-Run Search Ads',
    overviewParagraphs: [
      'Many good companies stay buried on Page 3 or Page 4 of Google simply because their service pages have weak titles, slow load times, or indexing issues. Others try Google Ads on their own and burn money on broad, unrelated clicks.',
      'We work on both sides carefully: cleaning up your site structure and pages so organic traffic grows steadily over months, while running tightly filtered Google Search Ads pointed at dedicated service pages for immediate enquiries.',
    ],
    painPointsSolved: [
      'Important service pages not showing up on Page 1 of Google',
      'Competitors getting enquiries from buyers searching in your city or sector',
      'Ad budget wasted on broad keywords and irrelevant clicks',
      'Unclear reports that show impressions instead of actual calls and leads',
    ],
    capabilities: [
      {
        title: 'Technical SEO & Indexing Fixes',
        summary: 'Find and fix crawl errors, broken links, duplicate titles, and slow pages holding your site back.',
        points: [
          'Google Search Console setup, sitemap, and indexing cleanup',
          'Image compression, mobile usability, and page speed fixes',
        ],
      },
      {
        title: 'Commercial Keyword Research',
        summary: 'Focus on the exact search phrases real buyers type when looking for a supplier or vendor.',
        points: [
          'Competitor keyword comparison and search volume checks',
          'Matching each keyword group to a specific service page',
        ],
      },
      {
        title: 'On-Page SEO Improvements',
        summary: 'Rewrite page titles, meta descriptions, headings, internal links, and page copy for clarity and relevance.',
        points: [
          'Clearer titles and snippets that earn more clicks from search results',
          'Sensible internal links connecting your services and articles',
        ],
      },
      {
        title: 'Local SEO & Google Business Profile',
        summary: 'Improve visibility on Google Maps and local city searches so nearby customers find your office easily.',
        points: [
          'Google Business Profile cleanup, categories, and service listings',
          'Consistent address and phone details across directories',
        ],
      },
      {
        title: 'Google Search & Display Ads',
        summary: 'Set up focused ad groups, clear ad copy, and negative keyword lists so your budget goes toward real prospects.',
        points: [
          'Search ads for high-intent terms and remarketing banners for past visitors',
          'Regular bid and keyword tuning to keep cost per lead sensible',
        ],
      },
      {
        title: 'Lead Tracking & Plain-English Reports',
        summary: 'Monthly reports showing keyword movement, clicks, ad spend, form submissions, and phone clicks.',
        points: [
          'Google Analytics (GA4) tracking on forms, calls, and WhatsApp buttons',
          'Clear monthly summary with next month’s action list',
        ],
      },
    ],
    idealFor: [
      'Industrial, Engineering & Renewable Energy Suppliers',
      'B2B Manufacturers, Exporters & Service Companies',
      'Clinics, Institutes & Regional Businesses Seeking Local Enquiries',
      'Companies Wanting Immediate Ad Leads While Organic SEO Grows',
    ],
    platformsAndFormats: [
      'Google Organic Search',
      'Google Search Ads (PPC)',
      'Google Maps / Business Profile',
      'Display Remarketing',
      'Search Console & GA4',
      'Dedicated Ad Landing Pages',
    ],
    metaTitle: 'SEO & Google Ads Management Services',
    metaDescription:
      'Technical SEO, on-page optimization, local search visibility, and targeted Google Ads management by Hone ST Digital Solutions.',
    keywords: [
      'SEO Services Ahmedabad',
      'Google Ads Management',
      'B2B Search Engine Optimization',
      'Technical SEO Audit',
    ],
    accent: '#0284c7',
    iconName: 'search',
    deliverables: [
      'Full technical and on-page SEO audit of your current website',
      'Keyword list mapped to your core products and service pages',
      'Updated meta titles, descriptions, headings, and internal links',
      'Google Ads account setup, ad copy, and negative keyword lists',
      'Form, phone-click, and WhatsApp conversion tracking in GA4',
      'Monthly report covering rankings, traffic, spend, and enquiries',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Site Audit & Competitor Check',
        detail: 'We check what is blocking your pages on Google and see which keywords bring traffic to competitors',
      },
      {
        step: '02',
        title: 'Keyword & Page Plan',
        detail: 'We pair buyer search terms with specific landing pages so visitors land on the exact service they searched for',
      },
      {
        step: '03',
        title: 'On-Page Fixes & Ad Setup',
        detail: 'We clean up page structure and launch tightly filtered Google Ads with strict negative keywords',
      },
      {
        step: '04',
        title: 'Monthly Review & Tuning',
        detail: 'Each month we cut wasted clicks, strengthen rising pages, and report real enquiry numbers clearly',
      },
    ],
    outcomes: [
      { metric: 'Page 1', label: 'Focused SEO Work' },
      { metric: 'Filtered', label: 'Targeted Ad Clicks' },
      { metric: 'Monthly', label: 'Clear Lead Reports' },
    ],
    faqs: [
      {
        q: 'Should we start with SEO, Google Ads, or both?',
        a: 'Google Ads brings enquiries within days of going live, while organic SEO takes 3 to 6 months to build lasting rankings that do not cost money per click. Many clients run a modest Google Ads budget early on while SEO builds up.',
      },
      {
        q: 'How soon do organic SEO changes start showing results?',
        a: 'Technical fixes and page title updates usually reflect in Google Search Console within 4 to 8 weeks, with steady ranking and traffic gains building across months 3 to 6.',
      },
      {
        q: 'How do you stop Google Ads from wasting money on wrong clicks?',
        a: 'We avoid overly broad settings, maintain strict negative keyword lists (blocking job seekers, freebies, and unrelated terms), restrict locations and hours, and send clicks to a dedicated service page.',
      },
      {
        q: 'Do we pay Google directly for ad spend?',
        a: 'Yes. Your ad budget is billed directly inside your own Google Ads account so you see every rupee spent, and we charge a straightforward monthly management fee.',
      },
    ],
    relatedCaseStudySlug: 'seo-renewable-energy',
  },
  {
    slug: 'social-media-marketing',
    num: '03',
    title: 'Social Media Marketing & Management',
    shortTitle: 'Social Media Marketing',
    tagline: 'Consistent Company & Founder Presence Across Social Channels',
    heroHeadline: 'Keep Your Brand Active, Clear & Credible on Social Media',
    heroSummary:
      'Prospective clients, business partners, and job applicants routinely check your LinkedIn and Instagram pages before reaching out. We plan, design, write, and publish consistent social content and targeted ad campaigns so your pages reflect the real quality of your work.',
    studioImage: '/images/digital-work/social-creative-team.jpg',
    overviewTitle: 'Thoughtful Posts That Sound Like Your Company, Not Generic Stock Fillers',
    overviewParagraphs: [
      'An inactive page from two years ago or a feed full of generic festival templates does very little for your reputation. Good social media shows your actual work, client stories, team culture, and useful domain knowledge.',
      'We handle the full monthly workflow: planning topics with you in advance, designing clean carousels and graphics, editing short reels, writing natural captions, scheduling posts across LinkedIn, Instagram, Facebook, and YouTube, and running paid reach or lead ads when needed.',
    ],
    painPointsSolved: [
      'Company social pages sitting inactive for months at a stretch',
      'Founders too busy with daily work to post consistently on LinkedIn',
      'Generic agency posts that look nothing like your actual business',
      'Low visibility among buyers, industry peers, and prospective hires',
    ],
    capabilities: [
      {
        title: 'LinkedIn Company & Founder Pages',
        summary: 'Share practical industry insights, project updates, and milestones where B2B decision-makers actually read.',
        points: [
          'Ghostwritten founder posts and company page updates',
          'Banner, headline, and profile cleanup for stronger first impressions',
        ],
      },
      {
        title: 'Monthly Content Calendars',
        summary: 'A clear 30-day plan shared in advance so you always know what is going out and why.',
        points: [
          'Balanced mix of project work, tips, client proof, and team stories',
          'Shared ahead of time for easy review and sign-off',
        ],
      },
      {
        title: 'Custom Graphics, Carousels & Reels',
        summary: 'Clean visual posts, multi-slide educational carousels, and short vertical videos matched to your brand.',
        points: [
          'Readable slide carousels that explain your services clearly',
          'Short reels from events, behind-the-scenes clips, and talks',
        ],
      },
      {
        title: 'Instagram, Facebook & YouTube Handling',
        summary: 'Regular publishing formatted properly for each platform’s dimensions and audience habits.',
        points: [
          'Natural captions, relevant hashtags, and custom cover thumbnails',
          'Profile bio links, story highlights, and tidy feed layout',
        ],
      },
      {
        title: 'Paid Social Reach & Lead Ads',
        summary: 'Run focused paid campaigns on Meta (Instagram/Facebook) and LinkedIn to reach specific cities or job roles.',
        points: [
          'Audience filters by location, industry, designation, or interest',
          'Lead forms and website traffic ads tracked cleanly',
        ],
      },
      {
        title: 'Online Reputation & Brand Cleanup',
        summary: 'Rebuild a neglected personal or corporate presence online by putting genuine, positive work front and center.',
        points: [
          'Consistent brand tone across search and social profiles',
          'Monthly summary of reach, saves, shares, and enquiries',
        ],
      },
    ],
    idealFor: [
      'Founders, Authors, Consultants & Coaches',
      'B2B Companies Building Visibility on LinkedIn',
      'Education, Healthcare, Retail & Hospitality Brands',
      'Organizations Refreshing Outdated Social Profiles',
    ],
    platformsAndFormats: [
      'LinkedIn Company & Personal',
      'Instagram Carousels & Reels',
      'Facebook Pages & Meta Ads',
      'YouTube Shorts & Posts',
      'Founder Ghostwriting',
      'Monthly Performance Summaries',
    ],
    metaTitle: 'Social Media Marketing & Management Services',
    metaDescription:
      'Social media management, LinkedIn and Instagram content, and paid social campaigns by Hone ST Digital Solutions.',
    keywords: [
      'Social Media Marketing Ahmedabad',
      'LinkedIn Brand Management',
      'Corporate Reputation Management',
      'Instagram Marketing Services',
    ],
    accent: '#e16922',
    iconName: 'share',
    deliverables: [
      'Profile review, bio rewrite, and cover banner refresh',
      'Monthly topic and post calendar shared for approval',
      'Custom static graphics, multi-slide carousels, and short reels',
      'Clear, natural captions and scheduled publishing',
      'Optional paid ad campaign setup and monitoring',
      'Monthly report on reach, engagement, and leads',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Profile Review & Tone Setup',
        detail: 'We review your current pages, past posts, and brand colours so everything looks consistent from Day 1',
      },
      {
        step: '02',
        title: 'Monthly Calendar Sign-Off',
        detail: 'We share a practical list of post topics and hooks in advance so your team approves without last-minute rush',
      },
      {
        step: '03',
        title: 'Design, Reels & Publishing',
        detail: 'We create the visuals and short videos, write clean captions, and publish on schedule across channels',
      },
      {
        step: '04',
        title: 'Review & Next Month Plan',
        detail: 'We look at which posts brought genuine engagement or enquiries and do more of what works',
      },
    ],
    outcomes: [
      { metric: 'Active', label: 'Regular Weekly Presence' },
      { metric: 'Clean', label: 'On-Brand Visuals & Copy' },
      { metric: 'Targeted', label: 'Right Audience Reach' },
    ],
    faqs: [
      {
        q: 'Which platforms make the most sense for a B2B company versus a consumer brand?',
        a: 'For B2B, manufacturing, and consulting firms, LinkedIn (both company page and founder profile) alongside YouTube works best. For consumer, education, and community brands, Instagram, Facebook, and YouTube Shorts drive stronger engagement.',
      },
      {
        q: 'Will we see every post before it gets published?',
        a: 'Yes. Nothing goes live without your sign-off. We send the monthly calendar and creatives ahead of schedule so you can review comfortably.',
      },
      {
        q: 'Can you write posts for our founder’s LinkedIn profile as well?',
        a: 'Yes. A quick 15-minute call with your founder gives us real stories and viewpoints that we turn into natural LinkedIn posts.',
      },
      {
        q: 'Do you edit short reels as well as static graphic posts?',
        a: 'Yes, our design and video team creates both multi-slide carousels and short captioned reels.',
      },
    ],
    relatedCaseStudySlug: 'website-consulting-training',
  },
  {
    slug: 'email-marketing',
    num: '04',
    title: 'Email Marketing',
    shortTitle: 'Email Marketing',
    tagline: 'Segmented Newsletters & Automated Follow-Up Emails',
    heroHeadline: 'Stay in Touch With Prospects & Past Clients Through Useful Email',
    heroSummary:
      'In B2B and service businesses, buyers often take weeks or months to decide, and past customers forget the new services you have added. We set up clean email lists, mobile-friendly templates, and automated follow-up sequences that keep conversations warm.',
    studioImage: '/images/digital-work/email-client-lounge.jpg',
    overviewTitle: 'Relevant, Well-Timed Emails That Readers Welcome',
    overviewParagraphs: [
      'Blasting the exact same generic flyer to everyone in your address book rarely works. Good email marketing is simple: send the right update, case study, or invite to the specific group of people who care about it.',
      'We organize your contact lists by role or interest, check domain settings so emails land in the inbox rather than spam, write clear human copy, design clean templates, and track opens, clicks, and replies for your sales team.',
    ],
    painPointsSolved: [
      'Good website or expo leads going cold because nobody followed up after week one',
      'Past clients unaware of new services, products, or batches you now offer',
      'Clumsy email layouts that break on phones or land in spam folders',
      'No visibility into which prospects opened your brochure or clicked your links',
    ],
    capabilities: [
      {
        title: 'Contact List Cleanup & Grouping',
        summary: 'Sort your existing contacts by industry, designation, past enquiries, or customer type.',
        points: [
          'Remove duplicates and invalid addresses that hurt deliverability',
          'Separate lists for prospects, active clients, dealers, and event guests',
        ],
      },
      {
        title: 'Automated Follow-Up Sequences',
        summary: 'Set up helpful 3-to-5-email sequences that go out automatically when someone enquiries or downloads a brochure.',
        points: [
          'Share relevant case studies, FAQs, and consultation links over days',
          'Keeps leads warm without adding manual work for your sales team',
        ],
      },
      {
        title: 'Clean Mobile-Friendly Templates',
        summary: 'Custom HTML email layouts matched to your brand that read cleanly on phones and laptops alike.',
        points: [
          'Tested across Gmail, Outlook, Apple Mail, and mobile screens',
          'Reusable templates for monthly updates, product notes, and invites',
        ],
      },
      {
        title: 'Company Newsletters & Updates',
        summary: 'Monthly or quarterly emails sharing real project work, useful articles, and upcoming events.',
        points: [
          'Short, respectful writing that busy professionals actually read',
          'Clear buttons linking straight to your website pages',
        ],
      },
      {
        title: 'Subject Line & Timing Checks',
        summary: 'Test two subject lines or send windows to learn what your audience opens most.',
        points: [
          'Practical improvements to open rates and link clicks',
          'Avoids spammy words that trigger inbox filters',
        ],
      },
      {
        title: 'Inbox Setup & Click Reports',
        summary: 'Verify sender records and share straightforward reports on opens, clicks, and replies.',
        points: [
          'SPF, DKIM, and DMARC domain record checks',
          'List of engaged readers so your sales team knows whom to call first',
        ],
      },
    ],
    idealFor: [
      'B2B Companies with Longer Sales Cycles',
      'Consulting, Training & Workshop Organizations',
      'Manufacturers & Exporters Updating Dealers and Buyers',
      'Service Businesses Driving Repeat Orders & Referrals',
    ],
    platformsAndFormats: [
      'Automated Drip Emails',
      'Monthly B2B Newsletters',
      'Mobile HTML Templates',
      'Workshop & Event Invites',
      'SPF / DKIM Inbox Setup',
      'Open & Click Reports',
    ],
    metaTitle: 'Email Marketing & Lead Nurturing Services',
    metaDescription:
      'Contact segmentation, automated follow-up sequences, custom email templates, and campaign reporting by Hone ST Digital Solutions.',
    keywords: [
      'Email Marketing Services',
      'B2B Drip Campaigns',
      'Corporate Newsletter Design',
      'Lead Nurturing Automation',
    ],
    accent: '#0284c7',
    iconName: 'mail',
    deliverables: [
      'Contact list cleanup and audience grouping',
      'Domain authentication check (SPF, DKIM, DMARC) for inbox delivery',
      'Custom mobile-friendly branded email templates',
      'Clear subject lines and human-written email copy',
      'Automated follow-up flows and scheduled newsletters',
      'Campaign reports showing opens, clicks, and warm responses',
    ],
    processSteps: [
      {
        step: '01',
        title: 'List & Domain Check',
        detail: 'We clean your contact list, group audiences sensibly, and check domain records so emails reach the inbox',
      },
      {
        step: '02',
        title: 'Template & Copy Drafting',
        detail: 'We design a clean mobile layout and write concise emails that sound natural and helpful',
      },
      {
        step: '03',
        title: 'Sequence & Schedule Setup',
        detail: 'We set up automated follow-up steps and schedule regular broadcasts at sensible hours',
      },
      {
        step: '04',
        title: 'Tracking & Improvement',
        detail: 'We review open and click numbers after every send and highlight engaged contacts for your team',
      },
    ],
    outcomes: [
      { metric: 'Grouped', label: 'Clean Contact Lists' },
      { metric: 'Automated', label: 'Timely Follow-Ups' },
      { metric: 'Tracked', label: 'Open & Click Data' },
    ],
    faqs: [
      {
        q: 'Do you send bulk spam to bought lists, or work with our business contacts?',
        a: 'We never use bought spam lists because they ruin your domain reputation. We help you organize and email your own past enquiries, clients, expo visitors, and opted-in business contacts properly.',
      },
      {
        q: 'How do you keep emails out of the spam folder?',
        a: 'We set up proper SPF, DKIM, and DMARC records on your domain, clean out dead addresses, keep formatting light, and write honest subject lines.',
      },
      {
        q: 'Do you write the emails as well as design the layout?',
        a: 'Yes. We handle topic planning, subject lines, email copywriting, template design, scheduling, and reporting.',
      },
      {
        q: 'Which email tools can you work with?',
        a: 'We work comfortably with Mailchimp, Brevo, Zoho Campaigns, HubSpot, Resend, and standard CRM email tools.',
      },
    ],
    relatedCaseStudySlug: 'email-renewable-energy',
  },
  {
    slug: 'brochure-graphic-designing',
    num: '05',
    title: 'Brochure & Graphic Designing',
    shortTitle: 'Brochure & Graphic Design',
    tagline: 'Company Brochures, Pitch Decks, Catalogues & Print Collateral',
    heroHeadline: 'Clear, Well-Designed Brochures & Decks You Are Proud to Hand Over',
    heroSummary:
      'After a meeting or phone call, prospects usually share your brochure or presentation internally with their partners or purchase team. We design clean, easy-to-read company profiles, product catalogues, and pitch decks ready for both printing and quick WhatsApp or email sharing.',
    studioImage: '/images/digital-work/print-brochure-desk.jpg',
    overviewTitle: 'Good Design Makes Complex Businesses Simple to Understand',
    overviewParagraphs: [
      'Crowded pages crammed with small text rarely get read. A well-structured brochure organizes your story, services, factory or office strengths, and client proof into clear pages with breathing room, clean diagrams, and legible type.',
      'We design corporate brochures, editable PowerPoint sales decks, multi-product catalogues, trade-show standees, and brand stationery, giving you both high-resolution print files for your printer and lightweight PDFs that send on WhatsApp in seconds.',
    ],
    painPointsSolved: [
      'Old brochures or Word files that no longer match the size of your company',
      'Heavy 40 MB PDF files that fail to send on email or take forever on WhatsApp',
      'Mismatched fonts, logos, and colours across different sales documents',
      'Technical services or workflows that need clear diagrams instead of long paragraphs',
    ],
    capabilities: [
      {
        title: 'Corporate Brochures & Company Profiles',
        summary: 'Flagship booklets and bi-fold or tri-fold brochures introducing your company, services, and track record.',
        points: [
          'Clean page layouts with custom icons and visual callouts',
          'Supplied as both press-ready CMYK files and small digital PDFs',
        ],
      },
      {
        title: 'Sales Pitch Decks & Presentations',
        summary: 'Clean PowerPoint and PDF presentations built for client meetings, tenders, and seminars.',
        points: [
          'Editable slides so your team can update numbers or client names easily',
          'Clear tables, process charts, and project showcase slides',
        ],
      },
      {
        title: 'Product Catalogues & Spec Sheets',
        summary: 'Well-organized catalogues and one-page data sheets that help buyers compare models and specifications.',
        points: [
          'Tidy specification tables, product photos, and QR code links',
          'Easy-to-extend layouts when you add new products later',
        ],
      },
      {
        title: 'Logo Cleanup & Brand Stationery',
        summary: 'Sharp logos, colour and font rules, visiting cards, letterheads, and official templates.',
        points: [
          'Clean vector logo files for white, dark, and print backgrounds',
          'Consistent visiting cards, envelopes, folders, and email signatures',
        ],
      },
      {
        title: 'Exhibition Standees & Event Print',
        summary: 'Expo stall backdrops, roll-up standees, certificates, seminar banners, and folders.',
        points: [
          'Accurate print dimensions with proper bleed and crop marks',
          'Bold, readable headings that stand out across an exhibition hall',
        ],
      },
      {
        title: 'Digital Banners & Campaign Graphics',
        summary: 'Matching visuals for website banners, webinar invites, e-book covers, and digital ads.',
        points: [
          'Sized properly for desktop, mobile, and social screens',
          'Consistent with your print brochures and website look',
        ],
      },
    ],
    idealFor: [
      'B2B Companies Pitching Enterprise Buyers or Attending Expos',
      'Manufacturers & Distributors With Product Lines to Showcase',
      'Consulting, Training & Educational Institutions',
      'New Businesses Setting Up Their Visual Identity Properly',
    ],
    platformsAndFormats: [
      'Print-Ready CMYK PDFs',
      'Small WhatsApp/Email PDFs',
      'Editable PowerPoint (PPTX)',
      'Booklets, Tri-Folds & Flyers',
      'Expo Backdrops & Standees',
      'Open Source / Vector Files',
    ],
    metaTitle: 'Brochure & Graphic Designing Services',
    metaDescription:
      'Custom corporate brochures, pitch decks, product catalogues, and print/digital design by Hone ST Digital Solutions.',
    keywords: [
      'Corporate Brochure Design Ahmedabad',
      'Graphic Designing Services',
      'Company Profile Design',
      'Digital & Print Collateral',
    ],
    accent: '#e16922',
    iconName: 'pen',
    deliverables: [
      'Page-by-page content outline and copy cleanup for easy reading',
      'Initial cover and inner-spread style options for feedback',
      'Full layout design with custom icons, tables, and diagrams',
      'Two structured review and revision rounds with your team',
      'High-resolution CMYK print files with bleed marks for your press',
      'Compressed digital PDF ready for website, email, and WhatsApp',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Content & Page Planning',
        detail: 'We organize your raw points and photos into a clear page-by-page flow before touching layout software',
      },
      {
        step: '02',
        title: 'Cover & Sample Spreads',
        detail: 'We design the cover and two sample inner pages first so we lock in the exact style you like',
      },
      {
        step: '03',
        title: 'Complete Design & Refinement',
        detail: 'We lay out all pages with clean typography, diagrams, and photos, and refine details with you',
      },
      {
        step: '04',
        title: 'Print & Digital Handover',
        detail: 'We hand over press-ready files for printing alongside a fast-loading PDF for phones and email',
      },
    ],
    outcomes: [
      { metric: 'Print + PDF', label: 'Ready for Press & Phone' },
      { metric: 'Readable', label: 'Clean Page Hierarchy' },
      { metric: 'Editable', label: 'Source & Deck Options' },
    ],
    faqs: [
      {
        q: 'We only have rough bullet points or an old presentation. Can you help organize the wording?',
        a: 'Yes, we do that on almost every brochure project. Share your rough notes or old files and we will structure clean headings and concise copy before designing.',
      },
      {
        q: 'Will we get both a print file for our printer and a small file for WhatsApp?',
        a: 'Yes. You get a high-DPI CMYK file with bleed marks for offset or digital printing, plus a lightweight RGB PDF that opens quickly on phones.',
      },
      {
        q: 'Can you design an editable PowerPoint presentation so our sales team can change slides?',
        a: 'Yes. We build clean PPTX pitch decks using standard fonts and master layouts so your team can edit text and tables anytime.',
      },
      {
        q: 'How many rounds of changes are included?',
        a: 'We align on the visual style using the first 2 to 3 pages, and then include 2 full revision rounds across the finished document.',
      },
    ],
    relatedCaseStudySlug: 'website-consulting-training',
  },
  {
    slug: 'content-digitalization',
    num: '06',
    title: 'Content Digitalization & LMS Courses',
    shortTitle: 'Content Digitalization',
    tagline: 'Book & Document Scanning, Searchable OCR & Online LMS Courses',
    heroHeadline: 'Turn Printed Books, Manuals & Records Into Searchable Digital & LMS Assets',
    heroSummary:
      'Important knowledge often sits locked in printed books, training binders, or old image-only PDFs that nobody can search or access remotely. We convert physical materials into clean, searchable OCR documents and interactive online LMS courses.',
    studioImage: '/images/digital-work/archive-digitization.jpg',
    overviewTitle: 'Keep Your Knowledge Organized, Searchable & Easy to Teach Online',
    overviewParagraphs: [
      'Companies, authors, publishers, and institutes often have years of valuable manuals, books, or compliance records sitting in cupboards or scattered across unsearchable scans. Finding one paragraph takes twenty minutes, and sharing training material across branches is cumbersome.',
      'We handle careful document scanning, Optical Character Recognition (OCR) with human proofreading, neat folder and bookmark indexing, and conversion of classroom training manuals into structured online LMS courses with chapters and quizzes.',
    ],
    painPointsSolved: [
      'Printed books, SOP binders, and archival papers wearing out over time',
      'Scanned PDFs where Ctrl+F search does not work at all',
      'Classroom handouts that remote employees or online students cannot use easily',
      'Messy folders with inconsistent file formats across phones and computers',
    ],
    capabilities: [
      {
        title: 'Book & Document Scanning',
        summary: 'Clean digital capture of printed books, manuals, reports, and archival files.',
        points: [
          'High-DPI scanning with page straightening and background cleanup',
          'Handles English, Hindi, and Sanskrit Devanagari scripts cleanly',
        ],
      },
      {
        title: 'Searchable OCR Conversion',
        summary: 'Convert flat scanned page images into selectable, keyword-searchable text documents.',
        points: [
          'Careful human proofreading on technical and multilingual pages',
          'Instant keyword search across hundreds or thousands of pages',
        ],
      },
      {
        title: 'Interactive LMS E-Learning Courses',
        summary: 'Turn classroom slides and training manuals into structured online lessons with quizzes.',
        points: [
          'Bite-sized modules with visuals, audio/video, and chapter checks',
          'Ready for employee onboarding portals and student academies',
        ],
      },
      {
        title: 'Digital Indexing & Bookmarks',
        summary: 'Organize large document sets with clear folder structures, file names, and clickable tables of contents.',
        points: [
          'Clickable chapter bookmarks inside long manuals and books',
          'Easy lookup by topic, department, year, or document number',
        ],
      },
      {
        title: 'E-Book & Multi-Device Formatting',
        summary: 'Format authored books and guides cleanly for Kindle/ePub, web reading, and print editions.',
        points: [
          'Clean reflowable ePub and fixed-layout PDF editions',
          'Readable typography across phones, tablets, and laptops',
        ],
      },
      {
        title: 'Organized Cloud Repository Setup',
        summary: 'Hand over a neat, backed-up digital library with sensible access permissions for your team.',
        points: [
          'Private cloud folder setup with view or edit controls',
          'Simple structure so your staff can add future documents easily',
        ],
      },
    ],
    idealFor: [
      'HR & L&D Teams Moving SOPs and Onboarding Online',
      'Authors, Publishers, Trusts & Cultural/Educational Foundations',
      'Colleges, Coaching Institutes & Skill Academies',
      'Businesses Archiving Technical, Legal & Project Records',
    ],
    platformsAndFormats: [
      'Searchable OCR PDFs',
      'LMS / SCORM Course Modules',
      'ePub & Digital Books',
      'English, Hindi & Sanskrit OCR',
      'Indexed Cloud Libraries',
      'Chapter Quizzes & Tests',
    ],
    metaTitle: 'Content Digitalization, OCR & LMS Interactive Courses',
    metaDescription:
      'Document scanning, Optical Character Recognition (OCR), digital archiving, and interactive LMS course creation by Hone ST Digital Solutions.',
    keywords: [
      'Content Digitalization Services',
      'OCR Document Conversion',
      'LMS Interactive Courses India',
      'Digital Archiving Solutions',
    ],
    accent: '#0284c7',
    iconName: 'layers',
    deliverables: [
      'Inventory check and clear folder or course-module plan',
      'High-resolution scanning, cleanup, and proofread OCR text',
      'Searchable PDFs with clickable bookmarks and clean file naming',
      'Interactive LMS lessons, visuals, and assessment questions',
      'Testing across desktop browsers, tablets, and phones',
      'Organized master archive handed over to your storage account',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Material Review & Plan',
        detail: 'We review your printed books, binders, or slides and agree on the exact output format or course outline',
      },
      {
        step: '02',
        title: 'Scanning, OCR & Proofing',
        detail: 'We digitize pages cleanly, run OCR conversion, and proofread text carefully for accuracy',
      },
      {
        step: '03',
        title: 'Indexing or LMS Course Build',
        detail: 'We add bookmarks and search tags, or structure interactive online lessons and quizzes',
      },
      {
        step: '04',
        title: 'Testing & Clean Handover',
        detail: 'We check files on phones and laptops and hand over your organized library or live LMS modules',
      },
    ],
    outcomes: [
      { metric: 'OCR', label: 'Full Keyword Search' },
      { metric: 'LMS', label: 'Online Course Ready' },
      { metric: 'Organized', label: 'Clean Digital Library' },
    ],
    faqs: [
      {
        q: 'Can you digitize and proofread Hindi or Sanskrit Devanagari text alongside English?',
        a: 'Yes. Having published bilingual English, Hindi, and Sanskrit editions ourselves, our team handles Devanagari OCR and proofreading with great care.',
      },
      {
        q: 'We have classroom PowerPoint decks and Word handouts. Can you turn those into an online course?',
        a: 'Yes. We break your existing slides and manuals into clear online chapters, add clean visuals, voiceover or video clips, and include short quizzes at the end of each module.',
      },
      {
        q: 'How do you handle confidential company SOPs and internal records?',
        a: 'We sign a strict NDA before starting, restrict file access during work, and hand all master files straight into your company’s private storage.',
      },
      {
        q: 'Can we test a single sample chapter before committing our full archive?',
        a: 'Gladly. Running one pilot chapter or sample module first lets you check OCR accuracy and layout quality comfortably before proceeding.',
      },
    ],
    relatedCaseStudySlug: 'website-consulting-training',
  },
  {
    slug: 'video-creation-editing',
    num: '07',
    title: 'Video Creation & Editing',
    shortTitle: 'Video Creation / Editing',
    tagline: 'Corporate Videos, Training Tutorials, YouTube & Social Reels',
    heroHeadline: 'Clear, Well-Edited Videos for Your Website, YouTube & Social Channels',
    heroSummary:
      'People understand a product, factory, or training topic much faster when they can see and hear it clearly. From company walkthroughs, founder interviews, and educational tutorials to crisp YouTube episodes and vertical reels, we handle planning, shooting, and editing.',
    studioImage: '/images/digital-work/video-interview-set.jpg',
    overviewTitle: 'Clean Audio, Steady Pacing & Multi-Format Exports Ready to Publish',
    overviewParagraphs: [
      'Shaky footage, room echo, or slow two-minute intros make viewers click away immediately. Whether we shoot at your workplace, record inside our quiet acoustic room in Makarba, Ahmedabad, or edit raw footage you send us online, we focus on clean sound, crisp pacing, and clear storytelling.',
      'Every project is exported in the exact aspect ratios you need: horizontal HD/4K for YouTube and websites, plus vertical or square cuts with burned-in captions for LinkedIn and Instagram Reels.',
    ],
    painPointsSolved: [
      'Good webinar, talk, or phone recordings sitting unedited on drives',
      'Echoey audio, awkward pauses, and missing subtitles hurting watch time',
      'Services or machinery that are much easier to show on video than describe in text',
      'Need for a quiet, well-lit space in Ahmedabad to record talks or podcasts',
    ],
    capabilities: [
      {
        title: 'Company & Facility Walkthrough Videos',
        summary: 'Present your office, plant, team, and work ethic clearly in a 2-to-4-minute company video.',
        points: [
          'Talking-point outline, shot list, and comfortable interview direction',
          'Clean B-roll cuts, name titles, colour correction, and licensed music',
        ],
      },
      {
        title: 'Training Tutorials & Course Videos',
        summary: 'Clear multi-part instructional videos for YouTube channels, customer onboarding, and LMS courses.',
        points: [
          'Readable on-screen callouts, slide cutaways, and chapter markers',
          'Matching intro/outro graphics and YouTube thumbnail design',
        ],
      },
      {
        title: 'Instagram Reels, Shorts & LinkedIn Clips',
        summary: 'Focused 30-to-90-second vertical and square clips edited for mobile viewers.',
        points: [
          'Strong opening hook and accurate, easy-to-read captions',
          'Turn one 45-minute talk or podcast into 8 to 12 short clips',
        ],
      },
      {
        title: '2D Explainer & Motion Graphics',
        summary: 'Simple animated graphics and text callouts to explain workflows, software, or services clearly.',
        points: [
          'Clean animated diagrams, icons, and step-by-step screens',
          'Synced cleanly with voiceover and background audio',
        ],
      },
      {
        title: 'Podcast & Interview Recording / Editing',
        summary: 'Multi-angle editing, voice cleanup, and studio recording options at our Ahmedabad centre.',
        points: [
          'Background noise removal and balanced voice levels',
          'Full YouTube episode plus short social highlight clips',
        ],
      },
      {
        title: 'Event Highlights & Client Testimonials',
        summary: 'Turn workshops, launches, expos, and customer feedback into concise proof videos.',
        points: [
          'Focused 60-to-120-second edits that keep viewer attention',
          'Formatted for both your homepage and sales presentations',
        ],
      },
    ],
    idealFor: [
      'Founders, Trainers & Educators Publishing on YouTube & LinkedIn',
      'Companies Showcasing Plants, Offices, Products & Client Stories',
      'Academies & HR Teams Recording Training Libraries',
      'Teams Turning Long Talks & Podcasts Into Weekly Short Clips',
    ],
    platformsAndFormats: [
      '16:9 YouTube & Website HD/4K',
      '9:16 Reels & YouTube Shorts',
      '1:1 & 4:5 LinkedIn Video',
      'Subtitles & Motion Callouts',
      'Voice & Audio Cleanup',
      'Ahmedabad Recording Space',
    ],
    metaTitle: 'Video Creation & Editing Services',
    metaDescription:
      'Corporate videos, training tutorials, YouTube editing, and social reels by Hone ST Digital Solutions.',
    keywords: [
      'Corporate Video Editing Ahmedabad',
      'YouTube Video Production',
      'Training Video Creation',
      'Motion Graphics & Reels',
    ],
    accent: '#e16922',
    iconName: 'video',
    deliverables: [
      'Simple talking-point outline and shot list before recording',
      'On-site / Ahmedabad studio shoot, or cloud intake of your raw footage',
      'Clean cut editing with B-roll, pacing cleanup, and colour balance',
      'Branded name titles, motion callouts, subtitles, and cover thumbnails',
      'Voice noise cleanup, volume balancing, and licensed background music',
      'Final HD/4K video files exported for Website, YouTube, LinkedIn, and Reels',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Outline & Format Plan',
        detail: 'We agree on the core message, length, platforms, and simple talking points before anyone hits record',
      },
      {
        step: '02',
        title: 'Shooting or Footage Transfer',
        detail: 'We film at your location or our Ahmedabad space, or you upload your existing raw recordings online',
      },
      {
        step: '03',
        title: 'Editing, Sound & Captions',
        detail: 'We trim dead air, clean up voice audio, add graphics and captions, and share a review link',
      },
      {
        step: '04',
        title: 'Revisions & Final Exports',
        detail: 'We fold in your feedback and deliver crisp masters sized for every channel you use',
      },
    ],
    outcomes: [
      { metric: 'HD / 4K', label: 'Clean Picture & Sound' },
      { metric: 'All Ratios', label: 'YouTube, Web & Reels' },
      { metric: 'Captioned', label: 'Mobile-Ready Clips' },
    ],
    faqs: [
      {
        q: 'Can we record videos on our own camera or phone and send the files to you for editing?',
        a: 'Yes, many clients outside Ahmedabad send raw footage over Google Drive, and we handle complete editing, audio cleanup, captions, graphics, and thumbnails.',
      },
      {
        q: 'Do you have a place in Ahmedabad where we can record founder talks or podcasts?',
        a: 'Yes. Our centre at Titanium Business Park, Makarba, Ahmedabad has quiet, well-lit interiors well suited for interviews, educational videos, reels, and podcasts.',
      },
      {
        q: 'Can you cut one long seminar or interview into several short clips for LinkedIn and Instagram?',
        a: 'Yes. From a single 45-minute recording we regularly deliver the full YouTube video alongside 8 to 12 captioned short clips.',
      },
      {
        q: 'Will the background music cause copyright issues on YouTube or Instagram?',
        a: 'No. We only use properly licensed, royalty-cleared music tracks safe for business channels.',
      },
    ],
    relatedCaseStudySlug: 'website-renewable-energy',
  },
  {
    slug: 'blog-writing',
    num: '08',
    title: 'SEO Blog Writing & Content Strategy',
    shortTitle: 'Blog Writing',
    tagline: 'Helpful Industry Articles, Website Copy & Client Case Studies',
    heroHeadline: 'Well-Researched Articles & Website Copy Written for Real Readers',
    heroSummary:
      'Buyers read articles and service pages to check whether you genuinely know your subject. We research what your customers search for on Google and write clear, natural, human-edited blog posts, website pages, and case studies.',
    studioImage: '/images/digital-work/editorial-writer-desk.jpg',
    overviewTitle: 'Plain, Knowledgeable Writing Without Robotic Filler',
    overviewParagraphs: [
      'Anyone can spot stiff, repetitive filler articles stuffed with awkward keywords, and busy buyers close those tabs right away. Good business writing answers real customer questions clearly, uses plain language, and shows practical domain knowledge.',
      'We research relevant search topics, speak briefly with your subject experts when needed, share clear outlines first, and deliver ready-to-publish articles, website copy, and client case studies on a steady monthly schedule.',
    ],
    painPointsSolved: [
      'Company blog sitting empty since the day the website launched',
      'Founders and engineers with deep knowledge but zero time to sit and write',
      'Vague website service pages that sound just like ten other competitors',
      'Missing helpful articles that answer common buyer questions on Google',
    ],
    capabilities: [
      {
        title: 'Search-Focused Industry Articles',
        summary: 'Clear 800-to-1,600-word articles answering specific questions buyers type into Google.',
        points: [
          'Natural headings (H1 to H3), meta tags, and internal links',
          'Practical examples and straightforward calls to action',
        ],
      },
      {
        title: 'Founder & Expert Articles',
        summary: 'Turn a 20-minute phone conversation or voice note from your team into a polished article.',
        points: [
          'Keeps your own voice, stories, and practical viewpoints intact',
          'Easy to reuse across your website blog, LinkedIn, and email newsletter',
        ],
      },
      {
        title: 'Website & Service Page Copywriting',
        summary: 'Direct, readable copy for homepages, individual service pages, and About Us pages.',
        points: [
          'Explains what you do, whom you serve, and how to get started without fluff',
          'Structured cleanly for both quick skimming and search engines',
        ],
      },
      {
        title: '3-Month Topic & Keyword Plans',
        summary: 'A practical list of article topics tied directly to your core services and seasonal priorities.',
        points: [
          'Connects helpful articles back to your main service pages',
          'Removes monthly guesswork about what to write next',
        ],
      },
      {
        title: 'Client Case Studies & Project Write-Ups',
        summary: 'Turn completed projects into clear Challenge, Work Done, and Result stories.',
        points: [
          'Works well on both your website and as PDF attachments in sales emails',
          'Can be written with or without naming the client when NDAs apply',
        ],
      },
      {
        title: 'Refreshing Old Pages & Posts',
        summary: 'Rewrite dated website pages and older blog posts so they read better and rank higher.',
        points: [
          'Cleaner structure, updated facts, and stronger titles',
          'Often the quickest way to lift search traffic on an existing site',
        ],
      },
    ],
    idealFor: [
      'B2B, Engineering, Consulting & Technology Companies',
      'Businesses Growing Organic Search Traffic Through SEO',
      'Founders & Coaches Sharing Practical Industry Experience',
      'Companies Redesigning Their Website Who Need Clear Copy',
    ],
    platformsAndFormats: [
      'SEO Industry Articles',
      'Website & Service Page Copy',
      'Client Case Studies',
      'Founder Articles',
      'Meta Titles & Snippets',
      'Direct CMS Publishing',
    ],
    metaTitle: 'SEO Blog Writing & Corporate Copywriting Services',
    metaDescription:
      'SEO blog writing, industry articles, case studies, and website copywriting by Hone ST Digital Solutions.',
    keywords: [
      'SEO Blog Writing Services',
      'Corporate Copywriting India',
      'B2B Content Writing',
      'Website Content Refresh',
    ],
    accent: '#0284c7',
    iconName: 'file',
    deliverables: [
      'Keyword and buyer-question list organized into a content calendar',
      'Clear article outlines shared for sign-off before full drafting',
      'Original, human-written, fact-checked copy in plain English',
      'Page title, meta description, URL slug, and internal link suggestions',
      'Revision pass to make sure tone and technical details are spot-on',
      'Clean Word/Docs delivery or direct formatting inside your website CMS',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Questions & Keyword List',
        detail: 'We list the real questions and search terms your prospective buyers look up before choosing a vendor',
      },
      {
        step: '02',
        title: 'Outline & Quick Input',
        detail: 'We share a short heading outline and gather any specific points or examples from your team',
      },
      {
        step: '03',
        title: 'Writing & On-Page Setup',
        detail: 'We write clear, natural copy with proper headings and search structure, free of filler',
      },
      {
        step: '04',
        title: 'Review & Publishing',
        detail: 'After your review, we finalize the piece and upload it cleanly to your blog or website',
      },
    ],
    outcomes: [
      { metric: 'Search-Ready', label: 'Built Around Buyer Queries' },
      { metric: 'Human', label: 'Natural, Plainspoken Copy' },
      { metric: 'Steady', label: 'Reliable Monthly Delivery' },
    ],
    faqs: [
      {
        q: 'How do you write accurately about technical or specialized B2B industries?',
        a: 'We study your existing brochures, competitor landscape, and industry specs, gather quick notes from your team when needed, and get your nod on the outline before writing.',
      },
      {
        q: 'How many blog posts a month make a real difference for SEO?',
        a: 'Four solid, well-researched articles a month consistently beat twenty thin filler posts. Quality and steady publishing matter far more than sheer volume.',
      },
      {
        q: 'Can you upload and format the finished articles directly on our website?',
        a: 'Yes. We can format headings, images, alt text, meta descriptions, and internal links directly inside WordPress or your website CMS.',
      },
      {
        q: 'Do you also write website pages and client case studies?',
        a: 'Yes. Alongside monthly blog writing, we write complete website copy, landing pages, brochures, and project case studies.',
      },
    ],
    relatedCaseStudySlug: 'seo-renewable-energy',
  },
];

export function getDigitalServiceBySlug(slug: string): DigitalServiceItem | undefined {
  return DIGITAL_SERVICES.find((s) => s.slug === slug);
}

export interface DigitalCaseStudy {
  slug: string;
  num: string;
  title: string;
  category: string;
  sector: string;
  coverImage: string;
  accent: '#e16922' | '#0284c7';
  relatedServiceSlug: string;
  objective: string;
  challenge: string;
  solutionSummary: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  outcomes: string[];
}

export const DIGITAL_CASE_STUDIES: DigitalCaseStudy[] = [
  {
    slug: 'seo-renewable-energy',
    num: '01',
    title: 'SEO Optimization for a Renewable Energy Company',
    category: 'Search Engine Optimization',
    sector: 'Renewable Energy & Engineering',
    coverImage: '/images/digital-work/case-solar-farm.jpg',
    accent: '#e16922',
    relatedServiceSlug: 'seo-google-ads',
    objective:
      'Improve organic Google rankings, page relevance, and search visibility for an industrial renewable energy company competing for commercial B2B engineering enquiries.',
    challenge:
      'Key solar and engineering capability pages were poorly indexed on Google, making it hard for commercial and utility buyers to find the company through organic search.',
    solutionSummary:
      'Hone ST Digital Solutions fixed technical crawl issues, reorganized EPC and solar service pages around commercial B2B search terms, and ran steady monthly on-page and content improvements.',
    metrics: [
      { label: 'Focus', value: 'Technical & On-Page SEO' },
      { label: 'Audience', value: 'Industrial B2B Buyers' },
      { label: 'Outcome', value: 'Steady Organic Growth' },
    ],
    deliverables: [
      'Technical SEO audit and indexing cleanup',
      'Commercial renewable energy and engineering keyword mapping',
      'On-page updates to service titles, meta tags, headings, and internal links',
      'Monthly ranking checks and ongoing content improvements',
    ],
    outcomes: [
      'Stronger Google rankings across priority solar and engineering search terms',
      'More organic visits from commercial B2B decision-makers',
      'Clean technical setup supporting steady long-term search traffic',
    ],
  },
  {
    slug: 'website-renewable-energy',
    num: '02',
    title: 'Website Development for a Renewable Energy Company',
    category: 'Website Development',
    sector: 'Renewable Energy & Engineering',
    coverImage: '/images/digital-work/case-solar-engineers.jpg',
    accent: '#0284c7',
    relatedServiceSlug: 'website-app-development',
    objective:
      'Design and build a fast, clear corporate website presenting engineering capabilities, completed solar installations, and straightforward B2B enquiry forms.',
    challenge:
      'The company needed an updated website that reflected the real scale of its on-ground projects cleanly on both desktop computers and mobile phones.',
    solutionSummary:
      'We designed and built a mobile-responsive corporate website highlighting project work, technical strengths, and direct RFQ forms, backed by ongoing technical maintenance.',
    metrics: [
      { label: 'Platform', value: 'Responsive Corporate Site' },
      { label: 'Experience', value: 'Fast Mobile & Desktop UX' },
      { label: 'Support', value: 'Ongoing Maintenance' },
    ],
    deliverables: [
      'Mobile-responsive design matched to company brand guidelines',
      'Clear presentation of engineering services and completed installations',
      'Fast page loading and straightforward menu structure',
      'Direct B2B enquiry forms and ongoing post-launch maintenance',
    ],
    outcomes: [
      'Clearer, stronger first impression for prospective clients and partners',
      'Easier enquiry submission across mobile and desktop visitors',
      'Dependable uptime and quick content updates through regular maintenance',
    ],
  },
  {
    slug: 'email-renewable-energy',
    num: '03',
    title: 'Email Marketing for a Renewable Energy Company',
    category: 'Email Marketing',
    sector: 'Renewable Energy & Engineering',
    coverImage: '/images/digital-work/case-b2b-boardroom.jpg',
    accent: '#e16922',
    relatedServiceSlug: 'email-marketing',
    objective:
      'Stay in regular, helpful contact with industrial prospects and enterprise stakeholders through well-organized email campaigns.',
    challenge:
      'Occasional one-size-fits-all email blasts lacked relevance for different buyer roles and left long gaps during multi-month B2B sales cycles.',
    solutionSummary:
      'We grouped contacts by stakeholder role, designed clean mobile-friendly email templates, and set up scheduled follow-up sequences with open and click tracking.',
    metrics: [
      { label: 'Targeting', value: 'Grouped B2B Lists' },
      { label: 'Follow-Up', value: 'Scheduled Sequences' },
      { label: 'Reporting', value: 'Open & Click Tracking' },
    ],
    deliverables: [
      'Role-based B2B contact list grouping',
      'Custom mobile-friendly branded email templates',
      'Scheduled newsletters and automated follow-up sequences',
      'Open, link-click, and reply tracking for the sales team',
    ],
    outcomes: [
      'Regular brand recall across multi-month B2B buying cycles',
      'Better click engagement from role-specific topics',
      'Clear visibility into which accounts were actively reading updates',
    ],
  },
  {
    slug: 'website-consulting-training',
    num: '04',
    title: 'Website Development for a Business Consulting & Training Co',
    category: 'Corporate Web Platform',
    sector: 'Consulting & Corporate Training',
    coverImage: '/images/centre/centre-1.png',
    accent: '#0284c7',
    relatedServiceSlug: 'website-app-development',
    objective:
      'Bring business consulting, corporate training, Bhagavad Gita programs, authored books, and workshop registrations together into one clear website.',
    challenge:
      'Several distinct verticals (corporate leadership, free community chanting, books, venue rental, and digital services) needed clean organization without confusing visitors.',
    solutionSummary:
      'We built a clear multi-vertical site structure with instant workshop registration popups, book showcases, live YouTube video integration, and a dedicated subdomain for digital services.',
    metrics: [
      { label: 'Scope', value: 'Multi-Vertical Platform' },
      { label: 'Users', value: 'Companies & Individuals' },
      { label: 'Features', value: 'Bookings, Books & Forms' },
    ],
    deliverables: [
      'Clear navigation across consulting, training, books, and Gita programs',
      'Program registration popup, book pages, brochure downloads, and reviews',
      'Simple enquiry and seat-booking flows for companies and individuals',
      'Ongoing updates, brochure hosting, and technical maintenance',
    ],
    outcomes: [
      'Easy navigation for both corporate HR/promoters and individual learners',
      'Stronger sign-ups across workshops, books, and free chanting batches',
      'Clean subdomain structure supporting dedicated service landing pages',
    ],
  },
];

export function getDigitalCaseStudyBySlug(slug: string): DigitalCaseStudy | undefined {
  return DIGITAL_CASE_STUDIES.find((c) => c.slug === slug);
}
