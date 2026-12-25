/**
 * One landing page per kind of business we build for. Every statement must be
 * backed by a project on Our Work, a service page or the studio's published way
 * of working. No invented results, prices or client quotes. Add new pages to
 * sitemap.xml too.
 */
export interface IndustryPage {
  /** Last part of the address: /industries/<slug>. */
  slug: string;
  /** Search result title, 60 characters at most. */
  pageTitle: string;
  /** Search result description, 160 characters at most. */
  description: string;
  /** Short name, used in links and breadcrumbs. */
  name: string;
  headline: string;
  intro: string;
  /** What goes wrong today, in the owner's words. */
  problems: string[];
  builds: { title: string; text: string }[];
  /** How a first project would start. */
  start: string;
  /** Questions that help the owner decide what they need. */
  questions: string[];
  /** A real project that shows this work. Internal paths start with a slash. */
  proof: { label: string; text: string; path?: string; href?: string };
  /** Service pages that fit, as slug and label. */
  services: { slug: string; label: string }[];
  /** Starts the contact form message. */
  brief: string;
  /** Insights articles that help a buyer in this industry. */
  guides: { label: string; path: string }[];
  faqs: { q: string; a: string }[];
}

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: 'library-management-software',
    pageTitle: 'Library Management Software | 5Tan Solutions',
    description:
      'Software for libraries: catalogue, shelf locations, members, loans, returns and events in one place. See PLAMS, the library system 5Tan Solutions built.',
    name: 'Libraries',
    headline: 'Library management software that replaces the registers',
    intro:
      'A library runs on a few repeated jobs: knowing what you own, where it is, who has borrowed it and when it is due back. When those live in registers or spreadsheets, only one person understands them, and a lost page is a lost record.',
    problems: [
      'Nobody is sure which books are on the shelf and which are out.',
      'Overdue loans are found by chance, not by a list.',
      'Members and memberships are tracked on paper.',
      'Readers cannot search the catalogue unless they visit.',
    ],
    builds: [
      { title: 'A searchable catalogue', text: 'Every book with its room and shelf location, so staff and readers find it fast.' },
      { title: 'Members, loans and returns', text: 'Lend and receive books, see what is overdue and keep a history for each member.' },
      { title: 'Labels you can print', text: 'Barcode and QR labels for books, so checking out is a scan.' },
      { title: 'Memberships and events', text: 'Subscriptions for members and events that people can register for.' },
      { title: 'Public search', text: 'Readers can look up books in libraries near them before they travel.' },
    ],
    start:
      'We would begin with a short walkthrough of how your library works today, then set up the catalogue with a small part of your collection so you can try it before everything is moved over.',
    questions: [
      'How many books and members do you have, roughly?',
      'Who works at the desk, and how many people need to sign in?',
      'Do you need readers to search the catalogue online?',
      'Is your library public, private or part of a school or institute?',
    ],
    proof: {
      label: 'PLAMS library management system',
      text: 'PLAMS is the library system we designed and built ourselves. It covers catalogues, shelf locations, loans, memberships, events, labels and public search, with a Windows staff app and an API.',
      path: '/work/plams-library-management',
    },
    services: [
      { slug: 'custom-software', label: 'Custom software development' },
      { slug: 'mobile-apps', label: 'Mobile app development' },
    ],
    brief: 'I would like to know more about software for our library.',
    guides: [{ label: 'Choosing library management software', path: '/insights/choosing-library-management-software' }],
    faqs: [
      {
        q: 'Can a small library use library software?',
        a: 'Yes. A small library benefits from knowing what it owns and who has borrowed it. Our guide on choosing library management software explains how to decide, including when a spreadsheet or an open-source system is enough.',
      },
      {
        q: 'Can readers search our catalogue online?',
        a: 'PLAMS includes public search, so readers can find books in libraries near them. Whether your catalogue appears there is your choice.',
      },
      {
        q: 'What happens to our existing records?',
        a: 'We start with a small part of your collection so you can try the system, then plan how to bring the rest across. We would agree this with you before moving anything.',
      },
    ],
  },
  {
    slug: 'school-management-software',
    pageTitle: 'School Management Software | 5Tan Solutions',
    description:
      'Software for schools and institutes: attendance, exams, fees and class communication in one portal. Talk to 5Tan Solutions about what your school needs.',
    name: 'Schools and institutes',
    headline: 'School software that keeps attendance, exams and fees in one place',
    intro:
      'Schools collect the same information many times: attendance in one book, fees in another, exam marks in a spreadsheet and messages to parents on a chat group. The office spends its day copying between them.',
    problems: [
      'Attendance, fees and results sit in different files.',
      'Parents ask the office for information they could see themselves.',
      'Reports take days to prepare at the end of a term.',
      'Only one person knows how the system works.',
    ],
    builds: [
      { title: 'Attendance', text: 'Mark attendance once and see it by class, student and date.' },
      { title: 'Exams and results', text: 'Enter marks and produce results and report cards without retyping.' },
      { title: 'Fees', text: 'Track what is due, what is paid and who is late.' },
      { title: 'Class communication', text: 'Send notices to a class or a parent from the same portal.' },
      { title: 'Insights for leaders', text: 'See how classes are performing, so decisions use real numbers.' },
    ],
    start:
      'We would start with one painful job, usually attendance or fees, so staff can use it within weeks. Once that works, we add the next part.',
    questions: [
      'How many students and staff would use the system?',
      'Which job takes the most time in your office today?',
      'Do parents need to log in, or only staff?',
      'Do you already have records in spreadsheets that must be kept?',
    ],
    proof: {
      label: 'School ERP Management System',
      text: 'We have built a school portal covering attendance, exams, fees and class communication, with performance insights. We can walk you through it on request.',
    },
    services: [
      { slug: 'custom-software', label: 'Custom software development' },
      { slug: 'power-bi', label: 'Power BI and dashboards' },
    ],
    brief: 'I would like a walkthrough of the School ERP Management System.',
    guides: [{ label: 'What to put in a software brief', path: '/insights/what-should-a-software-brief-include' }, { label: 'Choosing library management software', path: '/insights/choosing-library-management-software' }],
    faqs: [
      {
        q: 'Do we have to replace everything at once?',
        a: 'No. Most schools do better starting with one job, such as attendance or fees, and adding the rest after staff are comfortable.',
      },
      {
        q: 'Can parents see information themselves?',
        a: 'That is something we can include. Tell us what parents should see, and we will agree it with you before building it.',
      },
      {
        q: 'Who owns the system?',
        a: 'You do. When the project is complete, the product belongs to you.',
      },
    ],
  },
  {
    slug: 'restaurant-ordering-app',
    pageTitle: 'Restaurant Ordering App Development | 5Tan Solutions',
    description:
      'Your own food ordering app for pickup and delivery, with a staff side for orders. See the Al Raheem app on Google Play built by 5Tan Solutions.',
    name: 'Restaurants and food businesses',
    headline: 'Your own ordering app for pickup and delivery',
    intro:
      'Many food businesses take orders by phone and chat. On a busy night some get lost, customers wait on hold and the kitchen hears about an order late. A simple ordering app puts every order in one place.',
    problems: [
      'Orders arrive by phone, WhatsApp and walk-ins, and some get missed.',
      'Customers cannot see the menu with sizes and options in one place.',
      'The kitchen works from messages and notes.',
      'You do not see daily sales without adding up bills.',
    ],
    builds: [
      { title: 'A menu customers can order from', text: 'Dishes, sizes and options, with pickup or home delivery.' },
      { title: 'A staff side', text: 'Staff sign in to see new orders, the kitchen queue and daily sales.' },
      { title: 'Your brand, your app', text: 'Customers install your app instead of ordering through a platform.' },
    ],
    start:
      'We would start with the menu and the ordering flow, test it with your staff, and then publish it. You decide what to add after that, such as order tracking or re-ordering.',
    questions: [
      'Do you offer pickup, delivery or both?',
      'How many people need to see and manage orders?',
      'Do you want customers to pay in the app, or on pickup or delivery?',
      'Do you need an Android app, an iPhone app or a website?',
    ],
    proof: {
      label: 'Al Rahim Zaika House ordering app',
      text: 'An Android app for Al Raheem where customers order for pickup or home delivery, and staff sign in to manage orders, the kitchen queue and daily sales. It is published on Google Play.',
      path: '/work/al-rahim-zaika-house-ordering-app',
    },
    services: [
      { slug: 'mobile-apps', label: 'Mobile app development' },
      { slug: 'websites-ecommerce', label: 'Websites and e-commerce' },
    ],
    brief: 'I run a food business and want our own ordering app.',
    guides: [{ label: 'WhatsApp Business: app, API or AI assistant', path: '/insights/whatsapp-business-app-api-or-ai-assistant' }, { label: 'How long does it take to build an app?', path: '/insights/how-long-does-it-take-to-build-an-app' }],
    faqs: [
      {
        q: 'Why have our own app instead of using a delivery platform?',
        a: 'With your own app, your customers and their orders belong to your business. You can still use platforms alongside it. The right mix depends on your business, and we can talk it through.',
      },
      {
        q: 'Can the app run on both Android and iPhone?',
        a: 'It can. Tell us which phones your customers use, and we will suggest where to start.',
      },
      {
        q: 'Can we start with a website instead?',
        a: 'Yes. A web ordering page can be a good first step. We would explain the trade-offs of a website and an app for your case.',
      },
    ],
  },
  {
    slug: 'nonprofit-website-donations',
    pageTitle: 'Non-Profit Website With Donations | 5Tan Solutions',
    description:
      'A website that makes it easy to donate, volunteer and read about your programmes. See the Falah Foundation work by 5Tan Solutions.',
    name: 'Non-profits and foundations',
    headline: 'A website where supporters can give, buy and volunteer',
    intro:
      'Supporters want to help without calling the office. A good non-profit website explains your work clearly, loads fast on a phone and makes giving the easiest thing on the page.',
    problems: [
      'Donors cannot give online, or the process is slow and confusing.',
      'The site loads slowly on a phone.',
      'Programmes are explained in long, hard-to-scan pages.',
      'People searching for your cause do not find you.',
    ],
    builds: [
      { title: 'Online donations', text: 'A donation form that works on any phone, with a clear, always-visible donate button.' },
      { title: 'Clear programme pages', text: 'Each programme explained in plain language, with its own page.' },
      { title: 'A shop for your products', text: 'Sell items that fund your work, if that is part of your plan.' },
      { title: 'Volunteer sign-up', text: 'Let volunteers register without a phone call.' },
      { title: 'Speed and search work', text: 'Faster pages, clearer titles and descriptions, and a clean sitemap, so more people find you.' },
    ],
    start:
      'If you already have a website, we would first check how it loads and where donors drop off, then fix the biggest problems. If you are starting fresh, we would plan the pages and the donation journey first.',
    questions: [
      'Do you take donations online today, and through which service?',
      'Which programmes need their own page?',
      'Who updates the site, and how often?',
      'Do you want a shop or volunteer sign-up?',
    ],
    proof: {
      label: 'Falah Foundation website work',
      text: 'We worked on the WordPress website of Falah Foundation, which has online donations, a shop and volunteer sign-up. The work covered speed, search, security, a donate bar for phones and clearer programme pages.',
      path: '/work/falah-foundation-website',
    },
    services: [
      { slug: 'websites-ecommerce', label: 'Websites and e-commerce' },
      { slug: 'maintenance-support', label: 'Maintenance and support' },
    ],
    brief: 'We are a non-profit and need help with our website.',
    guides: [{ label: 'Questions to ask before hiring a software company', path: '/insights/questions-to-ask-before-hiring-a-software-company' }],
    faqs: [
      {
        q: 'Can you improve a website we already have?',
        a: 'Yes. The Falah Foundation work improved an existing site. We start by checking speed, search and mobile use, then fix what matters most.',
      },
      {
        q: 'Can staff update the site themselves?',
        a: 'Yes. We build or choose a way for your team to update pages, so a developer is not needed for every change.',
      },
      {
        q: 'Do you keep the site running after launch?',
        a: 'We offer maintenance and support. Tell us what you need, and we will agree it with you.',
      },
    ],
  },
  {
    slug: 'online-shop-for-artists-and-makers',
    pageTitle: 'Online Shop for Artists and Makers | 5Tan Solutions',
    description:
      'An online gallery or shop that you update yourself, with orders straight to WhatsApp. See Zehra’s Canvas, built by 5Tan Solutions.',
    name: 'Artists, makers and small shops',
    headline: 'An online gallery and shop that you can update yourself',
    intro:
      'Many makers sell through Instagram messages. Buyers cannot browse everything, and you answer the same questions again and again. Your own gallery lets people browse, ask and order, and you add new work in minutes.',
    problems: [
      'Work sells through messages, with no place to see it all.',
      'Buyers ask about size, price and availability every time.',
      'New buyers cannot find you through search.',
      'You depend on a developer to add a new piece.',
    ],
    builds: [
      { title: 'A gallery with filters', text: 'Browse by category, availability and price.' },
      { title: 'A page for each piece', text: 'With a button that starts the order on WhatsApp.' },
      { title: 'Preview tools', text: 'Show a piece at scale, such as a painting on a wall.' },
      { title: 'An admin panel', text: 'Add and edit your work yourself, behind a password.' },
      { title: 'Search-friendly pages', text: 'Pages written around what people search for, so new buyers find you.' },
    ],
    start:
      'We would start with your catalogue and the order flow, then add the pages that help you be found. You add new pieces yourself from day one.',
    questions: [
      'How many pieces do you want to show at the start?',
      'Do buyers order through WhatsApp, a payment page or both?',
      'Do you take custom orders?',
      'Which words would a buyer type into Google to find you?',
    ],
    proof: {
      label: 'Zehra’s Canvas gallery and shop',
      text: 'An online gallery for a calligraphy artist, where visitors browse paintings and order through WhatsApp, and the artist adds new work herself.',
      path: '/work/zehras-canvas-art-shop',
    },
    services: [
      { slug: 'websites-ecommerce', label: 'Websites and e-commerce' },
      { slug: 'ui-ux-design', label: 'UI/UX design' },
    ],
    brief: 'I sell my work online and want my own website or shop.',
    guides: [{ label: 'Custom software or no-code', path: '/insights/custom-software-vs-no-code' }],
    faqs: [
      {
        q: 'Do I need payments on the site?',
        a: 'Not always. Zehra’s Canvas takes orders through WhatsApp. Whether you also need a payment page depends on how your buyers prefer to pay.',
      },
      {
        q: 'Can I add new items without a developer?',
        a: 'Yes. The site has an admin panel where you add and edit your work yourself.',
      },
      {
        q: 'Will people find my shop on Google?',
        a: 'We write pages around what people search for and set up the basics for search. No one can promise a position on Google, but a shop with clear pages has a better chance than one with none.',
      },
    ],
  },
  {
    slug: 'clinic-management-software',
    pageTitle: 'Clinic Management Software | 5Tan Solutions',
    description:
      'Appointments, patient records and lab workflows connected, so clinic staff stay coordinated. Ask 5Tan Solutions for a walkthrough.',
    name: 'Clinics and healthcare',
    headline: 'Clinic software that connects appointments, records and lab work',
    intro:
      'In many clinics, appointments are in one book, patient files in another and lab results arrive on paper. Staff and doctors spend time looking for information instead of seeing patients.',
    problems: [
      'Appointments are booked in more than one place.',
      'Patient records and lab results are hard to find.',
      'Doctors and reception do not see the same information.',
      'Patients ask the same questions by phone.',
    ],
    builds: [
      { title: 'Appointment scheduling', text: 'One calendar for staff and doctors.' },
      { title: 'Patient records', text: 'A record for each patient, kept in one system.' },
      { title: 'Lab workflows', text: 'Lab requests and results connected to the patient record.' },
      { title: 'A patient assistant', text: 'An AI assistant that answers common questions, and hands over to staff when it should.' },
    ],
    start:
      'We would begin with a walkthrough of how a patient moves through your clinic, then pick the one step that causes the most delay, usually booking or records, and build that first.',
    questions: [
      'How many doctors and staff would use the system?',
      'Which step slows your clinic most today?',
      'Do you have existing records that must be moved?',
      'What rules about patient privacy apply to you?',
    ],
    proof: {
      label: 'Healthcare Management System',
      text: 'We have built a healthcare system connecting appointments, patient records and lab workflows for clinic staff and doctors. We can show it to you on request.',
    },
    services: [
      { slug: 'custom-software', label: 'Custom software development' },
      { slug: 'ai-chatbots', label: 'AI chatbots and agents' },
      { slug: 'application-security', label: 'Application security' },
    ],
    brief: 'I would like a walkthrough of the Healthcare Management System.',
    guides: [{ label: 'When an AI assistant should hand over to a person', path: '/insights/when-an-ai-assistant-should-hand-over-to-a-person' }, { label: 'What an AI assistant needs to work well', path: '/insights/what-does-an-ai-assistant-need-to-work' }],
    faqs: [
      {
        q: 'Is patient information kept private?',
        a: 'Patient data needs care. We would agree with you which rules apply to your clinic and build access controls to match, and we would not guess at this.',
      },
      {
        q: 'Should an AI assistant answer medical questions?',
        a: 'No. An assistant should handle simple, approved questions such as opening hours and booking, and pass anything medical to a person. Our article on when an AI assistant should hand over to a person explains this.',
      },
      {
        q: 'Can we start with just appointments?',
        a: 'Yes. Starting with one step is usually the safest way to begin.',
      },
    ],
  },
  {
    slug: 'erp-software-for-growing-companies',
    pageTitle: 'ERP and Operations Software | 5Tan Solutions',
    description:
      'One system for finance, HR, procurement and operations, with dashboards that show current numbers. Ask 5Tan Solutions for a walkthrough.',
    name: 'Growing companies',
    headline: 'One system for finance, HR and operations',
    intro:
      'As a company grows, finance runs on one tool, HR on another and operations on spreadsheets. Reports need people to copy numbers between them, and nobody trusts the totals.',
    problems: [
      'Each team keeps its own spreadsheet.',
      'Reports are late because numbers are copied by hand.',
      'Approvals travel by email and get lost.',
      'Leaders cannot see the current position at a glance.',
    ],
    builds: [
      { title: 'A connected system', text: 'Finance, HR, procurement and operations in one place, with role-based access.' },
      { title: 'Dashboards', text: 'Current numbers on screens that managers can read, using Power BI where it fits.' },
      { title: 'Automation', text: 'Data entry, documents and approvals handled by the system instead of by hand.' },
    ],
    start:
      'We would start with a workflow review of the job that wastes the most time, and show you what could change before you commit to a larger system. Our Workflow Rescue Sprint takes about five working days.',
    questions: [
      'Which reports take the longest to prepare?',
      'How many people in each team would use the system?',
      'Which tools do you use today?',
      'Which approvals get stuck most often?',
    ],
    proof: {
      label: '5Tan ERP Suite',
      text: 'We have built an ERP covering finance, HR, procurement and operations, with role-based dashboards and real-time reporting. We can walk you through it on request.',
    },
    services: [
      { slug: 'ai-automation', label: 'AI business automation' },
      { slug: 'power-bi', label: 'Power BI and business intelligence' },
      { slug: 'custom-software', label: 'Custom software development' },
    ],
    brief: 'I would like a walkthrough of the 5Tan ERP Suite.',
    guides: [{ label: 'When a spreadsheet stops being enough', path: '/insights/when-a-spreadsheet-stops-being-enough' }, { label: 'Custom or ready-made software', path: '/insights/custom-vs-ready-made-software' }],
    faqs: [
      {
        q: 'Do we need an ERP, or just better spreadsheets?',
        a: 'Sometimes better spreadsheets are enough. Our article on when a spreadsheet stops being enough lists the signs. We will say so if a lighter option suits you.',
      },
      {
        q: 'How do we start without a big commitment?',
        a: 'Our starter packages are small and defined: a workflow review, an AI assistant pilot and a seven-day discovery package.',
      },
      {
        q: 'Can you connect to the tools we already use?',
        a: 'Often yes, through integrations. We would check your tools during the first review.',
      },
    ],
  },
];
