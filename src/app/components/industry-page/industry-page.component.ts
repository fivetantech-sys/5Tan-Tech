import { Component, DestroyRef, OnInit, inject, input, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { INDUSTRY_PAGES, IndustryPage } from '../../content/industry-pages';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

@Component({
  selector: 'app-industry-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './industry-page.component.html',
})
export class IndustryPageComponent implements OnInit {
  /** Set from the route data. */
  readonly slug = input.required<string>();

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);

  readonly ArrowRightIcon = ArrowRight;
  readonly others = INDUSTRY_PAGES;

  page!: IndustryPage;

  ngOnInit(): void {
    this.page = INDUSTRY_PAGES.find((entry) => entry.slug === this.slug())!;
    const url = `${SITE.url}/industries/${this.page.slug}`;

    addStructuredData(this.document, this.destroyRef, 'industry-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE.url}/industries` },
            { '@type': 'ListItem', position: 3, name: this.page.name, item: url },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: this.page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        },
      ],
    });
  }

  /** Starts the contact form message. */
  enquire(): void {
    this.lead.service.set('');
    this.lead.suggest(this.page.brief);
  }
}
