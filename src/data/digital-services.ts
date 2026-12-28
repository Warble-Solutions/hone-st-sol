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
  iconName: 'bot' | 'search' | 'globe' | 'layers';
  deliverables: string[];
  processSteps: { step: string; title: string; detail: string }[];
  outcomes: { metric: string; label: string }[];
  faqs: { q: string; a: string }[];
  relatedCaseStudySlug?: string;
}

export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    slug: 'ai-automation',
    num: '01',
    title: 'AI Agents & Workflow Automation',
    shortTitle: 'AI Agents & Automation',
    tagline: '24/7 Enquiry Replies, WhatsApp Follow-Ups & Daily Ops Automation',
    heroHeadline: 'Practical AI Agents & Automation Built Around Real Business Workflows',
    heroSummary:
      'Growing teams often lose hours every week to slow lead follow-ups, after-hours WhatsApp enquiries, repetitive data entry, and searching through company folders. Hone ST Digital Solutions builds dependable AI assistants and automated workflows connected to existing business tools, with clear approval rules and smooth human handoff.',
    studioImage: '/images/digital-work/ai-automation-studio.jpg',
    overviewTitle: 'Cut Repetitive Manual Work Without Losing Human Control',
    overviewParagraphs: [
      'Automation only pays for itself when it removes a real daily bottleneck. Instead of flashy demos that break in real use, every engagement starts by mapping how enquiries, orders, documents, and internal approvals currently move through an organization.',
      'From there, our team sets up targeted AI assistants and automated workflows that answer routine customer questions using approved company information, keep sales trackers updated, and deliver clean daily reports. Whenever a customer needs a real person, the conversation hands off cleanly with full context.',
    ],
    painPointsSolved: [
      'Slow replies to website and WhatsApp enquiries outside office hours',
      'Sales and ops staff copying the same customer details across sheets, email, and CRM',
      'Teams wasting time searching through price lists, PDFs, and SOP manuals',
      'Manual daily or weekly reporting that delays management visibility',
    ],
    capabilities: [
      {
        title: '24/7 Lead Qualification & Support Assistants',
        summary: 'Smart assistants on websites and WhatsApp that answer routine buyer questions, collect requirements, and book calls automatically',
        points: [
          'Answers strictly from approved product catalogs, pricing rules, and FAQs',
          'Instant routing with a clean summary straight to human sales or support teams',
        ],
      },
      {
        title: 'WhatsApp, Email & CRM Workflow Automation',
        summary: 'Connect enquiry forms, WhatsApp Business, email inboxes, spreadsheets, and sales trackers so every lead moves forward automatically',
        points: [
          'Zero manual copy-pasting between lead sources and the sales pipeline',
          'Automatic follow-up reminders, task alerts, and timely updates for staff',
        ],
      },
      {
        title: 'Private Company Knowledge Assistants',
        summary: 'Instant internal search assistants built over company SOPs, product manuals, policies, and past proposals',
        points: [
          'Answers based strictly on verified company files with clear page references',
          'Role-based access so confidential business records stay protected',
        ],
      },
      {
        title: 'Document Reading & Automated Daily Reports',
        summary: 'Automatically read key details from invoices, enquiry forms, or PDFs and prepare clean daily or weekly summaries for leadership',
        points: [
          'Turns messy PDFs, forms, and emails into clean, ready-to-use records',
          'Scheduled management summaries delivered on time without manual prep',
        ],
      },
      {
        title: 'Customer Onboarding & Operations Triggers',
        summary: 'Automate welcome messages, document collection checklists, booking confirmations, and project status updates',
        points: [
          'Consistent, polite customer onboarding across every new order or client',
          'Fewer dropped follow-ups during busy operational periods',
        ],
      },
      {
        title: 'Safety Rules, Monitoring & Ongoing Care',
        summary: 'Thorough real-world testing, approval checkpoints, and ongoing care so automations stay accurate as operations expand',
        points: [
          'Clear fallback rules and human approval steps for sensitive decisions',
          'Ongoing monitoring and regular updates whenever offers or policies change',
        ],
      },
    ],
    idealFor: [
      'SMEs & Growing Enterprises Handling High Enquiry Volumes',
      'Sales, Support & Operations Teams Burdened by Repetitive Tasks',
      'Consulting, Training & Service Companies Automating Onboarding',
      'Industrial & B2B Teams Managing Large Technical Document Libraries',
    ],
    platformsAndFormats: [
      '24/7 Instant Enquiry Replies',
      'WhatsApp & Website Lead Capture',
      'Automatic CRM & Sheet Updates',
      'Instant Company File Answers',
      'Automated Daily MIS Reports',
      'Clean Human Team Handoff',
    ],
    metaTitle: 'AI Agents & Business Workflow Automation Services',
    metaDescription:
      'Custom AI assistants, WhatsApp and CRM follow-up automation, internal company knowledge search, and automated reporting by Hone ST Digital Solutions.',
    keywords: [
      'AI Agents Development India',
      'Business Workflow Automation Ahmedabad',
      'WhatsApp AI Lead Agent',
      'CRM Automation Services',
      'Custom AI Automation Partner',
    ],
    accent: '#e16922',
    iconName: 'bot',
    deliverables: [
      'Practical workflow review identifying manual bottlenecks and fastest time-saving wins',
      'Clear privacy rules, approved answer boundaries, and human escalation paths',
      'Custom AI assistant or automated workflow connected to existing business tools',
      'End-to-end testing on real customer questions and edge cases before go-live',
      'Team walkthrough, plain-English user guide, and full admin control',
      'Ongoing monitoring, accuracy tuning, and dependable support after launch',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Workflow Review',
        detail: 'Study enquiry channels, spreadsheets, and repetitive manual tasks to spot the highest-return wins',
      },
      {
        step: '02',
        title: 'Rules & Privacy Setup',
        detail: 'Finalize approved company information, permissions, and exact human handoff rules before building',
      },
      {
        step: '03',
        title: 'Build & Real-World Testing',
        detail: 'Build the assistant or automation, connect existing business tools, and test against real customer scenarios',
      },
      {
        step: '04',
        title: 'Launch & Fine-Tuning',
        detail: 'Go live with clean alerts, train internal staff, and refine responses based on real customer interactions',
      },
    ],
    outcomes: [
      { metric: '24/7', label: 'Instant Enquiry Replies' },
      { metric: '100%', label: 'Human Control & Privacy' },
      { metric: 'Hours Saved', label: 'Less Repetitive Work' },
    ],
    faqs: [
      {
        q: 'Will an AI assistant invent answers or share wrong pricing with customers?',
        a: 'No. Strict boundaries ensure the assistant only answers from approved company documents and rules. Whenever a question needs custom pricing or human judgment, it collects buyer details and hands off directly to the sales team.',
      },
      {
        q: 'Does a company need to replace existing CRM, WhatsApp, or spreadsheet tools?',
        a: 'No. Automations connect directly with tools teams already use, including WhatsApp Business, email, spreadsheets, and popular business CRMs.',
      },
      {
        q: 'How safe is internal company data?',
        a: 'Private company documents and customer details remain strictly private to the client business, are never used to train public AI models, and stay protected by role-based access.',
      },
      {
        q: 'How fast can the first automation go live?',
        a: 'A focused enquiry assistant or follow-up automation typically moves from initial review to live launch in 2 to 4 weeks.',
      },
    ],
    relatedCaseStudySlug: 'website-consulting-training',
  },
  {
    slug: 'seo-aeo-geo',
    num: '02',
    title: 'SEO, AEO & GEO (Search & AI Visibility)',
    shortTitle: 'SEO, AEO & GEO',
    tagline: 'Rank on Google Search, Featured Answers & AI Assistants',
    heroHeadline: 'Show Up Where Buyers Search Today: Google, Direct Answers & AI Tools',
    heroSummary:
      'Buyers no longer stop at traditional blue links on Google. Decision-makers read Google answer summaries, scan top direct answers, and ask ChatGPT, Perplexity, and Gemini who to shortlist. Hone ST Digital Solutions structures websites and service pages so businesses rank higher on Google (SEO), win direct answers (AEO), and get recommended inside AI assistants (GEO).',
    studioImage: '/images/digital-work/seo-planning-table.jpg',
    overviewTitle: 'Built to Win Buyers Across Google Search and Modern AI Assistants Together',
    overviewParagraphs: [
      'Older search checklists focused on stuffing keywords into generic pages. Today, both Google and AI search tools reward fast, well-organized websites that state clearly what a company does, whom it serves, and why buyers can trust it.',
      'Our team combines solid Google Search optimization (SEO) with Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) so brands appear accurately whether prospects search on Google, check Maps, or ask an AI assistant for trusted vendors.',
    ],
    painPointsSolved: [
      'Important service pages missing from page one of Google for commercial buyer searches',
      'Competitors getting recommended in Google AI summaries, ChatGPT, and Perplexity instead',
      'Slow mobile pages or broken site structure quietly holding back inbound enquiries',
      'Monthly reports packed with confusing jargon instead of clear rankings and real leads',
    ],
    capabilities: [
      {
        title: 'Google Search & Site Health Foundations (SEO)',
        summary: 'Fix hidden speed, mobile, and indexing issues so Google clearly understands and ranks every important service page',
        points: [
          'Faster mobile loading and clean navigation across all commercial pages',
          'Focused titles, headings, and buyer-intent phrasing matched to how customers search',
        ],
      },
      {
        title: 'Direct Answer Visibility (AEO)',
        summary: 'Structure clear service explanations and buyer FAQs so Google featured answer boxes and voice searches show the brand answer first',
        points: [
          'Concise question-and-answer sections written around real buyer enquiries',
          'Clean behind-the-scenes page markup so search engines read services accurately',
        ],
      },
      {
        title: 'AI Assistant Recommendations (GEO)',
        summary: 'Strengthen brand clarity, verifiable facts, and proof points so ChatGPT, Perplexity, and Gemini recommend the company accurately',
        points: [
          'Clear descriptions of services, industries served, locations, and real results',
          'Clean, trustworthy page formatting that AI search assistants easily verify and cite',
        ],
      },
      {
        title: 'Dedicated Service & Industry Pages',
        summary: 'Build focused landing pages tailored to the exact products, regions, and problems ideal customers search for',
        points: [
          'Separate, clear pages for each core offer instead of one vague overview',
          'Plain-English explanations paired with easy enquiry and call-back options',
        ],
      },
      {
        title: 'Local Search & Google Business Profile',
        summary: 'Strengthen regional discovery for companies serving Ahmedabad, Gujarat, pan-India industrial corridors, or international buyers',
        points: [
          'Google Business Profile categories, service listings, and review strategy',
          'Consistent business name, address, and contact details across key directories',
        ],
      },
      {
        title: 'Plain-English Monthly Lead & Visibility Reports',
        summary: 'Straightforward monthly check-ins showing search visibility, keyword progress, AI recommendation checks, and real inbound enquiries',
        points: [
          'Clear tracking of website enquiries and calls coming from organic search',
          'Simple monthly action list showing what improved and what comes next',
        ],
      },
    ],
    idealFor: [
      'B2B, Manufacturing, Solar & Engineering Companies Seeking Inbound Enquiries',
      'Consulting, Training & Service Brands Competing in Google & AI Search',
      'Growing Businesses Wanting Steady Organic Leads Beyond Paid Ads',
      'Companies Launching a New Website That Needs Strong Search Visibility From Day One',
    ],
    platformsAndFormats: [
      'Google Search Visibility',
      'Google Business & Local Maps',
      'Featured Direct Answers',
      'ChatGPT, Perplexity & Gemini Mentions',
      'Higher-Intent Buyer Enquiries',
      'Clear Monthly Lead Reporting',
    ],
    metaTitle: 'SEO, AEO & GEO Services | Google & AI Search Visibility',
    metaDescription:
      'Google Search Optimization (SEO), Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) by Hone ST Digital Solutions to bring steady buyer enquiries.',
    keywords: [
      'SEO AEO GEO Services India',
      'Generative Engine Optimization Agency',
      'Answer Engine Optimization Services',
      'B2B SEO Services Ahmedabad',
      'AI Search Visibility Optimization',
    ],
    accent: '#0284c7',
    iconName: 'search',
    deliverables: [
      'Complete website visibility review covering Google rankings, speed, and AI readiness',
      'Buyer search and question plan mapped directly to core commercial services',
      'Clean behind-the-scenes search markup across key website pages',
      'Upgraded service pages, FAQs, and clear answer blocks written for real buyers',
      'Enquiry and call tracking setup to measure real leads coming from search',
      'Plain-English monthly progress reports tracking rankings, AI mentions, and leads',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Visibility & Health Audit',
        detail: 'Check how the site loads, how Google reads it, and how AI assistants currently describe the business',
      },
      {
        step: '02',
        title: 'Buyer Search Mapping',
        detail: 'Map exact searches and buyer questions customers ask directly to dedicated service pages',
      },
      {
        step: '03',
        title: 'Page & Answer Upgrades',
        detail: 'Sharpen page structure, clean up search markup, and publish clear, trustworthy answers',
      },
      {
        step: '04',
        title: 'Tracking & Monthly Growth',
        detail: 'Monitor rankings, AI mentions, and real enquiries every month, focusing effort on highest-return pages',
      },
    ],
    outcomes: [
      { metric: 'SEO', label: 'Google Page-1 Growth' },
      { metric: 'AEO', label: 'Featured Direct Answers' },
      { metric: 'GEO', label: 'AI Assistant Mentions' },
    ],
    faqs: [
      {
        q: 'What is the difference between SEO, AEO, and GEO?',
        a: 'SEO helps a website rank higher in regular Google search results. AEO (Answer Engine Optimization) formats clear questions and answers so brands appear in Google direct answer boxes and voice search. GEO (Generative Engine Optimization) makes brand facts and proof points clear enough to be recommended inside ChatGPT, Perplexity, Gemini, and Google AI summaries.',
      },
      {
        q: 'How long does it take to see measurable results?',
        a: 'Early visibility and indexing improvements typically appear within 4 to 6 weeks. Stronger page-one rankings and steady inbound enquiries usually build across 3 to 6 months.',
      },
      {
        q: 'Are real enquiries tracked alongside website clicks?',
        a: 'Yes. Form submissions, WhatsApp clicks, and call enquiries are tracked so every monthly report focuses on actual business leads.',
      },
      {
        q: 'Can an existing website be optimized without rebuilding from scratch?',
        a: 'Yes. In most cases our team works directly on the existing website, recommending bigger design or layout updates only where older pages actively hurt rankings or leads.',
      },
    ],
    relatedCaseStudySlug: 'seo-renewable-energy',
  },
  {
    slug: 'web-app-software',
    num: '03',
    title: 'Web, App & Custom Software',
    shortTitle: 'Web, App & Software',
    tagline: 'Fast Websites, Mobile Apps & Custom Business Software',
    heroHeadline: 'Websites, Mobile Apps & Custom Software Built to Run Growing Businesses',
    heroSummary:
      'From sharp company websites that bring serious enquiries to customer-friendly mobile apps and custom internal software that replace messy spreadsheets, Hone ST Digital Solutions designs, builds, and supports reliable platforms from start to finish. Clean screens, smooth mobile speed, and accountable post-launch care.',
    studioImage: '/images/digital-work/web-app-office.jpg',
    overviewTitle: 'Dependable Platforms Built Around How Customers Buy & How Teams Work',
    overviewParagraphs: [
      'A slow, dated website quietly costs enquiries, and clunky internal tools slow entire departments down. Our team builds practical websites, mobile apps, and custom business portals tailored to how organizations actually operate every day.',
      'Accountability continues after launch as well. Our Annual Maintenance and Support (AMC) team handles updates, security checks, backups, and new feature additions whenever operations expand.',
    ],
    painPointsSolved: [
      'Dated or slow websites that look cramped on mobile phones and lose buyer trust',
      'Off-the-shelf software that does not match real operational workflows',
      'Disconnected spreadsheets, booking requests, and approval emails causing mistakes',
      'Vendors who disappear after handover whenever fixes or new pages are needed',
    ],
    capabilities: [
      {
        title: 'Corporate Websites & Service Portals',
        summary: 'Fast, clear websites designed to build immediate buyer confidence and turn visitors into genuine business enquiries',
        points: [
          'Smooth mobile-first experience built for quick loading and strong search visibility',
          'Direct quote forms, booking flows, and instant WhatsApp or email lead alerts',
        ],
      },
      {
        title: 'Custom Business Software & Admin Dashboards',
        summary: 'Tailored browser-based software for order tracking, client portals, bookings, approvals, and management reporting',
        points: [
          'Clean staff logins, role permissions, and organized business records',
          'Built around real company workflows instead of forcing awkward workarounds',
        ],
      },
      {
        title: 'Mobile App Development (Android & iOS)',
        summary: 'Practical mobile apps built for customers, dealers, field staff, or learners',
        points: [
          'Simple, responsive screens tested on real Android and iOS phones',
          'Store publishing, notification alerts, and smooth ongoing updates',
        ],
      },
      {
        title: 'Payment, CRM & Business Tool Connections',
        summary: 'Connect websites or custom software smoothly with payment gateways, CRMs, accounting tools, email, and WhatsApp',
        points: [
          'Reliable automatic data sync so enquiries and orders never fall through the cracks',
          'Eliminates duplicate manual entry across different company systems',
        ],
      },
      {
        title: 'Website Redesign & Legacy Tool Upgrades',
        summary: 'Modernize older websites or aging internal software cleanly without losing search rankings or past business records',
        points: [
          'Safe data transfer and clean link forwarding so existing Google traffic stays protected',
          'Cleaner look, faster speed, and far easier day-to-day updates',
        ],
      },
      {
        title: 'Ongoing Maintenance & Support (AMC)',
        summary: 'Predictable post-launch care covering uptime monitoring, regular backups, security updates, and incremental improvements',
        points: [
          'Scheduled backups, security checks, and timely software updates',
          'Quick turnaround whenever new pages, forms, or feature additions are needed',
        ],
      },
    ],
    idealFor: [
      'Manufacturing, Renewable Energy & B2B Engineering Companies',
      'Startups & SMEs Launching a Customer Portal, App, or Online Platform',
      'Growing Businesses Replacing Manual Spreadsheets With Custom Software',
      'Organizations Refreshing an Outdated Website With Reliable Ongoing Support',
    ],
    platformsAndFormats: [
      'Fast, Conversion-Ready Websites',
      'Android & iOS Mobile Apps',
      'Custom Billing & Ops Portals',
      'Booking & Enquiry Dashboards',
      'Full Client File Ownership',
      'Reliable Post-Launch Care (AMC)',
    ],
    metaTitle: 'Web, Mobile App & Custom Software Development Services',
    metaDescription:
      'Corporate websites, custom business software, client portals, mobile apps, and ongoing AMC support by Hone ST Digital Solutions in Ahmedabad.',
    keywords: [
      'Web Application Development India',
      'Custom Business Software Ahmedabad',
      'Mobile App Development Company',
      'Corporate Website Design India',
      'Software Maintenance AMC',
    ],
    accent: '#e16922',
    iconName: 'globe',
    deliverables: [
      'Clear project scope, page plan, and clickable screen previews before build starts',
      'Clean design tested across desktop, tablet, and mobile phones',
      'Fast, dependable website, mobile app, or custom business software build',
      'Payment, booking, email, or CRM connections tested end to end',
      'Launch on the client domain and hosting account with 100% ownership',
      'Post-launch warranty and optional Annual Maintenance Contract (AMC)',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Goals & Scope Plan',
        detail: 'Map customer journeys, team roles, and required features into a clear milestone schedule',
      },
      {
        step: '02',
        title: 'Screen Previews & Flow',
        detail: 'Review clickable screen layouts and user flows with stakeholders before full development begins',
      },
      {
        step: '03',
        title: 'Milestone Build & Testing',
        detail: 'Share live preview links at every milestone and test thoroughly across real phones and browsers',
      },
      {
        step: '04',
        title: 'Launch & Ongoing Care',
        detail: 'Launch smoothly on client accounts, train internal staff, and stay available for updates and support',
      },
    ],
    outcomes: [
      { metric: 'Fast', label: 'Smooth Mobile & Desktop Speed' },
      { metric: '100%', label: 'Full Client Ownership' },
      { metric: 'AMC', label: 'Dependable Post-Launch Care' },
    ],
    faqs: [
      {
        q: 'Who owns the website, domain, and files once the project is complete?',
        a: 'The client retains complete ownership. Everything launches under the organization’s own domain and hosting accounts with full handover of all files and data.',
      },
      {
        q: 'Can custom internal software be tailored to exact company processes?',
        a: 'Yes. Our team regularly builds custom booking portals, reporting dashboards, approval workflows, and business apps designed around how an organization actually works.',
      },
      {
        q: 'How long does a typical website or custom software build take?',
        a: 'A focused corporate website takes 3 to 5 weeks. Custom business software, client portals, or mobile apps typically run 6 to 12 weeks with live weekly progress previews.',
      },
      {
        q: 'Is ongoing post-launch support and maintenance available?',
        a: 'Yes. Every project includes a post-launch support window, and most clients continue on a straightforward Annual Maintenance Contract (AMC) for updates, backups, and new features.',
      },
    ],
    relatedCaseStudySlug: 'website-renewable-energy',
  },
  {
    slug: 'lms-content-digitization',
    num: '04',
    title: 'LMS & Content Digitization',
    shortTitle: 'LMS & Content Digitization',
    tagline: 'Interactive Employee Training Courses, Vernacular E-Learning & Digital Manuals',
    heroHeadline: 'Interactive E-Learning Courses & Content Digitization Built for High Completion',
    heroSummary:
      'Turn static slide decks, printed SOP binders, and classroom workshops into engaging, trackable online training courses. Hone ST Digital Solutions handles instructional design, interactive simulations, Hindi and regional Indian language localization, voiceovers, and ready-to-launch LMS delivery so every branch trains consistently.',
    studioImage: '/images/digital-work/lms-elearning-studio.jpg',
    overviewTitle: 'Turn Dense Manuals & Classroom Decks Into Practical, Trackable Digital Training',
    overviewParagraphs: [
      'Most online company training falls short when teams simply upload long PDFs or slide decks and hope staff read them. Effective digital learning starts with smart instructional design: turning real workplace procedures into short interactive screens, hands-on practice steps, and quick knowledge checks.',
      'Our team combines instructional design with interactive course production, natural Hindi and regional Indian voiceovers, crisp on-screen language layouts, and full LMS compatibility testing so employees complete courses smoothly on both office computers and mobile phones.',
    ],
    painPointsSolved: [
      'Static slide decks and thick printed manuals that staff skim without retaining',
      'Uneven classroom training quality across stores, plants, or regional branches',
      'Regional language courses with broken fonts, awkward translations, or out-of-sync audio',
      'Online courses that fail to record employee completion or look cramped on mobile phones',
    ],
    capabilities: [
      {
        title: 'Instructional Design & Course Storyboarding',
        summary: 'Turn raw subject-matter notes, SOP manuals, and workshop slides into clear, engaging course scripts and visual storyboards',
        points: [
          'Practical workplace scenarios, clear learning goals, and crisp on-screen text',
          'Screen-by-screen storyboards reviewed and approved by stakeholders before production',
        ],
      },
      {
        title: 'Interactive E-Learning & Hands-On Simulations',
        summary: 'Build custom interactive training modules, guided software walkthroughs, real-life decision scenarios, and graded quizzes',
        points: [
          'Step-by-step practice simulations for store, plant, billing, and field workflows',
          'Clear progress checks, instant learner feedback, and smooth desktop and mobile playback',
        ],
      },
      {
        title: 'Hindi & Regional Indian Language Localization',
        summary: 'Adapt English training courses into natural Hindi and regional Indian languages with clear voiceovers, captions, and clean native text',
        points: [
          'Natural-sounding voiceover pacing with synchronized on-screen subtitles per screen',
          'Careful regional language formatting and review across every slide and video',
        ],
      },
      {
        title: 'LMS-Ready Delivery & Training Portal Setup',
        summary: 'Deliver ready-to-upload training packages tested on existing company LMS portals, or set up a dedicated online training hub',
        points: [
          'Verified completion status, bookmarking, and quiz score reporting on any standard LMS',
          'Works smoothly on enterprise training portals as well as custom web learning hubs',
        ],
      },
      {
        title: 'Printed Manual & Handbook Digitization',
        summary: 'Convert physical books, safety handbooks, and printed SOP binders into clean, searchable digital libraries and interactive handbooks',
        points: [
          'High-clarity digitization with instant text search across English and Indian languages',
          'Neatly organized folders, clickable tables of contents, and mobile-friendly digital guides',
        ],
      },
      {
        title: 'Course Audits, Fixes & Policy Updates',
        summary: 'Review existing digital training modules, fix broken interactions or audio timing issues, and update screens whenever company policies change',
        points: [
          'Screen-by-screen quality review covering quizzes, clickable steps, audio, and captions',
          'Clean editable master files delivered alongside ready-to-upload course packages',
        ],
      },
    ],
    idealFor: [
      'Retail, Manufacturing & Enterprise L&D Teams Scaling Store or Plant Training',
      'Compliance, Safety (HSEF) & Operations Teams Needing Trackable Courses',
      'Training Providers & Education Brands Launching Online Learning Programs',
      'Organizations Localizing English Courses Into Hindi & Regional Languages',
    ],
    platformsAndFormats: [
      'Interactive Employee Training',
      'Guided Hands-On Walkthroughs',
      'Hindi & Regional Language Courses',
      'Clear Voiceovers & Captions',
      'Completion & Quiz Score Tracking',
      'Searchable Digital Handbooks',
    ],
    metaTitle: 'LMS Course Design, E-Learning & Content Digitization Services',
    metaDescription:
      'Instructional design, interactive e-learning courses, Hindi and regional language localization, LMS delivery, and manual digitization by Hone ST Digital Solutions.',
    keywords: [
      'Interactive E-Learning Development India',
      'Instructional Design Services Ahmedabad',
      'LMS Content Digitization',
      'Vernacular E-Learning Localization',
      'Corporate LMS Training Courses',
    ],
    accent: '#0284c7',
    iconName: 'layers',
    deliverables: [
      'Course blueprint and screen-by-screen storyboard approved before production',
      'Interactive e-learning modules delivered with both editable master files and LMS-ready packages',
      'Clear English, Hindi, or regional voiceovers, synced captions, and custom visuals',
      'Guided hands-on simulations, knowledge checks, and graded end-of-course quizzes',
      'Full quality checklist confirming smooth playback, scoring, and completion tracking',
      'Searchable digital manuals or dedicated online LMS portal setup where required',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Training & Audience Review',
        detail: 'Review SOPs, presentations, or existing courses and align on learner roles and languages',
      },
      {
        step: '02',
        title: 'Course Script & Storyboard',
        detail: 'Structure crisp on-screen text, voiceover scripts, and interactive exercises for client sign-off',
      },
      {
        step: '03',
        title: 'Interactive Course Production',
        detail: 'Produce interactive screens, practice simulations, localized voiceovers, and synced captions',
      },
      {
        step: '04',
        title: 'Quality Check & LMS Handover',
        detail: 'Test every screen, verify completion and quiz tracking, and hand over both editable and ready-to-upload files',
      },
    ],
    outcomes: [
      { metric: 'Interactive', label: 'Engaging Self-Paced Courses' },
      { metric: 'Tracked', label: 'Verified Completion & Scores' },
      { metric: 'Multilingual', label: 'English & Indian Languages' },
    ],
    faqs: [
      {
        q: 'Can existing e-learning courses be updated or localized into new languages?',
        a: 'Yes. Courses can be built from scratch or updated from existing course master files to localize them into Hindi and regional languages, fix navigation or quiz bugs, refresh voiceovers, or update company policies.',
      },
      {
        q: 'Will these courses work cleanly on an existing corporate LMS?',
        a: 'Yes. Every module is packaged and tested to work seamlessly on standard corporate learning portals and web browsers so employee progress, bookmarking, and quiz scores are recorded accurately.',
      },
      {
        q: 'What if an organization only has raw PowerPoints, printed SOPs, or recorded workshops?',
        a: 'Our instructional designers convert raw slides, printed binders, or recorded workshops into bite-sized, interactive digital modules with realistic workplace scenarios and quick assessments.',
      },
      {
        q: 'Are courses available in Hindi and other Indian languages alongside English?',
        a: 'Yes. Our team specializes in vernacular training localization with natural Indian voiceovers, accurate everyday phrasing, synchronized captions, and crisp native language typography.',
      },
    ],
    relatedCaseStudySlug: 'lms-elearning-digitization',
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
    title: 'Google & AI Search Growth for a Renewable Energy Company',
    category: 'SEO, AEO & GEO',
    sector: 'Renewable Energy & Engineering',
    coverImage: '/images/digital-work/case-solar-farm.jpg',
    accent: '#0284c7',
    relatedServiceSlug: 'seo-aeo-geo',
    objective:
      'Improve organic Google rankings, answer clarity, and search visibility for an industrial renewable energy company competing for commercial B2B engineering enquiries.',
    challenge:
      'Key solar and engineering capability pages were hard to find on Google and lacked clear buyer-focused answers, making it difficult for commercial and utility clients to discover the company through search.',
    solutionSummary:
      'Hone ST Digital Solutions fixed hidden website visibility blockers, restructured commercial solar service pages around real buyer questions, and executed steady monthly search growth updates.',
    metrics: [
      { label: 'Focus', value: 'Google & AI Search Growth' },
      { label: 'Audience', value: 'Industrial B2B Buyers' },
      { label: 'Outcome', value: 'Steady Organic Enquiries' },
    ],
    deliverables: [
      'Complete website visibility and search health cleanup',
      'Commercial solar and engineering buyer-search mapping',
      'Upgraded service page titles, clear buyer answers, and clean internal links',
      'Monthly ranking checks and ongoing visibility improvements',
    ],
    outcomes: [
      'Stronger Google rankings across priority solar and engineering search terms',
      'Higher organic visits from commercial B2B decision-makers',
      'Clear, structured service pages ready for Google featured answers and AI search tools',
    ],
  },
  {
    slug: 'website-renewable-energy',
    num: '02',
    title: 'Corporate Web Platform for a Renewable Energy Company',
    category: 'Web, App & Software',
    sector: 'Renewable Energy & Engineering',
    coverImage: '/images/digital-work/case-solar-engineers.jpg',
    accent: '#e16922',
    relatedServiceSlug: 'web-app-software',
    objective:
      'Design and build a fast, trustworthy corporate website showcasing real solar installations, engineering capabilities, and simple B2B enquiry forms.',
    challenge:
      'The company needed a modern online presence that reflected the true scale of its on-ground installations cleanly across desktop and mobile phones.',
    solutionSummary:
      'We designed and launched a fast, mobile-friendly corporate website highlighting completed installations, capability credentials, and direct quote forms, backed by reliable ongoing maintenance.',
    metrics: [
      { label: 'Platform', value: 'Responsive Web Platform' },
      { label: 'Experience', value: 'Fast Mobile & Desktop Speed' },
      { label: 'Support', value: 'Ongoing AMC Care' },
    ],
    deliverables: [
      'Mobile-friendly design aligned with company brand standards',
      'Clear showcase of engineering capabilities and completed installations',
      'Fast page loading and intuitive buyer navigation',
      'Direct B2B quote forms and ongoing post-launch maintenance',
    ],
    outcomes: [
      'Stronger first impression and credibility with prospective enterprise clients',
      'Smoother enquiry submission across mobile and desktop buyers',
      'Reliable uptime and quick content updates through ongoing support',
    ],
  },
  {
    slug: 'lms-elearning-digitization',
    num: '03',
    title: 'Interactive Multilingual LMS Courses for Enterprise Workforce Training',
    category: 'LMS & Content Digitization',
    sector: 'Retail Operations & Corporate L&D',
    coverImage: '/images/digital-work/archive-digitization.jpg',
    accent: '#0284c7',
    relatedServiceSlug: 'lms-content-digitization',
    objective:
      'Convert operational SOPs, safety guidelines, and store procedures into engaging, interactive digital training modules localized for pan-India frontline teams.',
    challenge:
      'Dense text manuals and English-only slide decks were slow to absorb on the floor, while older localized modules suffered from interactive glitches, audio pronunciation gaps, and inconsistent layouts.',
    solutionSummary:
      'We redesigned the learning flow, built interactive hands-on practice simulations and knowledge checks, refined Hindi and regional voiceovers with crisp on-screen text, and verified smooth LMS completion tracking.',
    metrics: [
      { label: 'Format', value: 'Interactive E-Learning' },
      { label: 'Languages', value: 'English & Indian Languages' },
      { label: 'Delivery', value: 'LMS Tracking Verified' },
    ],
    deliverables: [
      'Clear training storyboards built around real on-floor procedures',
      'Interactive course screens, hands-on practice exercises, and graded quizzes',
      'Natural vernacular voiceovers, synced subtitles, and clean native typography',
      'Screen-by-screen quality check with LMS-ready uploads and editable master files',
    ],
    outcomes: [
      'Consistent, self-paced onboarding and safety training across distributed teams',
      'Eliminated navigation glitches, text-entry bugs, and pronunciation errors during QA',
      'Clean editable master structure making future policy updates quick and affordable',
    ],
  },
  {
    slug: 'website-consulting-training',
    num: '04',
    title: 'Multi-Vertical Web Platform & Automated Booking Flow for Consulting & Training',
    category: 'Web Software & Automation',
    sector: 'Consulting & Corporate Training',
    coverImage: '/images/centre/centre-1.png',
    accent: '#e16922',
    relatedServiceSlug: 'ai-automation',
    objective:
      'Unify business consulting, corporate training, Bhagavad Gita programs, and digital services into one seamless platform with automated batch registration and smart enquiry routing.',
    challenge:
      'Multiple visitor groups (corporate HR teams, business owners, parents, and digital buyers) needed quick self-service booking without manual back-and-forth over phone and email.',
    solutionSummary:
      'We built a dedicated dual-site experience featuring smart workshop registration popups with live upcoming dates, automatic enquiry routing by service line, live YouTube channel feeds, and focused landing pages.',
    metrics: [
      { label: 'Experience', value: 'Dedicated Dual-Site Setup' },
      { label: 'Automation', value: 'Self-Serve Batch Bookings' },
      { label: 'Routing', value: 'Instant Team Alerts' },
    ],
    deliverables: [
      'Dedicated main corporate portal and specialized digital solutions hub',
      'Interactive seat-booking popup with automatic upcoming batch dates',
      'Automated enquiry and proposal routing straight to the right team member',
      'Live YouTube channel showcase and ongoing platform care',
    ],
    outcomes: [
      'Clearer, tailored journeys for both corporate consulting visitors and digital clients',
      'Faster self-serve workshop registration with far less manual phone coordination',
      'Ready-to-scale setup prepared for WhatsApp and CRM workflow automation',
    ],
  },
];

export function getDigitalCaseStudyBySlug(slug: string): DigitalCaseStudy | undefined {
  return DIGITAL_CASE_STUDIES.find((c) => c.slug === slug);
}
