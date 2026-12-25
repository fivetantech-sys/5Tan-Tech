import { Component, DestroyRef, OnInit, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { INDUSTRY_PAGES } from '../../content/industry-pages';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

@Component({
  selector: 'app-industries-index',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './industries-index.component.html',
})
export class IndustriesIndexComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly ArrowRightIcon = ArrowRight;
  readonly pages = INDUSTRY_PAGES;

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'industries-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${SITE.url}/industries` },
      ],
    });
  }
}
