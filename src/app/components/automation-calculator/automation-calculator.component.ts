import { Component, DestroyRef, OnInit, computed, inject, signal, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

const CURRENCIES = [
  { code: 'USD', label: 'US dollar' },
  { code: 'EUR', label: 'Euro' },
  { code: 'GBP', label: 'British pound' },
  { code: 'AED', label: 'UAE dirham' },
  { code: 'SAR', label: 'Saudi riyal' },
  { code: 'PKR', label: 'Pakistani rupee' },
] as const;

/** Reads a number from an input. An empty or invalid entry counts as 0, and the value is kept in range. */
function readNumber(event: Event, max: number): number {
  const value = Number((event.target as HTMLInputElement).value);
  return Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0;
}

@Component({
  selector: 'app-automation-calculator',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './automation-calculator.component.html',
  styleUrl: './automation-calculator.component.css',
})
export class AutomationCalculatorComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly currencies = CURRENCIES;

  /** Sample numbers, so the page shows a worked example before anyone types. */
  readonly people = signal(5);
  readonly hours = signal(8);
  readonly rate = signal(15);
  readonly share = signal(40);
  readonly weeks = signal(48);
  readonly currency = signal<string>('USD');

  readonly totalHours = computed(() => this.people() * this.hours() * this.weeks());
  readonly annualCost = computed(() => this.totalHours() * this.rate());
  readonly freedHours = computed(() => (this.totalHours() * this.share()) / 100);
  readonly freedValue = computed(() => this.freedHours() * this.rate());
  readonly freedDays = computed(() => this.freedHours() / 8);

  setPeople(event: Event): void {
    this.people.set(readNumber(event, 10000));
  }
  setHours(event: Event): void {
    this.hours.set(readNumber(event, 60));
  }
  setRate(event: Event): void {
    this.rate.set(readNumber(event, 10000));
  }
  setShare(event: Event): void {
    this.share.set(readNumber(event, 100));
  }
  setWeeks(event: Event): void {
    this.weeks.set(readNumber(event, 52));
  }
  setCurrency(event: Event): void {
    this.currency.set((event.target as HTMLSelectElement).value);
  }

  money(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: this.currency(),
      maximumFractionDigits: 0,
    }).format(value);
  }

  count(value: number): string {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
  }

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'calculator-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Automation calculator', item: `${SITE.url}/automation-calculator` },
      ],
    });
  }

  /** Carries the visitor's numbers into the contact form, so the first reply can start from them. */
  start(): void {
    this.lead.service.set('AI Business Automation');
    this.lead.suggest(
      `About ${this.count(this.people())} people spend around ${this.count(this.hours())} hours a week on repetitive work. I would like to look at which steps could be automated. `,
    );
  }
}
