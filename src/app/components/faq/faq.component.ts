import { Component, DestroyRef, DOCUMENT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { addStructuredData } from '../../content/structured-data';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css',
})
export class FaqComponent {
  /** Answers only restate commitments published elsewhere on the site and in the terms. */
  readonly questions = [
    {
      q: 'How do we start?',
      a: 'Send us a short description of your idea or problem. We reply within 24 hours. If the project needs scoping, we offer a fixed-price, 7-day discovery package covering architecture, wireframes, an effort estimate and a delivery timeline.',
    },
    {
      q: 'How much will my project cost?',
      a: 'It depends on scope. The discovery package ends with an effort estimate broken down by feature, so you can decide what to build first. Telling us your budget range helps us suggest a realistic scope.',
    },
    {
      q: 'Can you add AI to the software we already use?',
      a: 'Often, yes. It depends on how your system can be connected and which data the feature needs. Describe what you have and the task you want help with, and we will suggest an approach.',
    },
    {
      q: 'Can you take over software someone else built?',
      a: 'We can review it first. Share what it does, the technologies it uses and the problems you are seeing, and we will tell you what we recommend before any work starts.',
    },
    {
      q: 'Can we hire you for just one part, such as design or testing?',
      a: 'Yes. You can ask for a single service, such as UI/UX design, testing or an integration, and keep the rest with your own team.',
    },
    {
      q: 'Do you work with businesses in Pakistan as well as abroad?',
      a: 'Yes. We are based in Pakistan and work remotely with clients at home and abroad. Reach us through the form below, by email or on WhatsApp.',
    },
    {
      q: 'Can you build an ordering app for my restaurant?',
      a: 'Yes. We built the Al Raheem food ordering app on Google Play: customers order for pickup or delivery, and staff manage orders, the kitchen queue and daily sales. We can plan the same kind of app around your menu and brand.',
    },
    {
      q: 'Which technologies do you use?',
      a: 'It depends on the project. Our work covers tools such as .NET, Java, Node.js, Laravel, Angular, React and Flutter, and we explain why we recommend a particular stack.',
    },
    {
      q: 'Who owns the code and designs?',
      a: 'Intellectual property, scope, price, timeline and support terms are set out in a written agreement signed by both sides for your project. Ask us for these terms up front.',
    },
    {
      q: 'How will I know how the project is going?',
      a: 'Work runs in two-week sprints with a demo-ready staging build each cycle. You get a dedicated project manager, weekly progress reports, a shared Slack channel and access to the Jira board.',
    },
    {
      q: 'We are in a different time zone. Does that work?',
      a: 'Yes. We work remote-first and asynchronously: updates, reviews and decisions are written down, so progress does not depend on everyone being online at the same time.',
    },
    {
      q: 'Will you sign an NDA?',
      a: 'Yes. We sign a non-disclosure agreement so you can share the details of your idea.',
    },
    {
      q: 'What happens after launch?',
      a: 'We offer 30 days of post-launch support, and can agree on longer-term maintenance if you need it.',
    },
  ];

  constructor() {
    // The same questions and answers that are visible on the page, for search engines.
    addStructuredData(inject(DOCUMENT), inject(DestroyRef), 'faq-schema', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.questions.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
}
