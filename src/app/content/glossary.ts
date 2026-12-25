/**
 * Plain-English definitions for people who buy software. Keep each one short,
 * accurate and free of claims about our own results. Add new terms in any
 * order: the page sorts them.
 */
export interface GlossaryTerm {
  term: string;
  definition: string;
  /** Optional internal page that explains more. */
  more?: { label: string; path: string };
}

export const GLOSSARY: GlossaryTerm[] = [
  { term: 'API', definition: 'A set of rules that lets one piece of software talk to another, for example a shop sending an order to a delivery system.', more: { label: 'Cloud and API integration', path: '/services/cloud-api-integration' } },
  { term: 'AI assistant', definition: 'Software that answers questions in everyday language, usually in a chat window or on WhatsApp. A good one hands the conversation to a person when it should.', more: { label: 'When an AI assistant should hand over', path: '/insights/when-an-ai-assistant-should-hand-over-to-a-person' } },
  { term: 'Automation', definition: 'Letting software do a repeated task, such as copying data between systems or preparing a document, so people do not have to.', more: { label: 'AI business automation', path: '/services/ai-automation' } },
  { term: 'Backend', definition: 'The part of software that users do not see: it stores data, applies the rules and answers the screens in front of them.' },
  { term: 'Backup', definition: 'A saved copy of your data, kept separately, so you can recover it if something is lost or broken.' },
  { term: 'Business intelligence', definition: 'Collecting your figures from different places and showing them in charts and tables, so decisions use current numbers.', more: { label: 'Power BI and business intelligence', path: '/services/power-bi' } },
  { term: 'Chatbot', definition: 'A program that holds a conversation in a chat window. Some follow fixed scripts, and some use AI to understand free-form questions.', more: { label: 'AI chatbots and agents', path: '/services/ai-chatbots' } },
  { term: 'CI/CD', definition: 'An automatic routine that tests new code and releases it safely, so updates reach users without manual steps.', more: { label: 'DevOps and CI/CD', path: '/services/devops' } },
  { term: 'Cloud hosting', definition: 'Running your software on rented servers owned by a provider, instead of on a computer in your office.' },
  { term: 'CRM', definition: 'Customer relationship management: software that keeps track of your customers, enquiries and sales in one place.' },
  { term: 'Custom software', definition: 'Software designed and built around how your business works, as opposed to software made for everyone.', more: { label: 'Custom software development', path: '/services/custom-software' } },
  { term: 'Dashboard', definition: 'One screen that shows your most important figures at a glance, such as sales today or orders waiting.' },
  { term: 'Database', definition: 'An organised store of information, such as customers, products and orders, that software reads and updates.' },
  { term: 'Discovery', definition: 'A short, early stage where the problem is worked out with you and a plan is written, before building starts.' },
  { term: 'ERP', definition: 'Enterprise resource planning: one system that connects areas such as finance, HR, purchasing and operations.' },
  { term: 'Frontend', definition: 'The part of software that people see and use: the screens, buttons and forms.' },
  { term: 'Integration', definition: 'Connecting two systems so data moves between them without being typed again.', more: { label: 'AI integration', path: '/services/ai-integration' } },
  { term: 'MVP', definition: 'Minimum viable product: the smallest working version of an idea that real people can try, so you learn what to build next.' },
  { term: 'Native app', definition: 'An app built specifically for one phone system, such as Android or iPhone, and installed from a store.', more: { label: 'Mobile app development', path: '/services/mobile-apps' } },
  { term: 'No-code', definition: 'Tools that let people build simple apps or automations by arranging blocks on screen instead of writing code.', more: { label: 'Custom software or no-code', path: '/insights/custom-software-vs-no-code' } },
  { term: 'Open source', definition: 'Software whose design is published, so anyone can use and often change it. Some open-source software is free to use, but running it still takes work.' },
  { term: 'Penetration test', definition: 'A planned, authorised attempt to break into your software, done by a specialist to find weaknesses before an attacker does.', more: { label: 'Application security', path: '/services/application-security' } },
  { term: 'Prototype', definition: 'A rough, clickable model of a screen or flow, made to test an idea before the real thing is built.' },
  { term: 'QA', definition: 'Quality assurance: checking that software works properly before it reaches users.', more: { label: 'QA and software testing', path: '/services/qa-testing' } },
  { term: 'Responsive design', definition: 'A page or app that rearranges itself to fit a phone, a tablet or a desktop screen.' },
  { term: 'SaaS', definition: 'Software as a service: software you rent and use online, usually for a monthly fee, instead of owning a copy.' },
  { term: 'SEO', definition: 'Search engine optimisation: making a website clear and useful so search engines can understand it and show it to the right people.' },
  { term: 'Sprint', definition: 'A fixed, short period of work, often two weeks, that ends with something you can try.' },
  { term: 'SSL certificate', definition: 'A certificate that makes the connection to a website private, shown by a padlock and "https" in the address.' },
  { term: 'UI and UX', definition: 'User interface is how software looks. User experience is how it feels to use. Good design makes the job easy for the person doing it.', more: { label: 'UI/UX design', path: '/services/ui-ux-design' } },
  { term: 'Webhook', definition: 'A message one system sends another the moment something happens, such as "a payment was received".' },
  { term: 'Workflow', definition: 'The steps a piece of work passes through, from start to finish, such as an order moving from request to delivery.' },
];
