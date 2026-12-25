import { Component, DestroyRef, OnInit, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

const FAQS = [
  {
    question: 'Who owns the product when the project ends?',
    answer:
      'You do. We build the product to solve your problem, and when the project is complete it belongs to you.',
  },
  {
    question: 'Can someone else look after it later?',
    answer:
      'Yes. It is your product, so you choose who looks after it. We also maintain systems that other teams built.',
  },
  {
    question: 'Do I have to commit to a big project first?',
    answer:
      'No. You can start with a small, defined step such as a discovery package, a workflow review or an AI assistant pilot, then decide what comes next.',
  },
] as const;

@Component({
  selector: 'app-ownership',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './ownership.component.html',
})
export class OwnershipComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = Check;
  readonly faqs = FAQS;

  readonly means = [
    'The product is built for your business, and it belongs to you.',
    'You decide what it does, who uses it and what is built next.',
    'You choose who looks after it later, including us.',
  ];

  readonly control = [
    {
      title: 'Start small',
      text: 'Our starter packages have a set scope and a clear deliverable, so your first step is a small one.',
    },
    {
      title: 'See it as it grows',
      text: 'Every two weeks you get a working build to try, and you decide what comes next.',
    },
    {
      title: 'One person accountable',
      text: 'A project manager owns your delivery, so you always know what is done and what is next.',
    },
    {
      title: 'Support after launch',
      text: 'We include 30 days of support after launch, and offer ongoing maintenance if you want it.',
    },
  ];

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'ownership-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'You own the product', item: `${SITE.url}/you-own-the-product` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    });
  }

  start(): void {
    this.lead.suggest('I would like to talk about this problem: ');
  }
}
