import { SERVICE_NAMES, ServiceName } from './site';

export interface ServicePage {
  /** Last part of the address: /services/<slug>. Add new pages to sitemap.xml too. */
  slug: string;
  service: ServiceName;
  /** Search result title, 60 characters at most. */
  pageTitle: string;
  /** Search result description. */
  description: string;
  headline: string;
  intro: string;
  covers: string[];
  example?: {
    name: string;
    text: string;
    image: string;
    imageAlt: string;
    url: string;
  };
  questions: { question: string; answer: string }[];
  tools: string[];
}

/** One entry per service, so a new service cannot be listed without its page. */
const PAGES: Record<ServiceName, Omit<ServicePage, 'service'>> = {
  'AI Chatbots & AI Agents': {
    slug: 'ai-chatbots',
    pageTitle: 'AI Chatbot & AI Agent Development | 5Tan Solutions',
    description:
      'Chatbots and AI agents that answer customers, search your documents and hand over to your team when needed.',
    headline: 'AI assistants that answer customers and know when to hand over',
    intro:
      'Your team should not have to answer the same questions all day. We build assistants that reply around the clock using your own documents, and pass the conversation to a person when it matters.',
    covers: [
      'Website and in-app chat assistants for customer questions',
      'Search across your manuals, policies and knowledge base',
      'Agents that complete defined tasks, such as logging a request',
      'Handover to your staff with the conversation history',
    ],
    questions: [
      {
        question: 'Will it make up answers?',
        answer:
          'AI models can be wrong. We limit answers to your approved material, test with real questions and set up handover for the rest.',
      },
      {
        question: 'What do you need from us?',
        answer:
          'Sample questions, the documents it should rely on and someone who can judge the answers.',
      },
      {
        question: 'Can it work in Urdu as well as English?',
        answer:
          'Most current AI models handle both, but quality varies by topic and by how formal the language is. We test with real questions in the languages your customers use before anything goes live.',
      },
      {
        question: 'Can it connect to WhatsApp?',
        answer:
          "Often yes, through the WhatsApp Business platform, subject to Meta's rules and approval. We check what your account allows before designing the flow.",
      },
    ],
    tools: ['GPT', 'Claude', 'Retrieval-augmented generation (RAG)', 'LangChain'],
  },

  'AI Integration': {
    slug: 'ai-integration',
    pageTitle: 'AI Integration Services | 5Tan Solutions',
    description:
      'Add AI search, summaries, drafting and classification to the software you already use, with access and usage limits you control.',
    headline: 'Add AI to the software you already use',
    intro:
      'You may not need a new system. We connect AI models to your current application, so people get help inside the screens they already know.',
    covers: [
      'AI search across your records and documents',
      'Summaries and draft replies inside your application',
      'Sorting and routing incoming requests',
      'Access rules, usage limits and activity logs',
    ],
    questions: [
      {
        question: 'Do we have to rebuild our software?',
        answer:
          'Often not. It depends on how your system can be connected, which we check first.',
      },
      {
        question: 'What happens to our data?',
        answer:
          'That depends on the AI provider and the set-up. We explain where data would go and agree what may be sent before building.',
      },
      {
        question: 'Which AI provider will you use?',
        answer:
          'We choose by task, data sensitivity and running cost, and explain the trade-offs before building. You keep your own account with the provider where that is practical.',
      },
      {
        question: 'How do you keep usage costs under control?',
        answer:
          'We set usage limits, log requests and choose the smallest model that does the job well, so you can see and cap what the feature costs to run.',
      },
    ],
    tools: ['OpenAI API', 'Claude API', 'Embeddings'],
  },

  'AI Business Automation': {
    slug: 'ai-automation',
    pageTitle: 'AI Business Automation Services | 5Tan Solutions',
    description:
      'Automate data entry, document processing and approvals with workflows you can audit. Designed, built and supported by 5Tan.',
    headline: 'Take repetitive work off your team',
    intro:
      'Copying data between systems and chasing approvals costs hours and invites mistakes. We turn those routines into reliable workflows with a clear record of what happened.',
    covers: [
      'Reading invoices, forms and other documents into your systems',
      'Approval flows with reminders and an audit trail',
      'Connections between the tools you already use',
      'Review queues for cases a person should check',
    ],
    questions: [
      {
        question: 'Where should we start?',
        answer: 'With one frequent, rule-based task. It is easier to measure and safer to change.',
      },
      {
        question: 'Do we have to replace our software?',
        answer: 'Not usually. We first look at connecting what you have.',
      },
      {
        question: 'What if the automation gets a case wrong?',
        answer:
          'Cases the system is unsure about go to a review queue for a person, and every action is logged so mistakes can be traced and corrected.',
      },
      {
        question: 'Which tasks are not worth automating?',
        answer:
          'Rare tasks, tasks that change every time and decisions that need judgment. We tell you if a task does not justify the effort.',
      },
    ],
    tools: ['OCR', 'Natural language processing', 'Zapier', 'Make', 'Business process management'],
  },

  'Power BI & Business Intelligence': {
    slug: 'power-bi',
    pageTitle: 'Power BI Dashboard Development | 5Tan Solutions',
    description:
      'Power BI dashboards and reports that bring your data into one place, so decisions rest on current numbers.',
    headline: 'One place for the numbers you run the business on',
    intro:
      'When reports live in separate spreadsheets, people argue about which figure is right. We bring the data together and build dashboards your team can trust and read quickly.',
    covers: [
      'Combining data from your systems and files',
      'Data models and DAX measures with agreed definitions',
      'Dashboards for managers and teams',
      'Scheduled refresh and access by role',
    ],
    questions: [
      {
        question: 'Our data is messy. Can you still help?',
        answer: 'Yes, cleaning and checking it is usually the first stage. We tell you what we find.',
      },
      {
        question: 'Do we need Power BI licences?',
        answer:
          'Sharing reports generally requires Microsoft licences. We confirm what your set-up needs.',
      },
      {
        question: 'Can you use our Excel files as the data source?',
        answer:
          'Yes, Excel and CSV files are common starting points. If the files are inconsistent we suggest cleaning or restructuring them first, because a dashboard is only as reliable as its data.',
      },
      {
        question: 'Who can see the dashboards?',
        answer:
          'That depends on your Power BI licensing and set-up. We agree who needs access, and what each person may see, before building.',
      },
    ],
    tools: ['Power BI', 'SQL', 'DAX', 'ETL pipelines'],
  },

  'Custom Software Development': {
    slug: 'custom-software',
    pageTitle: 'Custom Software Development Company | 5Tan Solutions',
    description:
      'Internal tools, SaaS platforms and business systems built around how you work. Two-week sprints with a working build each cycle.',
    headline: 'Software built around how your organisation works',
    intro:
      'Off-the-shelf products often force your team into workarounds. We build systems that fit your process, and you try a working version every two weeks.',
    covers: [
      'Internal tools and admin portals',
      'SaaS products from first version onwards',
      'Business systems such as ERP and management platforms',
      'Rebuilding or extending older applications',
    ],
    example: {
      name: 'Library Management System (PLAMS)',
      text: 'A library system for catalogues, loans and memberships, with public search so readers can find books near them.',
      image: 'assets/portfolio/plams.webp',
      imageAlt: 'Screenshot of the Library Management System',
      url: 'https://plams.5tansolution.com',
    },
    questions: [
      {
        question: 'Who owns the code?',
        answer:
          'Ownership, scope, price, timeline and support terms are set out in a written agreement for your project.',
      },
      {
        question: 'How do you estimate cost?',
        answer:
          'Larger ideas can start with a fixed-price, 7-day discovery package. It ends with an effort estimate broken down by feature.',
      },
      {
        question: 'Why not use ready-made software?',
        answer:
          'Ready-made software is often the right answer. Custom software makes sense when your process is unusual, off-the-shelf tools force costly workarounds or you need to own and change the system.',
      },
      {
        question: 'Do we own the code?',
        answer:
          'Ownership is agreed in writing before work starts, as part of the project agreement. Ask for it to be spelled out, whoever you hire.',
      },
    ],
    tools: ['.NET', 'Java', 'Node.js', 'Laravel'],
  },

  'Mobile App Development': {
    slug: 'mobile-apps',
    pageTitle: 'iOS & Android App Development | 5Tan Solutions',
    description:
      'Native and cross-platform iOS and Android apps connected to your existing systems. See a working build every two weeks.',
    headline: 'iOS and Android apps that connect to your business',
    intro:
      'An app is only useful if it works with the data your business already runs on. We design, build and connect it, then support you through launch.',
    covers: [
      'Customer and staff apps for iOS and Android',
      'Cross-platform or native builds, chosen to suit the project',
      'Connections to your systems through APIs',
      'Preparing App Store and Google Play releases',
    ],
    questions: [
      {
        question: 'Native or cross-platform?',
        answer:
          'Cross-platform shares one codebase across both. Native suits heavy use of device features. We explain the trade-off for your case.',
      },
      {
        question: 'What happens after launch?',
        answer: 'We offer 30 days of support and can agree on longer maintenance.',
      },
      {
        question: 'Do I need both an Android and an iPhone app?',
        answer:
          'Not always. We look at who your customers are and which devices they use, then suggest starting with one platform or building both from a shared codebase.',
      },
      {
        question: 'Who publishes the app to the stores?',
        answer:
          'The store account should be in your name. We can guide you through setup and prepare the listing, so you keep control of the app.',
      },
    ],
    tools: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },

  'Website & E-commerce Development': {
    slug: 'websites-ecommerce',
    pageTitle: 'Website & E-commerce Development | 5Tan Solutions',
    description:
      'Fast, search-friendly company websites and online stores with payments and inventory connected.',
    headline: 'Websites and online stores that are fast and easy to find',
    intro:
      'Slow pages and disconnected stock lose enquiries and sales. We build sites that load quickly, can be read by search engines and connect to how you sell.',
    covers: [
      'Company and product websites',
      'Online stores on Shopify or WooCommerce, or custom built',
      'Payment and inventory connections',
      'Moving an existing site while keeping its page addresses working',
    ],
    questions: [
      {
        question: 'Can you improve our current site?',
        answer: 'Often, yes. We check it first and say whether fixing or rebuilding makes more sense.',
      },
      {
        question: 'Can you guarantee a Google ranking?',
        answer:
          'No. We build the technical foundations; rankings also depend on content and competition.',
      },
      {
        question: 'Do you build on Shopify or WooCommerce, or code from scratch?',
        answer:
          'It depends on your catalogue, budget and how much you want to change later. We recommend the simplest option that fits, not the most complicated one.',
      },
      {
        question: 'Will customers be able to find the site on Google?',
        answer:
          'We build pages with search engines in mind, including clear titles, fast loading and crawlable content. No one can promise a ranking, and results take time.',
      },
    ],
    tools: ['Shopify', 'WooCommerce', 'Next.js', 'Angular'],
  },

  'UI/UX Design': {
    slug: 'ui-ux-design',
    pageTitle: 'UI/UX Design Services | 5Tan Solutions',
    description:
      'User research, prototypes and design systems that make products easy to learn and pleasant to use.',
    headline: 'Products people understand the first time',
    intro:
      'Confusing screens lead to support requests and abandoned sign-ups. We study how people work, test ideas as prototypes and design interfaces before costly code is written.',
    covers: [
      'User interviews and journey mapping',
      'Wireframes and clickable prototypes',
      'Visual design for web and mobile',
      'Design systems that keep screens consistent',
    ],
    questions: [
      {
        question: 'Can we hire you for design only?',
        answer: 'Yes, if you have your own developers. We hand over organised files and notes.',
      },
      {
        question: 'Can you improve an existing product?',
        answer: 'We review it, rank the problems and redesign the ones that matter most first.',
      },
      {
        question: 'Do you design before development starts?',
        answer:
          'Yes. Screens are prototyped and reviewed with you first, so changes are cheap to make before any code is written.',
      },
      {
        question: 'Can you improve the design of an existing app or website?',
        answer:
          'Yes. We start by reviewing how people actually use it and where they get stuck, then propose focused changes rather than a full redesign.',
      },
    ],
    tools: ['Figma', 'Prototyping', 'Design systems'],
  },

  'Cloud & API Integration': {
    slug: 'cloud-api-integration',
    pageTitle: 'Cloud & API Integration Services | 5Tan Solutions',
    description:
      'Connect your systems with APIs, and move or modernise workloads on AWS, Azure or Google Cloud.',
    headline: 'Connect your systems and move to the cloud with a plan',
    intro:
      'Systems that do not talk to each other mean double entry and stale data. We connect them, and plan cloud moves in steps so you know what changes and when.',
    covers: [
      'REST and GraphQL APIs',
      'Integrations between business systems and third-party services',
      'Migration and modernisation on AWS, Azure or Google Cloud',
      'Deployment pipelines, monitoring and backups',
    ],
    questions: [
      {
        question: 'Will we have downtime?',
        answer:
          'It depends on the system. We plan releases to avoid it where possible and agree any window in advance.',
      },
      {
        question: 'Which cloud should we use?',
        answer:
          "We compare cost, your team's skills and what you already run before recommending one.",
      },
      {
        question: 'How do you connect systems that have no API?',
        answer:
          'Sometimes through file exports, scheduled imports or a small connector service. We check what each system offers before promising a design.',
      },
      {
        question: 'Where will our data be hosted?',
        answer:
          'We discuss region, cost and any legal or customer requirements with you first, then choose a cloud setup that fits them.',
      },
    ],
    tools: ['AWS', 'Azure', 'Google Cloud', 'REST', 'GraphQL'],
  },

  'DevOps & CI/CD': {
    slug: 'devops',
    pageTitle: 'DevOps & CI/CD Services | 5Tan Solutions',
    description:
      'Automated builds, tests and releases, with monitoring and backups, so that shipping an update becomes routine.',
    headline: 'Releases that feel routine',
    intro:
      'Manual deployments are slow and easy to get wrong. We automate builds, tests and releases, and set up monitoring so that problems show up early.',
    covers: [
      'Build, test and deployment pipelines',
      'Containers and repeatable environments',
      'Monitoring, logs and alerts',
      'Backups with a tested way to restore them',
    ],
    questions: [
      {
        question: 'Can you work with our existing pipeline?',
        answer: 'We review it first and improve what is there where that makes sense.',
      },
      {
        question: 'Will releases cause downtime?',
        answer:
          'It depends on the system. We plan releases to avoid it where possible and agree any window in advance.',
      },
      {
        question: 'Do we need DevOps if we are a small team?',
        answer:
          'A light setup is often enough: version control, automatic tests and a repeatable deployment. It reduces release mistakes without adding heavy process.',
      },
      {
        question: 'Can you take over a server that someone else set up?',
        answer:
          'Yes, after reviewing how it is configured and documented. We note risks and propose fixes in order of importance.',
      },
    ],
    tools: ['Docker', 'GitHub Actions', 'CI/CD pipelines', 'Monitoring'],
  },

  'Application Security': {
    slug: 'application-security',
    pageTitle: 'Application Security Services | 5Tan Solutions',
    description:
      'Security reviews of web and mobile applications, fixes for common vulnerabilities and tighter access control.',
    headline: 'Find and fix weak points before someone else does',
    intro:
      'Security problems cost less to fix when you find them first. We review how your web or mobile application handles access and data, then fix what matters most.',
    covers: [
      'Review against common OWASP risks',
      'Code and configuration review',
      'Sign-in, roles and access control',
      'Fixing the issues found and checking them again',
    ],
    questions: [
      {
        question: 'Will a review make our application secure?',
        answer:
          'No review can guarantee that. It reduces known risks and tells you what to fix first.',
      },
      {
        question: 'Is this a formal certification?',
        answer:
          'No. If you need certification against a standard, tell us which one so that we can discuss the scope.',
      },
      {
        question: 'Is this a one-time check or ongoing?',
        answer:
          'Both are possible. A one-time review finds current issues, and a regular review catches problems introduced by later changes.',
      },
      {
        question: 'Will you fix the issues you find?',
        answer:
          'We report findings with clear priorities. Fixes can be done by us or by your own developers, as you prefer.',
      },
    ],
    tools: ['OWASP Top 10', 'Code review', 'Access control review'],
  },

  'QA & Software Testing': {
    slug: 'qa-testing',
    pageTitle: 'QA & Software Testing Services | 5Tan Solutions',
    description:
      'Manual and automated testing for web and mobile applications that catches problems before your users do.',
    headline: 'Find the bugs before your users do',
    intro:
      'A broken checkout or a slow screen costs trust. We plan what to test, check it by hand and automate the checks you repeat every release.',
    covers: [
      'Test plans for web and mobile applications',
      'Manual and exploratory testing',
      'Automated regression and API tests',
      'Performance checks before busy periods',
    ],
    questions: [
      {
        question: 'Can you test software another team built?',
        answer:
          'Yes. Give us access to a test environment and describe the tasks your users depend on most.',
      },
      {
        question: 'Will testing remove every bug?',
        answer:
          'No testing can. We focus first on the places where a failure would cost you most.',
      },
      {
        question: 'When should testing start?',
        answer:
          'As early as possible. Checking requirements and early builds is cheaper than finding problems just before launch.',
      },
      {
        question: 'Do you test on real phones?',
        answer:
          'We test on a range of devices and browsers relevant to your users. The list is agreed with you based on who actually uses the product.',
      },
    ],
    tools: ['Manual testing', 'Automated regression', 'API testing', 'Performance testing'],
  },

  'Maintenance & Support': {
    slug: 'maintenance-support',
    pageTitle: 'Software Maintenance & Support | 5Tan Solutions',
    description:
      'Bug fixes, updates and small improvements that keep your software healthy, including systems built by others.',
    headline: 'Keep your software healthy after launch',
    intro:
      'Software needs care after release. We fix bugs, apply updates and make small improvements, whether we built the system or someone else did.',
    covers: [
      'Bug fixes',
      'Framework, library and security updates',
      'Monitoring and backups',
      'Small improvements as your needs change',
    ],
    questions: [
      {
        question: 'Can you take over software someone else built?',
        answer: 'We review it first, then tell you what we recommend before any work starts.',
      },
      {
        question: 'Is support included after a project?',
        answer:
          'We offer 30 days of post-launch support and can agree on longer-term maintenance.',
      },
      {
        question: 'What counts as maintenance?',
        answer:
          'Typically fixes, security updates, dependency upgrades, backups and small improvements. We agree what is included in writing.',
      },
      {
        question: 'Can you support software you did not build?',
        answer:
          'Often yes, after a review of the code and hosting. If the risks are too high, we say so before agreeing to support it.',
      },
    ],
    tools: ['Issue tracking', 'Version control', 'Monitoring'],
  },

  'Dedicated Development Teams': {
    slug: 'dedicated-teams',
    pageTitle: 'Dedicated Development Teams | 5Tan Solutions',
    description:
      'Add developers, testers or a project manager to your team, working in your tools and your sprints.',
    headline: 'Extra people who work the way your team does',
    intro:
      'When your roadmap is bigger than your team, we add developers, testers or a project manager who join your tools and your sprints.',
    covers: [
      'Developers for web, mobile and back-end work',
      'Testers to strengthen release checks',
      'Project management support',
      'Work in your repository, task board and chat',
    ],
    questions: [
      {
        question: 'How long can we work together?',
        answer: 'The period, roles and terms are agreed in writing before work starts.',
      },
      {
        question: 'Who directs the work?',
        answer:
          'We agree that at the start: your lead can set priorities, or our project manager can run delivery.',
      },
      {
        question: 'How do we know the team is right for us?',
        answer:
          'We discuss the skills and experience you need, then propose a team and agree the terms with you before work begins.',
      },
      {
        question: 'What if we need to scale the team up or down?',
        answer:
          'Changes in team size are agreed in the project terms, so both sides know how much notice is needed.',
      },
    ],
    tools: ['Jira', 'Slack', 'Git'],
  },

  'Digital Marketing & AI Ads': {
    slug: 'digital-marketing',
    pageTitle: 'Digital Marketing & AI Ads | 5Tan Solutions',
    description:
      'SEO, content and paid campaigns on Google and Meta, tracked to real enquiries and sales.',
    headline: 'Marketing measured by enquiries and sales',
    intro:
      'Clicks alone do not pay the bills. We set up tracking first, then run search, content and paid campaigns that can be judged by what they bring in.',
    covers: [
      'Search engine optimisation and content planning',
      'Google Ads and Meta Ads campaigns',
      'Conversion tracking and landing pages',
      'Regular reports in plain language',
    ],
    questions: [
      {
        question: 'Is ad spend included?',
        answer: 'Ad spend and management fees should be shown separately in your agreement.',
      },
      {
        question: 'How soon will we see results?',
        answer:
          'Ads can bring traffic quickly; search work usually takes months. We do not promise a fixed result.',
      },
      {
        question: 'How long before marketing results show?',
        answer:
          'Paid campaigns can produce visits quickly, while search and content take months. We agree what to measure before spending anything.',
      },
      {
        question: 'Who controls the advertising accounts?',
        answer:
          'The accounts should be in your name, with us given access. That way you keep your data and history if we ever stop working together.',
      },
    ],
    tools: ['Google Ads', 'Meta Ads', 'SEO'],
  },

  'IT & Digital Transformation Consulting': {
    slug: 'it-consulting',
    pageTitle: 'IT & Digital Transformation Consulting | 5Tan Solutions',
    description:
      'Technology strategy, roadmaps and change planning tied to outcomes you can measure.',
    headline: 'A technology plan tied to results you can measure',
    intro:
      'It is easy to buy tools without solving the problem. We review how you work, agree what success looks like and set out the order of changes.',
    covers: [
      'Review of current systems and processes',
      'Technology strategy and phased roadmap',
      'Cloud adoption planning',
      'Support for teams adjusting to new tools',
    ],
    questions: [
      {
        question: 'Do we have to build with you afterwards?',
        answer: 'No obligation. The plan should be usable by your team or another supplier.',
      },
      {
        question: 'How do we start?',
        answer: 'Send a short description of the problem. We reply within 24 hours.',
      },
      {
        question: 'What do we get at the end of a consulting engagement?',
        answer:
          'A written recommendation: options, trade-offs, a suggested order of work and the main risks, in plain language you can share with your team.',
      },
      {
        question: 'Do we have to hire you to build what you recommend?',
        answer:
          'No. The recommendation stands on its own, and you may build it with us, with another team or in-house.',
      },
    ],
    tools: ['Strategy workshops', 'Roadmapping', 'Cloud adoption planning'],
  },
};

export const SERVICE_PAGES: ServicePage[] = SERVICE_NAMES.map((service) => ({
  service,
  ...PAGES[service],
}));

/** The address of a service's own page. */
export function servicePagePath(service: ServiceName): string {
  return `/services/${PAGES[service].slug}`;
}
