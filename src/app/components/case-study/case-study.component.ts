import { Component, DestroyRef, OnInit, inject, input, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check, ExternalLink } from 'lucide-angular';
import { LeadService } from '../../services/lead.service';
import { CASE_STUDIES, CaseStudy } from '../../content/case-studies';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './case-study.component.html',
})
export class CaseStudyComponent implements OnInit {
  /** Set from the route data. */
  readonly slug = input.required<string>();

  readonly lead = inject(LeadService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = Check;
  readonly ExternalLinkIcon = ExternalLink;

  study!: CaseStudy;
  /** The other case studies, so a visitor can keep reading. */
  others: CaseStudy[] = [];

  ngOnInit(): void {
    this.study = CASE_STUDIES.find((entry) => entry.slug === this.slug())!;
    this.others = CASE_STUDIES.filter((entry) => entry !== this.study);
    const url = `${SITE.url}/work/${this.study.slug}`;

    addStructuredData(this.document, this.destroyRef, 'case-study-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: this.study.pageTitle,
          description: this.study.description,
          url,
          isPartOf: { '@id': `${SITE.url}/#website` },
          publisher: { '@id': `${SITE.url}/#organization` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Work', item: `${SITE.url}/#work` },
            { '@type': 'ListItem', position: 3, name: this.study.name, item: url },
          ],
        },
      ],
    });
  }
}
