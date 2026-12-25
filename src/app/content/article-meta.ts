/**
 * Search titles and descriptions for the routes only, so the main bundle does not
 * carry whole pages of text. A test checks these match articles.ts.
 */
export interface PageMeta {
  slug: string;
  pageTitle: string;
  description: string;
}

export const ARTICLE_META: PageMeta[] = [
  { slug: 'questions-to-ask-before-hiring-a-software-company', pageTitle: 'Hiring a Software Company: 6 Questions | 5Tan Solutions', description: 'A plain checklist for buyers who are not developers: what to ask a software company about scope, ownership, communication, testing and support.' },
  { slug: 'custom-vs-ready-made-software', pageTitle: 'Custom vs Ready-Made Software Guide | 5Tan Solutions', description: 'Should you buy off-the-shelf software or build your own? A plain guide to the trade-offs, with a checklist to decide for your business.' },
  { slug: 'when-a-spreadsheet-stops-being-enough', pageTitle: 'When a Spreadsheet Stops Being Enough | 5Tan Solutions', description: 'Seven signs your business has outgrown its spreadsheets, what to try first, and what moving to a simple web app involves.' },
  { slug: 'whatsapp-business-app-api-or-ai-assistant', pageTitle: 'WhatsApp Business: App, API or AI Assistant | 5Tan Solutions', description: 'The WhatsApp Business app, the WhatsApp API and a custom AI assistant compared: what each does, where each stops, and how to choose.' },
  { slug: 'choosing-library-management-software', pageTitle: 'Choosing Library Management Software | 5Tan Solutions', description: 'How a small library can choose software: what to list first, how spreadsheets, open-source systems like Koha and hosted systems compare, and what to ask.' },
  { slug: 'when-an-ai-assistant-should-hand-over-to-a-person', pageTitle: 'When an AI Assistant Should Hand Over | 5Tan Solutions', description: 'Six situations where an AI assistant should pass the conversation to a person, and how to design the hand-over so customers never repeat themselves.' },
  { slug: 'how-long-does-it-take-to-build-an-app', pageTitle: 'How Long Does It Take to Build an App? | 5Tan Solutions', description: 'What decides how long an app takes to build, why the first version should be small, and how to get a realistic timeline from a software company.' },
  { slug: 'what-should-a-software-brief-include', pageTitle: 'What to Put in a Software Brief | 5Tan Solutions', description: 'A simple checklist for writing a software project brief: the problem, the users, what you have today, what success looks like and what you are unsure about.' },
  { slug: 'what-does-an-ai-assistant-need-to-work', pageTitle: 'What an AI Assistant Needs to Work Well | 5Tan Solutions', description: 'What a business must prepare before an AI assistant can help customers: clear answers, a person to take over, a channel and a way to check how it is doing.' },
  { slug: 'custom-software-vs-no-code', pageTitle: 'Custom Software or No-Code: Which Fits? | 5Tan Solutions', description: 'A fair comparison of custom software and no-code tools: where each works best, where each struggles and how to choose for your business.' },
  { slug: 'in-house-developer-vs-software-studio', pageTitle: 'In-House Developer or Software Studio? | 5Tan Solutions', description: 'Should you hire a developer or work with a software studio? A fair look at cost, skills, speed and risk, and when each makes sense for a small business.' },
];
