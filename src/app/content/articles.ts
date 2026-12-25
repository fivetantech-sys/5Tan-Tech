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
  /** Short name for the breadcrumb. */
  shortTitle: string;
  /** Sentence shown after the list of case studies. */
  closing: string;
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    table?: { head: string[]; rows: string[][] };
    after?: string;
  }[];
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
    shortTitle: 'Hiring a software company',
    closing: 'If you are comparing studios, you are welcome to send us your list of questions.',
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
  {
    slug: 'custom-vs-ready-made-software',
    pageTitle: 'Custom vs Ready-Made Software Guide | 5Tan Solutions',
    description:
      'Should you buy off-the-shelf software or build your own? A plain guide to the trade-offs, with a checklist to decide for your business.',
    headline: 'Custom software vs ready-made software: how to choose',
    summary:
      'Choose ready-made software when your process is ordinary and a good product already does 80 to 90 percent of what you need. Choose custom software when your process is what makes your business different, when workarounds are costing real time, or when you need to own and change the system. Many businesses end up with a mix.',
    published: '2026-12-24',
    modified: '2026-12-24',
    shortTitle: 'Custom vs ready-made software',
    closing: 'If you are deciding between a package and a custom build, tell us what you are trying to do and we will give you an honest view.',
    sections: [
      {
        heading: 'What "ready-made" and "custom" mean',
        bullets: [
          'Ready-made (off the shelf): a product many companies use, usually paid for by subscription or licence. You adapt your work to it, within its settings.',
          'Custom: software built for your way of working. You decide the features and, if the agreement says so, you own the result.',
          'In between: configurable platforms and low-code tools, where much is set up rather than programmed. These are often a good first step.',
        ],
      },
      {
        heading: 'When ready-made is the better choice',
        bullets: [
          'The job is common: accounting, payroll, email marketing, online shop basics, customer support.',
          'A product exists that fits most of your needs, and the rest can be handled by a small change in how you work.',
          'You need to be running quickly, and you are comfortable with the vendor\'s pace of change.',
          'You do not want to maintain software yourself or pay someone to.',
        ],
      },
      {
        heading: 'When custom is worth considering',
        bullets: [
          'Your process is unusual, and forcing it into a standard product causes errors or extra steps every day.',
          'Workarounds are piling up: spreadsheets feeding other spreadsheets, copying data between tools, messages used as a database.',
          'You need things the market does not offer, such as a specific mix of systems, a customer-facing feature or a rule only your business has.',
          'You want control over your data, the roadmap and the cost over many years, rather than renting a product whose price and features change.',
          'The software is part of what you sell.',
        ],
      },
      {
        heading: 'The costs people forget',
        table: {
          head: ['', 'Ready-made', 'Custom'],
          rows: [
            ['Start', 'Quick to begin', 'Needs scoping and building first'],
            ['Ongoing', 'Subscription or licence; the price can change', 'Hosting, maintenance and updates you arrange'],
            ['Fit', 'Fits the average business', 'Fits yours, if the scope was right'],
            ['Changes', 'Wait for the vendor, or use settings', 'You decide, but changes need work'],
            ['Risk', 'The vendor changes or closes a product', 'Poor scope or a weak build costs money to fix'],
            ['Exit', 'Export tools vary', 'Depends on who owns the code and data'],
          ],
        },
        after: 'Neither column wins in general. The table shows what to ask in each case.',
      },
      {
        heading: 'A simple way to decide',
        paragraphs: ['Answer these five questions honestly:'],
        bullets: [
          'Does a ready-made product cover most of what I do today?',
          'How much time per week do we lose to workarounds, and who loses it?',
          'Do I need to own the code or data, or is renting acceptable?',
          'Can we describe, in writing, what the software must do?',
          'Do we have the budget to maintain it after launch?',
        ],
        after: 'If the answer to the first is yes, start with ready-made. If the next three point to real, repeated costs and you can describe the need clearly, a custom build deserves a proper quote. If you cannot describe the need, start with a short scoping exercise before anything else.',
      },
      {
        heading: 'Do not forget a middle path',
        paragraphs: [
          'Try the ready-made product first for a few weeks and write down exactly where it fails. That list becomes the specification for a small custom add-on or integration, which is far cheaper and safer than a full custom system.',
        ],
      },
    ],
  },
  {
    slug: 'when-a-spreadsheet-stops-being-enough',
    pageTitle: 'When a Spreadsheet Stops Being Enough | 5Tan Solutions',
    description:
      'Seven signs your business has outgrown its spreadsheets, what to try first, and what moving to a simple web app involves.',
    headline: 'When a spreadsheet stops being enough',
    summary:
      'A spreadsheet is enough until several people need to change the same data at once, until mistakes become expensive, or until you need rules, permissions or reports the sheet cannot enforce. Before building anything, try to tidy and protect what you have. If the same problems keep returning, a small web application made for your process is usually the next step.',
    published: '2026-12-24',
    modified: '2026-12-24',
    shortTitle: 'Spreadsheet to web app',
    closing: 'If your spreadsheets are the part of the business you worry about, tell us how they are used and we will give you an honest view.',
    sections: [
      {
        heading: 'Why spreadsheets are so popular, and where they strain',
        paragraphs: [
          'Spreadsheets are one of the best tools ever made for small businesses. They are fast, flexible and familiar. But a spreadsheet that started as a simple list can slowly become the place where the whole business lives, and then its limits start to cost money.',
        ],
      },
      {
        heading: 'Seven signs you have outgrown your spreadsheet',
        bullets: [
          'More than one version exists. Files named "final", "final2" and "latest" are circulating, and nobody is sure which is correct.',
          'People overwrite each other. Two people edit at once, or one person keeps the only copy.',
          'The same data is typed in several places. An order is written in a sheet, then again in an invoice, then again in a message.',
          'Mistakes reach customers: wrong prices, double bookings, missed follow-ups or stock that is not really in stock.',
          'Only one person understands it. The sheet is full of formulas and colours that make sense to its author alone.',
          'Everyone can see and change everything. You cannot show a staff member only their own orders, and you cannot tell who changed what.',
          'You cannot get a reliable answer quickly. Simple questions such as "which customers have not paid?" take an hour of filtering and checking.',
        ],
        after: 'One or two of these is normal. If you recognise four or more, the spreadsheet is probably costing more than it saves.',
      },
      {
        heading: 'What to try before building anything',
        paragraphs: ['Software is not always the answer. Often you can get a lot further with a few habits:'],
        bullets: [
          'Keep one master file in a shared online sheet, and stop emailing copies.',
          'Use one row per item and one column per fact, with no merged cells, so the data can be filtered and counted.',
          'Use dropdown lists and data validation so entries are consistent.',
          'Protect formulas and give people the least access they need.',
          'Keep a short written note of what each sheet is for and who looks after it.',
        ],
        after: 'These steps are free, and they make any later move to software much easier, because clean data transfers cleanly.',
      },
      {
        heading: 'What a web application adds',
        paragraphs: ['A simple web application built around your process can give you things a sheet struggles with:'],
        bullets: [
          'One place for the data, so everyone sees the same current information.',
          'Rules that prevent common mistakes, such as stopping a double booking or requiring a field before saving.',
          'Roles and permissions, so each person sees and changes only what they should.',
          'A history of who changed what and when.',
          'Reports and search that show what you need without manual filtering.',
          'Access from phones, and for customers or partners where that is useful, without sharing the whole file.',
        ],
      },
      {
        heading: 'What it does not fix',
        paragraphs: [
          'A new system does not repair a confused process. If nobody agrees how an order should move from enquiry to payment, software will only make the confusion faster. Agree the steps on paper first.',
          'Also expect the move to take effort: your existing data has to be cleaned and imported, and people have to learn the new way of working.',
        ],
      },
      {
        heading: 'How the move usually goes',
        bullets: [
          'Write down the process, step by step, including the exceptions.',
          'Clean the data you already have.',
          'Start small: build the part that hurts most, not everything at once.',
          'Run both side by side briefly, then switch.',
          'Review after a few weeks and adjust.',
        ],
        after: 'Ask whoever builds it to agree the scope in writing, to confirm that you will own the code and data, and to show you a working version early.',
      },
      {
        heading: 'A real example',
        paragraphs: [
          'PLAMS, a library management system we built ourselves, started from a common situation: many libraries keep their books, members and loans in registers or spreadsheets. In PLAMS that information lives in one place, with a catalogue, shelf locations, lending and returns, members and roles.',
        ],
      },
    ],
  },
  {
    slug: 'whatsapp-business-app-api-or-ai-assistant',
    pageTitle: 'WhatsApp Business: App, API or AI Assistant | 5Tan Solutions',
    description:
      'The WhatsApp Business app, the WhatsApp API and a custom AI assistant compared: what each does, where each stops, and how to choose.',
    headline: 'WhatsApp Business: app, API or AI assistant?',
    summary:
      'Stay on the Business app while a few people can answer every message by hand. Move to the API when you need several people, your own systems or automatic messages on one number. Add an AI assistant when many questions repeat and the answers already exist in your policies, prices or order records. Each step builds on the one before, so you do not have to jump to the last.',
    published: '2026-12-25',
    modified: '2026-12-25',
    shortTitle: 'WhatsApp: app, API or AI',
    closing: 'If customers reach you on WhatsApp and you are unsure which step fits, tell us how the messages flow today and we will give you an honest view.',
    sections: [
      {
        heading: 'Three options, one ladder',
        paragraphs: [
          'For many businesses, WhatsApp is where customers already are. They ask about prices, send orders and chase deliveries there. As the messages pile up, three options come up again and again: keep using the WhatsApp Business app, move to the WhatsApp API, or add an AI assistant. They solve different problems, and the cheapest one that does the job is usually the right one.',
        ],
      },
      {
        heading: 'The three options side by side',
        table: {
          head: ['Option', 'What it is', 'Good for', 'Where it stops'],
          rows: [
            ['WhatsApp Business app', 'A free app made for small businesses, run from a phone', 'A small team that answers by hand: quick replies, labels, a product catalogue', 'Little automation, and it is hard to connect to your own systems'],
            ['WhatsApp Business API', 'A way for software to send and receive WhatsApp messages, through Meta or an approved provider', 'Several agents on one number, order updates, links to your systems', 'It is a channel, not a brain: someone or something still has to write the replies'],
            ['AI assistant on the API', 'Software that answers common questions and hands over to a person', 'Repeated questions with clear answers, out-of-hours replies', 'Only as good as the material it is given, and it needs a person for anything unusual'],
          ],
        },
      },
      {
        heading: 'Level 1: the WhatsApp Business app',
        paragraphs: [
          'If a handful of people answer every message and you get a manageable number a day, the app is usually enough. Set up a business profile, add quick replies for the questions you answer all day, use labels to track who is waiting for what, and list your products in the catalogue.',
          'It costs nothing to start, and you learn which questions come up most. That list becomes the most valuable thing you have if you automate later.',
        ],
      },
      {
        heading: 'Level 2: the WhatsApp API',
        paragraphs: [
          'The API lets software use WhatsApp. Through Meta or an approved provider, your own systems can send and receive messages, several people can share one number, and customers can get automatic updates such as an order confirmation. Two rules are worth knowing before you commit:',
        ],
        bullets: [
          'The 24-hour window. When a customer messages you, you can reply freely for the next 24 hours. After that, you can only start a conversation with a message template that WhatsApp has approved in advance.',
          'Costs and rules change. Meta and the provider you choose may charge for some kinds of messages, and the pricing has changed more than once. Check Meta\'s current pricing page rather than trusting an old article, including this one.',
        ],
        after: 'The API alone does not answer anyone. It is the pipe. People or software still have to decide what to say.',
      },
      {
        heading: 'Level 3: an AI assistant',
        paragraphs: [
          'An assistant sits on top of the API and replies to common questions: opening hours, delivery areas, order status, how a product works. A good one is built around four rules:',
        ],
        bullets: [
          'It answers from material you approve, such as your policies, price list and order records, not from guesses.',
          'It says so when it does not know, instead of inventing an answer.',
          'It hands over to a person with the full conversation, so the customer does not repeat themselves.',
          'You can read what it said, so you can fix gaps and spot patterns.',
        ],
        after: 'One point is worth checking before you plan anything. Since January 2026, Meta\'s terms for the business platform have not allowed general-purpose AI chatbots, the kind that talk about anything. An assistant that handles your own customer support, orders and bookings is the kind the platform is built for. Rules like this can change, so read Meta\'s current terms.',
      },
      {
        heading: 'How to choose',
        paragraphs: ['Ask yourself these questions in order:'],
        bullets: [
          'Can the people we have answer everything by hand without customers waiting too long? If yes, stay on the app.',
          'Do we need several agents, our own systems or automatic updates? If yes, look at the API.',
          'Are most messages the same twenty questions with answers we already know? If yes, an assistant is worth a pilot.',
          'Are most messages unusual, emotional or high-value? Then keep people in front, and use software only to help them.',
        ],
      },
      {
        heading: 'What to ask anyone who offers you a WhatsApp assistant',
        bullets: [
          'Where do its answers come from, and can I see that material?',
          'What happens when it is not sure?',
          'Who can read the conversations, and where are they stored?',
          'What will I pay Meta and the provider each month, and what does the provider charge on top?',
          'If I change provider later, do I keep my number, my history and my set-up?',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'WhatsApp automation is a ladder with three steps, not a single product. Most businesses should climb only as far as their message volume and the repetition of their questions justify. A small pilot on one use case will tell you more than any comparison article.',
        ],
      },
    ],
  },
  {
    slug: 'choosing-library-management-software',
    pageTitle: 'Choosing Library Management Software | 5Tan Solutions',
    description:
      'How a small library can choose software: what to list first, how spreadsheets, open-source systems like Koha and hosted systems compare, and what to ask.',
    headline: 'Choosing library management software',
    summary:
      'List what your library actually does every day, then choose the simplest option that covers it and that the people you have can run. A spreadsheet works for a very small collection with one careful person. An open-source system such as Koha is free to use and widely used, but someone has to install, host and update it. A hosted system, where a provider runs the software for you, takes that work away in exchange for an ongoing arrangement. Pick based on the people who will run it, not the longest feature list.',
    published: '2026-12-25',
    modified: '2026-12-25',
    shortTitle: 'Choosing library software',
    closing: 'If you run a library and want to see how PLAMS handles your day-to-day work, ask for a walkthrough.',
    sections: [
      {
        heading: 'Why this decision is mostly about people',
        paragraphs: [
          'A library that keeps its books, members and loans in registers or spreadsheets will sooner or later ask whether it needs proper software. The honest answer depends less on features than on who will run the system and how big the library is. This guide helps you decide before you spend time or money.',
        ],
      },
      {
        heading: 'Start with a list of what you do',
        paragraphs: ['Before comparing anything, write down the jobs the system must do. Most libraries need some of these:'],
        bullets: [
          'Record every book once, with its title, author and where it sits on the shelf.',
          'Lend and return books, and show who has what.',
          'Keep member records.',
          'See what is overdue and who to remind.',
          'Search the catalogue, for staff and sometimes for readers.',
          'Print barcode or QR labels for books.',
          'Report what the library owns and how it is used.',
        ],
        after: 'Mark each as "must have" or "nice to have". A short, honest list protects you from paying for features you will never use.',
      },
      {
        heading: 'Your options side by side',
        table: {
          head: ['Option', 'Good for', 'Watch for'],
          rows: [
            ['Spreadsheet', 'A small collection, one careful person, no need to track loans closely', 'Duplicate and inconsistent records, hard to track who has which book, no overdue list, easy to overwrite'],
            ['Open-source system, such as Koha', 'Libraries with technical help that want a free, widely used system that follows library standards such as MARC 21', 'Someone must install, host and update it, and set-up takes time to learn'],
            ['Hosted library system', 'Libraries without technical staff that want the provider to run the software', 'An ongoing arrangement, so check what you pay over time and whether you can export your data'],
            ['Custom-built system', 'Unusual rules that nothing else fits', 'The most effort, and it needs a team to keep it running'],
          ],
        },
      },
      {
        heading: 'Questions that matter more than features',
        bullets: [
          'Who will run it day to day, and who fixes it when something breaks?',
          'Can I export all my records in a standard format if I change my mind?',
          'Does it fit how members really borrow: cards, barcodes, phones, paper?',
          'How do I move my existing records in, and who cleans them first?',
          'What will it cost over three years, counting staff time as well as money?',
          'Does it need the internet all the time, and what happens when the connection drops?',
        ],
      },
      {
        heading: 'Moving off registers and spreadsheets',
        paragraphs: ['Whatever you choose, the move goes better if you prepare:'],
        bullets: [
          'Give every copy of a book its own number, so two copies of the same title can be told apart.',
          'Clean the list: one row per copy, one column per fact, the same spelling everywhere.',
          'Try the new system with one shelf or section before moving everything.',
          'Print labels as you go, so the shelf and the system match.',
          'Run the old and the new side by side for a short time, then switch.',
        ],
        after: 'These steps help with any option, including staying on a spreadsheet for now.',
      },
      {
        heading: 'An example: PLAMS',
        paragraphs: [
          'We built PLAMS, the Physical Library Assets Management System, ourselves, so we are not neutral here. It is a hosted system. It keeps a searchable catalogue with room and shelf locations, members, lending and returns with overdue and history views, public and private libraries with owners, librarians and roles, barcode and QR labels, membership subscriptions, library events and public search so readers can find books in libraries near them. There is also a Windows staff app.',
          'It is not the right choice for every library. A library with its own technical staff that wants a free system and full control may find an open-source option fits better. If you would rather not run software yourself, a hosted system is worth a look. Our PLAMS case study is linked below.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'Do not start with a product. Start with your list of daily jobs, your people and your records. Then choose the simplest option that you can actually run, and make sure you can take your data with you.',
        ],
      },
    ],
  },
  {
    slug: 'when-an-ai-assistant-should-hand-over-to-a-person',
    pageTitle: 'When an AI Assistant Should Hand Over | 5Tan Solutions',
    description:
      'Six situations where an AI assistant should pass the conversation to a person, and how to design the hand-over so customers never repeat themselves.',
    headline: 'When an AI assistant should hand over to a person',
    summary:
      'Hand over when the assistant is unsure, when the customer is upset or asks for a person, when money, safety or legal rights are involved, or when the same problem has failed twice. Pass the whole conversation with it, so the customer never has to repeat themselves, and make sure someone is actually there to take over.',
    published: '2026-12-25',
    modified: '2026-12-25',
    shortTitle: 'AI assistant handover',
    closing: 'If you are planning an AI assistant and want the hand-over designed properly, tell us how your customers contact you and we will give you an honest view.',
    sections: [
      {
        heading: 'Why the hand-over matters',
        paragraphs: [
          'An AI assistant is most useful when it knows its limits. Customers forgive a chatbot that says "let me get a person for you". They do not forgive one that confidently gives the wrong answer or traps them in a loop. Designing the hand-over is as important as designing the answers.',
        ],
      },
      {
        heading: 'Six moments to hand over',
        bullets: [
          'The customer asks for a person. Always honour this at once. Hiding the option is the quickest way to lose trust.',
          'The assistant does not know. If the answer is not in the approved material, say so and pass it on. A guess presented as fact is worse than a pause.',
          'The customer is upset. Complaints, anger and distress need a human voice. A scripted apology makes things worse.',
          'Money, health, safety or legal rights are involved. Refunds, disputes, cancelling a contract, and medical or safety questions should be decided by a person who is accountable.',
          'The same problem has failed twice. If the assistant has tried and the customer is still stuck, stop trying and escalate.',
          'The request is unusual or high-value. A large order, a special arrangement or a long-standing customer deserves attention from someone who can use judgement.',
        ],
      },
      {
        heading: 'What a good hand-over looks like',
        bullets: [
          'It is honest. The assistant says it is passing the conversation to the team, and what happens next.',
          'The history travels with it. The person sees every message, so the customer does not repeat their question.',
          'It says when to expect a reply. If nobody is online, the assistant says so and collects the details the team will need.',
          'It does not loop back. After a hand-over the assistant stops answering that thread, unless the person returns it.',
        ],
        after: 'You can see a simple version of this in the sample assistant on our home page. It is a scripted demonstration, not a live AI, but it shows the behaviour we design for.',
      },
      {
        heading: 'Plan for the person on the other side',
        paragraphs: ['A hand-over only works if somebody is there. Before launching, decide:'],
        bullets: [
          'Who receives handed-over conversations, and when are they available?',
          'How quickly do you promise to respond, and can you keep that promise?',
          'Where does the conversation go if nobody is online?',
          'Who reads a sample of conversations each week to find gaps and fix them?',
        ],
      },
      {
        heading: 'How to test it',
        paragraphs: [
          'Do not trust a demo. Before you go live, try the situations above with real wording from your own customers: the rude message, the question the assistant cannot answer, the refund request. Check that each one ends with a person, not a loop.',
          'After launch, read real conversations regularly, because customers will always find cases you did not think of.',
        ],
      },
      {
        heading: 'The takeaway',
        paragraphs: [
          'A good assistant handles the repeated questions and steps aside for everything else. Decide where it steps aside, make the hand-over smooth, and make sure a person is ready. That is what makes customers trust the assistant.',
        ],
      },
    ],
  },
  {
    slug: 'how-long-does-it-take-to-build-an-app',
    pageTitle: 'How Long Does It Take to Build an App? | 5Tan Solutions',
    description:
      'What decides how long an app takes to build, why the first version should be small, and how to get a realistic timeline from a software company.',
    headline: 'How long does it take to build an app?',
    summary:
      'It depends mostly on how much the first version has to do, how clear the idea is, and how quickly decisions are made. A small first version that real people can try is almost always quicker, and safer, than a big one built in secret.',
    published: '2026-12-26',
    modified: '2026-12-26',
    shortTitle: 'How long to build an app',
    closing: 'If you want a realistic timeline for your idea, describe it to us and we will tell you honestly what a sensible first version would be.',
    sections: [
      {
        heading: 'Why nobody can give one number',
        paragraphs: [
          'Anyone who quotes a timeline before understanding your idea is guessing. "An app" can mean a simple order form or a system with accounts, payments, reports and staff screens. The time follows the scope.',
        ],
      },
      {
        heading: 'What decides the time',
        bullets: [
          'How many things the first version must do. Each extra feature adds design, building and testing.',
          'How clear the idea is. A clear brief saves weeks of back and forth.',
          'How many kinds of user it has. A customer screen and a staff screen are two jobs, not one.',
          'Connections to other systems, such as payments, messaging or an existing database.',
          'Which phones it must run on. Android, iPhone and the web are separate pieces of work.',
          'How quickly you give feedback and decisions. Waiting for answers is the most common cause of delay.',
        ],
      },
      {
        heading: 'Why a small first version is faster and safer',
        paragraphs: [
          'The quickest way to a good app is to build the smallest useful version first, put it in front of real people and learn from what they do. You avoid spending months on features nobody wanted.',
          'This is how we work: we build in two-week sprints and show a working version at the end of each, so you decide what comes next.',
        ],
      },
      {
        heading: 'Ways to shorten the start',
        bullets: [
          'Write a short brief before you talk to anyone. Our guide on what to put in a software brief helps.',
          'Decide which one job the app must do well on day one.',
          'Name one person who can make decisions for your side.',
          'Use a defined first step. Our 7-day discovery package gives you a plan before you commit to a build.',
        ],
      },
      {
        heading: 'How to get a realistic estimate',
        paragraphs: [
          'Ask the company what it assumes. A good estimate lists what is included, what is not and what could change it. Be wary of a firm date given in the first conversation.',
        ],
      },
    ],
  },
  {
    slug: 'what-should-a-software-brief-include',
    pageTitle: 'What to Put in a Software Brief | 5Tan Solutions',
    description:
      'A simple checklist for writing a software project brief: the problem, the users, what you have today, what success looks like and what you are unsure about.',
    headline: 'What to put in a software brief',
    summary:
      'A good brief is short. It says what problem you are solving, who will use the software, how you do the job today, what success looks like and what you are unsure about. You do not need technical words.',
    published: '2026-12-26',
    modified: '2026-12-26',
    shortTitle: 'Software brief checklist',
    closing: 'You can write a brief with our two-minute form, and nothing is sent until you review it and press send.',
    sections: [
      {
        heading: 'Why a brief helps',
        paragraphs: [
          'A written brief makes your thinking clearer, speeds up the first conversation and lets you compare answers from different companies on equal terms. It does not have to be long. One page is plenty.',
        ],
      },
      {
        heading: 'The seven things to include',
        bullets: [
          'The problem. What goes wrong today, in your own words. Start here, not with features.',
          'The people. Who will use the software, and roughly how many.',
          'How you do it now. Paper, spreadsheets, chat messages, another system.',
          'What success looks like. A result you could check, such as "no lost orders".',
          'The must-haves. The few things the first version cannot do without.',
          'The timing. A date or event that matters, or "no fixed date".',
          'What you are unsure about. Naming doubts early saves time later.',
        ],
      },
      {
        heading: 'What you can leave out',
        bullets: [
          'Technical choices. A good company will recommend them and explain why.',
          'A full feature list. A long list hides what matters most.',
          'A final design. Rough ideas or screenshots of things you like are enough.',
        ],
      },
      {
        heading: 'A short example',
        paragraphs: [
          'We take food orders by phone and chat, and some get lost on busy nights. Our staff of six would use it, and customers should be able to order too. Today we use WhatsApp and a notebook. Success is every order in one place, with nothing missed. We would like to start within a few months. We are unsure whether we need an app or whether a website would do.',
        ],
      },
      {
        heading: 'What to do with it',
        paragraphs: [
          'Send the same brief to two or three companies and compare their replies. The best answer is not the longest. It is the one that asks good questions, says what it would leave out of the first version and is honest about what it does not know.',
        ],
      },
    ],
  },
  {
    slug: 'what-does-an-ai-assistant-need-to-work',
    pageTitle: 'What an AI Assistant Needs to Work Well | 5Tan Solutions',
    description:
      'What a business must prepare before an AI assistant can help customers: clear answers, a person to take over, a channel and a way to check how it is doing.',
    headline: 'What an AI assistant needs to work well',
    summary:
      'An AI assistant needs approved answers to your common questions, a channel where customers already contact you, a person who can take over, and someone who reads real conversations to keep improving it. The technology is the smaller part.',
    published: '2026-12-26',
    modified: '2026-12-26',
    shortTitle: 'What an AI assistant needs',
    closing: 'If you want to know whether your business is ready, our checklist takes a few minutes, and we are happy to talk it through.',
    sections: [
      {
        heading: 'The technology is the smaller part',
        paragraphs: [
          'Most failed assistants fail for business reasons, not technical ones. The answers were out of date, nobody took over hard questions, or nobody checked what customers really asked.',
        ],
      },
      {
        heading: 'Five things to prepare',
        bullets: [
          'Approved answers. A list of your most common questions with the answers you want given. The assistant should not invent its own.',
          'A channel. The place customers already contact you, such as WhatsApp, your website or email.',
          'A person to take over. Someone available to receive conversations the assistant should not handle.',
          'Rules for stopping. Which topics always go to a person, such as complaints, refunds, health or legal questions.',
          'A way to check. A simple measure, such as fewer repeat questions or faster replies, and someone who reads a sample of conversations each week.',
        ],
      },
      {
        heading: 'What an assistant is not',
        paragraphs: [
          'It is not a replacement for your team, and it is not a source of facts you have not given it. It handles repeated questions well and steps aside for the rest.',
        ],
      },
      {
        heading: 'Start with one small area',
        paragraphs: [
          'Pick one set of questions, such as opening hours and bookings, and pilot the assistant there. You learn how it behaves with real customers before you widen it. Our AI Assistant Pilot is built for this kind of first step.',
        ],
      },
      {
        heading: 'Check yourself first',
        paragraphs: [
          'Our readiness checklist turns these points into ten quick questions and gives you an honest score. If you are not ready, it tells you what to sort out first.',
        ],
      },
    ],
  },
  {
    slug: 'custom-software-vs-no-code',
    pageTitle: 'Custom Software or No-Code: Which Fits? | 5Tan Solutions',
    description:
      'A fair comparison of custom software and no-code tools: where each works best, where each struggles and how to choose for your business.',
    headline: 'Custom software or no-code: which fits your business?',
    summary:
      'No-code tools are good for simple, standard jobs you want running quickly. Custom software is better when your process is unusual, when you need many users, special rules or connections, or when you expect the system to grow with you.',
    published: '2026-12-26',
    modified: '2026-12-26',
    shortTitle: 'Custom software or no-code',
    closing: 'If you are weighing the two, describe the job and we will tell you honestly whether a no-code tool would do.',
    sections: [
      {
        heading: 'Both are real options',
        paragraphs: [
          'No-code tools let people build apps and automations by arranging blocks on screen. They have improved a lot. Custom software is written for your exact needs. Neither is always better. The right choice depends on the job.',
        ],
      },
      {
        heading: 'Where no-code works well',
        bullets: [
          'Simple forms, lists and approvals.',
          'A quick test of an idea before you invest more.',
          'Small teams with standard processes.',
          'Jobs where a monthly subscription is acceptable.',
        ],
      },
      {
        heading: 'Where custom software works better',
        bullets: [
          'Processes that are specific to your business.',
          'Many users, roles and permissions.',
          'Connections to several other systems.',
          'Rules and calculations that tools cannot express.',
          'Products you want to own and change freely.',
        ],
      },
      {
        heading: 'A side-by-side view',
        table: {
          head: ['Question', 'No-code', 'Custom software'],
          rows: [
            ['Speed to first version', 'Often quick for simple jobs', 'Longer, but built for your job'],
            ['Fit to your process', 'You adapt to the tool', 'The software adapts to you'],
            ['Growth', 'Can hit limits as needs grow', 'Built to grow with you'],
            ['Ongoing cost', 'Usually a subscription', 'Build cost, then upkeep'],
            ['Control', 'The provider sets the rules', 'You decide, and you own the product'],
          ],
        },
        after: 'These are tendencies, not rules. A good adviser will tell you which side your job falls on.',
      },
      {
        heading: 'A common path',
        paragraphs: [
          'Many businesses start with a no-code tool, learn what they really need and later move the important parts to custom software. That is a sensible route, and the lessons from the first stage make the second one cheaper and clearer.',
        ],
      },
    ],
  },
  {
    slug: 'in-house-developer-vs-software-studio',
    pageTitle: 'In-House Developer or Software Studio? | 5Tan Solutions',
    description:
      'Should you hire a developer or work with a software studio? A fair look at cost, skills, speed and risk, and when each makes sense for a small business.',
    headline: 'In-house developer or software studio?',
    summary:
      'Hire in-house when software is central to your business and you will have work for a developer every month. Work with a studio when you need a project built, a range of skills for a limited time, or a faster, lower-risk start.',
    published: '2026-12-26',
    modified: '2026-12-26',
    shortTitle: 'Developer or studio',
    closing: 'If you are deciding between the two, tell us what you need built and we will say honestly whether a studio is the right fit.',
    sections: [
      {
        heading: 'The real question',
        paragraphs: [
          'It is not which is cheaper. It is whether you have steady, ongoing software work, or a project with a start and an end.',
        ],
      },
      {
        heading: 'When an in-house developer makes sense',
        bullets: [
          'Software is central to what you sell.',
          'You will have new work for them every month.',
          'You can manage a developer, or hire someone to lead them.',
          'You want knowledge of the system to stay inside your company.',
        ],
      },
      {
        heading: 'When a studio makes sense',
        bullets: [
          'You have a defined project and want it built.',
          'You need several skills, such as design, development and testing, without hiring each one.',
          'You want to start quickly and avoid the time and risk of recruiting.',
          'You want someone to own delivery and tell you what is done and what is next.',
        ],
      },
      {
        heading: 'Questions to compare',
        table: {
          head: ['Question', 'In-house developer', 'Software studio'],
          rows: [
            ['Skills', 'One person, one set of skills', 'A team with several skills'],
            ['Start', 'After recruiting', 'Soon after agreeing the scope'],
            ['If the person leaves', 'You lose knowledge', 'The studio carries on'],
            ['Cost pattern', 'A steady salary', 'Paid per project or period'],
            ['Management', 'You manage the work', 'A project manager owns delivery'],
          ],
        },
        after: 'Many businesses use both: a studio to build the first version and a small in-house team to run it.',
      },
      {
        heading: 'Protect yourself either way',
        bullets: [
          'Make sure you own the product when it is finished.',
          'Keep clear documents so someone else could take over.',
          'Ask for a working version early and often.',
        ],
      },
    ],
  },
];
