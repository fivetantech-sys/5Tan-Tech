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

  /** The industry page that matches each case study, where there is one. */
  private readonly industryPaths: Record<string, { path: string; label: string }> = {
    'plams-library-management': { path: '/industries/library-management-software', label: 'Software for libraries' },
    'zehras-canvas-art-shop': { path: '/industries/online-shop-for-artists-and-makers', label: 'Online shops for artists and makers' },
    'falah-foundation-website': { path: '/industries/nonprofit-website-donations', label: 'Websites for non-profits' },
    'al-rahim-zaika-house-ordering-app': { path: '/industries/restaurant-ordering-app', label: 'Ordering apps for restaurants' },
  };

  get industry(): { path: string; label: string } | undefined {
    return this.industryPaths[this.slug()];
  }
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
