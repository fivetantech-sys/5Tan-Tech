/**
 * Case studies. Every statement here must be something we can show: on the live
 * project, in its own documentation or in a dated measurement. No invented
 * results, client quotes or numbers. Ask the owner before adding a claim.
 */
export interface CaseStudy {
  /** Last part of the address: /work/<slug>. Add new pages to sitemap.xml too. */
  slug: string;
  name: string;
  /** Search result title, 60 characters at most. */
  pageTitle: string;
  /** Search result description. */
  description: string;
  /** Plain label of the kind of work, so clients are not confused with our own products. */
  kind: string;
  headline: string;
  summary: string;
  brief: string;
  built: string[];
  /** Dated facts we measured or can check on the live project. */
  checked?: string[];
  tech: string[];
  image: { src: string; width: number; height: number; alt: string };
  link: { url: string; label: string };
  /** Message that starts the contact form. */
  enquiry: string;
  /** Client projects stay false until the client has agreed in writing to a case study. */
  live: boolean;
}

const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'plams-library-management',
    name: 'PLAMS library management system',
    pageTitle: 'PLAMS Library Management System | 5Tan Solutions',
    description:
      'How 5Tan built PLAMS, a library system for catalogues, shelf locations, loans, memberships and events, with public search for readers.',
    kind: 'Our own product',
    headline: 'PLAMS: a library system for catalogues, loans and members',
    summary:
      'PLAMS (Physical Library Assets Management System) is a product we designed and built ourselves, so libraries can run their day-to-day work from one place.',
    brief:
      'Many libraries keep books, members and loans in registers or spreadsheets. We wanted one system where a library can see what it owns, where each book is, who has borrowed it and when it is due back.',
    built: [
      'A searchable catalogue of physical books, with room and shelf locations',
      'Members, lending and returns, with overdue and history views',
      'Public and private libraries, with owners, librarians and roles',
      'Membership subscriptions and library events with registration',
      'Barcode and QR labels for books',
      'Public search, so readers can find books in libraries near them',
      'A Windows staff app and a JSON API for connected apps',
    ],
    tech: ['Laravel', 'MySQL', 'REST API', 'Windows app'],
    image: {
      src: 'assets/portfolio/plams.webp',
      width: 900,
      height: 416,
      alt: 'The PLAMS library management website on a laptop screen',
    },
    link: { url: 'https://plams.5tansolution.com', label: 'Open PLAMS' },
    enquiry: 'I run a library and would like a walkthrough of PLAMS.',
    live: true,
  },
  {
    slug: 'zehras-canvas-art-shop',
    name: "Zehra's Canvas",
    pageTitle: "Zehra's Canvas Art Gallery and Shop | 5Tan Solutions",
    description:
      "How 5Tan built an online gallery and WhatsApp shop for a calligraphy artist, with filters, a wall preview and an admin panel.",
    kind: 'Client project',
    headline: "Zehra's Canvas: an online gallery and shop for an artist",
    summary:
      'An online gallery for a calligraphy artist, where visitors browse paintings and order through WhatsApp, and the artist adds new work herself.',
    brief:
      'The artist needed a place to show her paintings, take orders and custom requests, and add new pieces without a developer.',
    built: [
      'A gallery that can be filtered by category, availability and price',
      'A page for each painting with a WhatsApp buy button',
      'A preview that shows a painting at scale on a wall',
      'A studio page for the artist, custom orders and contact',
      'Pages written around what people search for, to help the artist be found',
      'Tracking of WhatsApp enquiries from the site',
      'A password-protected admin panel for adding and editing paintings',
    ],
    tech: ['PHP 8', 'SQLite', 'Admin panel', 'SEO'],
    image: {
      src: 'assets/portfolio/zehras-canvas.webp',
      width: 900,
      height: 416,
      alt: "The Zehra's Canvas gallery website",
    },
    link: { url: 'https://zehrascanvas.5tansolution.com', label: "Visit Zehra's Canvas" },
    enquiry: 'I would like an online gallery or shop like Zehra’s Canvas.',
    live: true,
  },
  {
    slug: 'falah-foundation-website',
    name: 'Falah Foundation',
    pageTitle: 'Falah Foundation Website Work | 5Tan Solutions',
    description:
      'How 5Tan improved the website of a Lahore foundation for children with special needs: speed, search, security, donations and mobile use.',
    kind: 'Client project',
    headline: 'Falah Foundation: a faster, clearer site for a Lahore non-profit',
    summary:
      'Falah Foundation has supported children with special needs in Lahore since 2009. We worked on its WordPress website, which has online donations, a shop and volunteer sign-up.',
    brief:
      'The foundation needed a website that loads quickly, explains its programmes clearly, is found in search and makes it easy to donate, including on a phone.',
    built: [
      'Programme pages and a clearer four-programme structure',
      'Search work: page titles and descriptions, share images, organisation data, a cleaner sitemap',
      'Page caching, security headers and updated plugins',
      'A donate bar that stays visible on phones and a WhatsApp button',
      'Clearer success and error messages on the contact form',
      'Descriptive image text on the site’s media, for accessibility and search',
    ],
    checked: [
      'Home page response time on cached visits measured at about 0.5 seconds, down from about 1.7 to 2.3 seconds (our measurement, 21 November 2026).',
    ],
    tech: ['WordPress', 'Elementor', 'GiveWP', 'WooCommerce', 'LiteSpeed Cache'],
    image: {
      src: 'assets/portfolio/falah-foundation.webp',
      width: 900,
      height: 416,
      alt: 'The Falah Foundation website',
    },
    link: { url: 'https://www.falahfoundation.org.pk/', label: 'Visit Falah Foundation' },
    enquiry: 'I would like help improving our organisation’s website, like the Falah Foundation work.',
    live: true,
  },
  {
    slug: 'al-rahim-zaika-house-ordering-app',
    name: 'Al Rahim Zaika House',
    pageTitle: 'Al Rahim Zaika House Ordering App | 5Tan Solutions',
    description:
      'How 5Tan built an Android food ordering app on Google Play for pickup and home delivery, with a staff side for orders.',
    kind: 'Client project',
    headline: 'Al Rahim Zaika House: a food ordering app for pickup and delivery',
    summary:
      'An Android app for Al Raheem, where customers order biryani, pulao and more, and staff sign in to manage the orders.',
    brief:
      'The business wanted its own app, where customers choose their food for pickup or delivery and the team sees every order in one place.',
    built: [
      'Menu and ordering for pickup or home delivery',
      'Staff sign-in to manage orders, the kitchen queue and daily sales',
      'Published on Google Play',
    ],
    tech: ['Android', 'Google Play', 'Food ordering', 'Delivery'],
    image: {
      src: 'assets/portfolio/al-rahim-zaika-house.webp',
      width: 900,
      height: 416,
      alt: 'The Al Rahim Zaika House ordering app',
    },
    link: {
      url: 'https://play.google.com/store/apps/details?id=com.alrahimzaikahouse',
      label: 'Get it on Google Play',
    },
    enquiry: 'I run a food business and want our own ordering app like Al Raheem’s.',
    live: true,
  },
  {
    slug: 'ms-trade-hub-lighting-website',
    name: 'MS Trade Hub',
    pageTitle: 'MS Trade Hub Lighting Website | 5Tan Solutions',
    description:
      'How 5Tan built the website and sales admin for a Pakistani architectural lighting and smart-home importer: products, enquiries, quotations and invoices.',
    kind: 'Client project',
    headline: 'MS Trade Hub: a lighting catalogue with a sales admin behind it',
    summary:
      'A website for an importer and wholesaler of architectural lighting and smart-home products in Pakistan, with an admin portal where the team handles enquiries, quotations and invoices.',
    brief:
      'The business wanted a premium public website for homes, workplaces and commercial spaces, and one place behind it to manage products and turn enquiries into quotations. Its own brand had to stand alone, so no third-party brand names appear anywhere on the site.',
    built: [
      'A public website with collections, spaces, a product catalogue and enquiry forms, live since 11 December 2026',
      '291 products in 10 categories at launch, shown without prices: each shows “Request price” until the client approves a price',
      'Catalogues read online as page pictures instead of downloadable files',
      'An admin portal for quotations, invoices, part payments, clients, coupons and discounts',
      'Screens in the admin portal to edit the homepage, page texts, logo and settings',
      'Two-factor sign-in, password reset and checks on files that customers upload',
      'Search-engine files and structured data, and a WhatsApp and phone quote option on every page',
    ],
    tech: ['Laravel', 'Vue 3', 'TypeScript', 'Inertia', 'Tailwind CSS'],
    image: {
      src: 'assets/portfolio/ms-trade-hub.webp',
      width: 900,
      height: 416,
      alt: 'The MS Trade Hub homepage showing a lit living room',
    },
    link: { url: 'https://mstradehub.com', label: 'Visit MS Trade Hub' },
    enquiry: 'I sell products to businesses and want a website with a quotation system like MS Trade Hub.',
    live: true,
  },
  {
    slug: 'wee-wonders-children-learning-website',
    name: 'Wee Wonders',
    pageTitle: 'Wee Wonders Learning Website for Kids | 5Tan Solutions',
    description:
      'How 5Tan built Wee Wonders, a website of stories, books, games and parent guides that help children aged 3 to 7 grow kind, humble and curious.',
    kind: 'Built by 5Tan',
    headline: 'Wee Wonders: stories, books and games for kind, curious children',
    summary:
      'A children’s website for ages 3 to 7, built around Pip, a mouse with a red scarf, with videos, books, games and guides for parents and teachers.',
    brief:
      'The aim was to help parents and schools raise gentle, kind children, with a site that is playful for children and calm for grown-ups, and safe by design.',
    built: [
      'Videos grouped by value, such as kindness, respect and bravery, with a player that loads only when pressed',
      'Books, with an Amazon buy button that shows only once a book is live',
      'Games: jigsaw, memory match, maze, patterns, hide-and-seek and tic-tac-toe',
      'Learn pages on flags, animal facts and plants',
      'Articles and printables for parents and teachers, and a weekly lesson',
      'A bedtime mode with soft colours',
      'An admin panel to add videos, books, articles and lessons',
      'No account needed, and no advertising or tracking added by us; the family-accounts feature is switched off on the live site',
    ],
    tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'Admin panel'],
    image: {
      src: 'assets/portfolio/wee-wonders.webp',
      width: 900,
      height: 416,
      alt: 'The Wee Wonders homepage with Pip the mouse',
    },
    link: { url: 'https://weewonders.5tansolution.com', label: 'Visit Wee Wonders' },
    enquiry: 'I would like a website for children or families like Wee Wonders.',
    live: true,
  },
];

/** Only the published case studies get a page, a link and a sitemap entry. */
export const CASE_STUDIES: CaseStudy[] = ALL_CASE_STUDIES.filter((study) => study.live);

export function caseStudyPath(projectTitle: string): string | undefined {
  const slugs: Record<string, string> = {
    'Library Management System (PLAMS)': 'plams-library-management',
    "Zehra's Canvas": 'zehras-canvas-art-shop',
    'Falah Foundation': 'falah-foundation-website',
    'Al Rahim Zaika House': 'al-rahim-zaika-house-ordering-app',
    'MS Trade Hub': 'ms-trade-hub-lighting-website',
    'Wee Wonders': 'wee-wonders-children-learning-website',
  };
  const slug = slugs[projectTitle];
  return slug && CASE_STUDIES.some((study) => study.slug === slug) ? `/work/${slug}` : undefined;
}
