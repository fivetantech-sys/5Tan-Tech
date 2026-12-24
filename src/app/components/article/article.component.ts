import { Component, DestroyRef, OnInit, inject, input, DOCUMENT } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { ARTICLES, Article } from '../../content/articles';
import { CASE_STUDIES } from '../../content/case-studies';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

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

  ngOnInit(): void {
    this.article = ARTICLES.find((entry) => entry.slug === this.slug())!;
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
