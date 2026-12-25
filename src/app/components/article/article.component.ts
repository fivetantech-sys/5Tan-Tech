import { Component, DestroyRef, OnInit, inject, input, DOCUMENT } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { ARTICLES, Article } from '../../content/articles';
import { CASE_STUDIES } from '../../content/case-studies';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

interface Next {
  label: string;
  path: string;
}

const BRIEF: Next = { label: 'Write a project brief', path: '/start-a-project' };
const QUIZ: Next = { label: 'Which software do I need?', path: '/which-software-do-i-need' };
const READINESS: Next = { label: 'AI assistant readiness checklist', path: '/ai-assistant-readiness-checklist' };
const GLOSSARY: Next = { label: 'Software glossary', path: '/glossary' };

/** Related pages for each article, so readers and search engines can follow the topic. */
const KEEP_READING: Record<string, Next[]> = {
  'questions-to-ask-before-hiring-a-software-company': [
    { label: 'What to put in a software brief', path: '/insights/what-should-a-software-brief-include' },
    { label: 'In-house developer or software studio?', path: '/insights/in-house-developer-vs-software-studio' },
    BRIEF,
  ],
  'custom-vs-ready-made-software': [
    { label: 'Custom software or no-code', path: '/insights/custom-software-vs-no-code' },
    QUIZ,
    GLOSSARY,
  ],
  'when-a-spreadsheet-stops-being-enough': [
    { label: 'Software for growing companies', path: '/industries/erp-software-for-growing-companies' },
    { label: 'Automation calculator', path: '/automation-calculator' },
    QUIZ,
  ],
  'whatsapp-business-app-api-or-ai-assistant': [
    { label: 'What an AI assistant needs to work well', path: '/insights/what-does-an-ai-assistant-need-to-work' },
    READINESS,
    { label: 'Ordering apps for restaurants', path: '/industries/restaurant-ordering-app' },
  ],
  'choosing-library-management-software': [
    { label: 'Software for libraries', path: '/industries/library-management-software' },
    { label: 'Software for schools', path: '/industries/school-management-software' },
    BRIEF,
  ],
  'when-an-ai-assistant-should-hand-over-to-a-person': [
    READINESS,
    { label: 'What an AI assistant needs to work well', path: '/insights/what-does-an-ai-assistant-need-to-work' },
    { label: 'Software for clinics', path: '/industries/clinic-management-software' },
  ],
  'how-long-does-it-take-to-build-an-app': [
    { label: 'What to put in a software brief', path: '/insights/what-should-a-software-brief-include' },
    { label: 'In-house developer or software studio?', path: '/insights/in-house-developer-vs-software-studio' },
    BRIEF,
  ],
  'what-should-a-software-brief-include': [
    BRIEF,
    { label: 'How long does it take to build an app?', path: '/insights/how-long-does-it-take-to-build-an-app' },
    QUIZ,
  ],
  'what-does-an-ai-assistant-need-to-work': [
    READINESS,
    { label: 'When an AI assistant should hand over', path: '/insights/when-an-ai-assistant-should-hand-over-to-a-person' },
    { label: 'AI chatbots and agents', path: '/services/ai-chatbots' },
  ],
  'custom-software-vs-no-code': [
    { label: 'Custom or ready-made software', path: '/insights/custom-vs-ready-made-software' },
    QUIZ,
    GLOSSARY,
  ],
  'in-house-developer-vs-software-studio': [
    { label: 'What to put in a software brief', path: '/insights/what-should-a-software-brief-include' },
    { label: 'Questions to ask before hiring a software company', path: '/insights/questions-to-ask-before-hiring-a-software-company' },
    BRIEF,
  ],
};

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [DatePipe, RouterLink, LucideAngularModule],
  templateUrl: './article.component.html',
})
export class ArticleComponent implements OnInit {
  /** Set from the route data. */
  readonly slug = input.required<string>();

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly ArrowRightIcon = ArrowRight;
  readonly site = SITE;
  readonly studies = CASE_STUDIES;

  article!: Article;
  keepReading: Next[] = [];

  ngOnInit(): void {
    this.article = ARTICLES.find((entry) => entry.slug === this.slug())!;
    this.keepReading = KEEP_READING[this.article.slug] ?? [GLOSSARY, QUIZ];
    const url = `${SITE.url}/insights/${this.article.slug}`;

    addStructuredData(this.document, this.destroyRef, 'article-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: this.article.headline,
          description: this.article.description,
          datePublished: this.article.published,
          dateModified: this.article.modified,
          mainEntityOfPage: url,
          author: { '@id': `${SITE.url}/#organization` },
          publisher: { '@id': `${SITE.url}/#organization` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE.url}/insights` },
            { '@type': 'ListItem', position: 3, name: this.article.headline, item: url },
          ],
        },
      ],
    });
  }
}
