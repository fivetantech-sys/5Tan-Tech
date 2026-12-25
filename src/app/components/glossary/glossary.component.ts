import { Component, DestroyRef, OnInit, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GLOSSARY, GlossaryTerm } from '../../content/glossary';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';

/** Turns a term into an address fragment, so each definition can be linked to. */
export function termId(term: string): string {
  return term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

@Component({
  selector: 'app-glossary',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './glossary.component.html',
})
export class GlossaryComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly termId = termId;
  readonly terms: GlossaryTerm[] = [...GLOSSARY].sort((a, b) =>
    a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }),
  );

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'glossary-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Software glossary', item: `${SITE.url}/glossary` },
          ],
        },
        {
          '@type': 'DefinedTermSet',
          name: 'Software terms in plain English',
          url: `${SITE.url}/glossary`,
          hasDefinedTerm: this.terms.map((entry) => ({
            '@type': 'DefinedTerm',
            name: entry.term,
            description: entry.definition,
            url: `${SITE.url}/glossary#${termId(entry.term)}`,
          })),
        },
      ],
    });
  }
}
