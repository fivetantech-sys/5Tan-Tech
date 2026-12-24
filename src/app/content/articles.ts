/**
 * Articles. Facts only: no invented statistics, prices, timelines or client results.
 * Add a source for any figure. Add new articles to sitemap.xml too.
 */
export interface Article {
  /** Last part of the address: /insights/<slug>. */
  slug: string;
  /** Search result title, 60 characters at most, with the company name. */
  pageTitle: string;
  /** Search result description. */
  description: string;
  headline: string;
  /** Short answer shown before the sections. */
  summary: string;
  published: string;
  modified: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[]; after?: string }[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'questions-to-ask-before-hiring-a-software-company',
    pageTitle: 'Hiring a Software Company: 6 Questions | 5Tan Solutions',
    description:
      'A plain checklist for buyers who are not developers: what to ask a software company about scope, ownership, communication, testing and support.',
    headline: 'Questions to ask before hiring a software development company',
    summary:
      'Ask about six things: what exactly will be built, who owns it, how you will communicate, how it will be tested, what happens after launch, and who will really do the work. A good studio answers each one in plain language and in writing. Vague answers are information too.',
    published: '2026-12-24',
    modified: '2026-12-24',
    sections: [
      {
        heading: 'Why this is hard to judge',
        paragraphs: [
          'Hiring a software company is hard to judge because the thing you are buying does not exist yet. You cannot test drive it. What you can do is ask questions whose answers are easy to compare and hard to fake. This checklist is written for people who are not developers, and it works whether the studio is across the street or across the world.',
        ],
      },
      {
        heading: '1. What exactly will you build, and what will you not build?',
        paragraphs: [
          'A scope is a list of what is included and, just as important, what is excluded. Ask for it in writing before any work starts.',
        ],
        bullets: [
          'Ask for the main screens or features, listed one by one.',
          'Ask what happens when you want something that is not on the list. A fair answer is a short written change request, agreed before the work is done.',
          'Be wary of a promise to "build everything" for a fixed amount with no list.',
        ],
      },
      {
        heading: '2. Who owns the code, the design and the data?',
        paragraphs: ['Ownership should be written into the agreement, not assumed.'],
        bullets: [
          'Do you receive the full source code, or only a running system?',
          'Are any third-party components or licences involved, and who pays for them?',
          'Where will your data be stored, and can you export it if you leave?',
          'Will the hosting and domain accounts be in your name?',
        ],
        after: 'If you cannot get a clear answer to these, treat that as a reason to pause, whoever you are hiring.',
      },
      {
        heading: '3. How will we communicate?',
        paragraphs: ['Remote work succeeds or fails on communication. Ask:'],
        bullets: [
          'Who is my single point of contact?',
          'What days and hours are you available, and how much do they overlap with my time zone?',
          'How will I see progress: a demo, a test version I can click, a written update? How often?',
          'How quickly do you normally answer a question?',
        ],
        after: 'Ask for the answers as facts, such as hours and channels, not as general promises.',
      },
      {
        heading: '4. How will you test it?',
        paragraphs: [
          'Every project has bugs. What matters is whether they are found before your customers find them.',
        ],
        bullets: [
          'Who tests the software, and on which devices and browsers?',
          'Will I get a test version before launch to try myself?',
          'How are problems reported and fixed, and who decides when something is ready?',
        ],
      },
      {
        heading: '5. What happens after launch?',
        paragraphs: [
          'Software needs updates: security fixes, new versions of the tools it relies on, small changes.',
        ],
        bullets: [
          'Is there a support period after launch, and what does it cover?',
          'What would ongoing maintenance include, and how is it agreed?',
          'If something breaks at an awkward time, who do I contact?',
          'If I stop working with you, can another developer take over? Is the project documented?',
        ],
      },
      {
        heading: '6. Who will really do the work?',
        bullets: [
          'Will the people I speak to before signing be the people building it?',
          'Do you use subcontractors, and if so, are they bound by the same confidentiality terms?',
          'Can I see similar work you have done, and speak to someone you built it for?',
        ],
      },
      {
        heading: 'How to compare the answers',
        paragraphs: [
          'Put two or three studios side by side in a simple table with these six questions as rows. Look for answers that are specific and written down, willingness to say "that is not a good fit for us" or "you may not need this", and honest descriptions of risks, not only benefits.',
          'Do not pick on the lowest figure alone. A lower figure with a vague scope often costs more later, through changes and rework.',
        ],
      },
      {
        heading: 'Red flags',
        bullets: [
          'Pressure to sign quickly.',
          'Refusal to put scope, ownership or support terms in writing.',
          'No examples of real, working projects you can open and look at.',
          'Guaranteed results that no one can honestly guarantee, such as exact search rankings.',
        ],
      },
    ],
  },
];
