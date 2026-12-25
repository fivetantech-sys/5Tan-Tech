/**
 * Search titles and descriptions for the routes only, so the main bundle does not
 * carry whole pages of text. A test checks these match industry-pages.ts.
 */
export interface PageMeta {
  slug: string;
  pageTitle: string;
  description: string;
}

export const INDUSTRY_META: PageMeta[] = [
  { slug: 'library-management-software', pageTitle: 'Library Management Software | 5Tan Solutions', description: 'Software for libraries: catalogue, shelf locations, members, loans, returns and events in one place. See PLAMS, the library system 5Tan Solutions built.' },
  { slug: 'school-management-software', pageTitle: 'School Management Software | 5Tan Solutions', description: 'Software for schools and institutes: attendance, exams, fees and class communication in one portal. Talk to 5Tan Solutions about what your school needs.' },
  { slug: 'restaurant-ordering-app', pageTitle: 'Restaurant Ordering App Development | 5Tan Solutions', description: 'Your own food ordering app for pickup and delivery, with a staff side for orders. See the Al Raheem app on Google Play built by 5Tan Solutions.' },
  { slug: 'nonprofit-website-donations', pageTitle: 'Non-Profit Website With Donations | 5Tan Solutions', description: 'A website that makes it easy to donate, volunteer and read about your programmes. See the Falah Foundation work by 5Tan Solutions.' },
  { slug: 'online-shop-for-artists-and-makers', pageTitle: 'Online Shop for Artists and Makers | 5Tan Solutions', description: 'An online gallery or shop that you update yourself, with orders straight to WhatsApp. See Zehra’s Canvas, built by 5Tan Solutions.' },
  { slug: 'clinic-management-software', pageTitle: 'Clinic Management Software | 5Tan Solutions', description: 'Appointments, patient records and lab workflows connected, so clinic staff stay coordinated. Ask 5Tan Solutions for a walkthrough.' },
  { slug: 'erp-software-for-growing-companies', pageTitle: 'ERP and Operations Software | 5Tan Solutions', description: 'One system for finance, HR, procurement and operations, with dashboards that show current numbers. Ask 5Tan Solutions for a walkthrough.' },
];
