import { Component, DestroyRef, OnInit, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICLES } from '../../content/articles';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="px-4 sm:px-6 pt-28 pb-8 sm:pt-36 sm:pb-10">
      <div class="max-w-3xl mx-auto">
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Insights</h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-400">
          Plain-language guides for people who are buying or running software.
        </p>
      </div>
    </header>
    <section class="px-4 sm:px-6 pb-16 sm:pb-24">
      <ul class="max-w-3xl mx-auto space-y-4">
        @for (article of articles; track article.slug) {
          <li class="p-5 rounded-2xl border bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800">
            <a [routerLink]="['/insights', article.slug]" class="text-xl font-bold underline text-indigo-700 dark:text-indigo-300">{{ article.headline }}</a>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">{{ article.description }}</p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class InsightsComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly articles = ARTICLES;

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'insights-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE.url}/insights` },
      ],
    });
  }
}
