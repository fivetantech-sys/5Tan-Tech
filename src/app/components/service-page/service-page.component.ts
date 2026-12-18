import { Component, DestroyRef, OnInit, inject, input, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check, ExternalLink } from 'lucide-angular';
import { ProcessComponent } from '../process/process.component';
import { LeadService } from '../../services/lead.service';
import { SERVICE_PAGES, ServicePage } from '../../content/service-pages';
import { addStructuredData } from '../../content/structured-data';
import { SERVICE_GROUPS, SITE, ServiceName } from '../../content/site';

@Component({
  selector: 'app-service-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, ProcessComponent],
  templateUrl: './service-page.component.html',
})
export class ServicePageComponent implements OnInit {
  /** Set from the route data. */
  readonly slug = input.required<string>();

  readonly lead = inject(LeadService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = Check;
  readonly ExternalLinkIcon = ExternalLink;

  page!: ServicePage;
  /** The other services in the same category. */
  related: ServicePage[] = [];

  ngOnInit(): void {
    this.page = SERVICE_PAGES.find((entry) => entry.slug === this.slug())!;
    const group = SERVICE_GROUPS.find((entry) =>
      (entry.services as readonly ServiceName[]).includes(this.page.service),
    )!;
    this.related = SERVICE_PAGES.filter(
      (entry) =>
        entry !== this.page && (group.services as readonly ServiceName[]).includes(entry.service),
    );
    const url = `${SITE.url}/services/${this.page.slug}`;

    addStructuredData(this.document, this.destroyRef, 'service-page-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: this.page.service,
          description: this.page.description,
          url,
          provider: { '@id': `${SITE.url}/#organization` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: this.page.questions.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: this.page.service, item: url },
          ],
        },
      ],
    });
  }
}
