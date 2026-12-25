import { Component, DestroyRef, OnInit, computed, inject, signal, DOCUMENT } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

const TIMING = ['As soon as possible', 'Within a few months', 'No fixed date'];

@Component({
  selector: 'app-start-project',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './start-project.component.html',
})
export class StartProjectComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);
  private readonly router = inject(Router);

  readonly ArrowRightIcon = ArrowRight;
  readonly timing = TIMING;

  readonly problem = signal('');
  readonly users = signal('');
  readonly today = signal('');
  readonly when = signal('');
  readonly success = signal('');

  /** The brief as it will appear in the contact form. */
  readonly brief = computed(() => {
    const lines: string[] = [];
    const add = (label: string, value: string) => {
      if (value.trim()) lines.push(`${label}: ${value.trim()}`);
    };
    add('The problem', this.problem());
    add('Who will use it', this.users());
    add('How we do it today', this.today());
    add('When we need it', this.when());
    add('What success looks like', this.success());
    return lines.join('\n');
  });

  readonly ready = computed(() => this.problem().trim().length > 0);

  set(target: 'problem' | 'users' | 'today' | 'when' | 'success', event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
    const fields = { problem: this.problem, users: this.users, today: this.today, when: this.when, success: this.success };
    fields[target].set(value);
  }

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'brief-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Start a project', item: `${SITE.url}/start-a-project` },
      ],
    });
  }

  /** Nothing is sent from this page: the brief is carried to the contact form, where the visitor reviews and sends it. */
  continue(): void {
    if (!this.ready()) return;
    this.lead.service.set('');
    this.lead.suggest(this.brief());
    void this.router.navigate(['/'], { fragment: 'contact' });
  }
}
