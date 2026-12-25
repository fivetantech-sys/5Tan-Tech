import { Component, computed, inject, signal, afterNextRender } from '@angular/core';
import { RecordService } from '../../services/record.service';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SITE } from '../../content/site';

/** A script fills a form in less than this, a person does not. */
const MIN_FILL_MS = 3_000;
const SEND_TIMEOUT_MS = 30_000;

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Permission = '' | 'named' | 'anonymous' | 'private';
type Field = 'name' | 'company' | 'project' | 'email' | 'worked' | 'better';

const PERMISSIONS: { id: Exclude<Permission, ''>; label: string; hint: string }[] = [
  { id: 'named', label: 'You may publish my review with my name and company', hint: 'It may appear on our website or on review sites.' },
  { id: 'anonymous', label: 'You may publish it, but without my name', hint: 'It may appear, described only as "a client".' },
  { id: 'private', label: 'Please keep it private', hint: 'Only for us to learn from. We will not publish it.' },
];

/**
 * A page for past clients to give honest feedback. It is not linked from the site
 * and is kept out of search. Nothing is published without the client's permission.
 */
@Component({
  selector: 'app-review',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './review.component.html',
})
export class ReviewComponent {
  private readonly http = inject(HttpClient);
  private readonly records = inject(RecordService);

  readonly email = SITE.email;
  readonly whatsapp = SITE.whatsapp;
  readonly permissions = PERMISSIONS;
  readonly stars = [5, 4, 3, 2, 1];

  readonly status = signal<Status>('idle');
  /** False in the pre-rendered HTML, so the form is only drawn once scripts run. */
  readonly ready = signal(false);
  readonly tried = signal(false);
  private shownAt = 0;

  readonly name = signal('');
  readonly company = signal('');
  readonly project = signal('');
  readonly contact = signal('');
  readonly rating = signal(0);
  readonly worked = signal('');
  readonly better = signal('');
  readonly permission = signal<Permission>('');
  honeypot = '';

  readonly valid = computed(
    () => !!this.name().trim() && this.worked().trim().length >= 20 && !!this.permission(),
  );

  constructor() {
    afterNextRender(() => {
      this.shownAt = Date.now();
      this.ready.set(true);
    });
  }

  set(field: Field, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    ({ name: this.name, company: this.company, project: this.project, email: this.contact, worked: this.worked, better: this.better })[field].set(value);
  }

  /** The text of the review, used for the fallback links if sending fails. */
  get text(): string {
    const lines = [
      `Feedback from ${this.name().trim()}${this.company().trim() ? ` (${this.company().trim()})` : ''}`,
      this.project().trim() ? `Project: ${this.project().trim()}` : '',
      this.rating() ? `Rating: ${this.rating()} of 5` : '',
      `What it was like: ${this.worked().trim()}`,
      this.better().trim() ? `What could be better: ${this.better().trim()}` : '',
      `Permission: ${PERMISSIONS.find((p) => p.id === this.permission())?.label ?? 'not stated'}`,
    ];
    return lines.filter(Boolean).join('\n');
  }

  get mailtoLink(): string {
    return `mailto:${this.email}?subject=${encodeURIComponent('Client feedback')}&body=${encodeURIComponent(this.text)}`;
  }

  get whatsappLink(): string {
    return `https://wa.me/${this.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(this.text)}`;
  }

  submit(event: Event): void {
    event.preventDefault();
    if (this.status() === 'sending') return;
    this.tried.set(true);
    if (!this.valid()) return;

    // Bots fill the hidden field: show success and send nothing.
    if (this.honeypot) {
      this.status.set('sent');
      return;
    }
    if (this.shownAt && Date.now() - this.shownAt < MIN_FILL_MS) {
      this.status.set('failed');
      return;
    }

    this.status.set('sending');
    const name = this.name().trim();
    const payload = {
      name,
      company: this.company().trim() || 'Not given',
      project: this.project().trim() || 'Not given',
      email: this.contact().trim() || 'Not given',
      rating: this.rating() ? `${this.rating()} of 5` : 'Not given',
      what_it_was_like: this.worked().trim(),
      what_could_be_better: this.better().trim() || 'Not given',
      permission: PERMISSIONS.find((p) => p.id === this.permission())!.label,
      _subject: `[5Tan] Client feedback from ${name}`,
      _template: 'table',
    };
    if (this.contact().trim()) (payload as Record<string, string>)['_replyto'] = this.contact().trim();

    // The admin keeps the review (waiting for approval); FormSubmit emails a copy. Either one is enough.
    const stored = this.records.send('review', {
      name,
      company: this.company().trim(),
      project: this.project().trim(),
      email: this.contact().trim(),
      rating: this.rating(),
      worked: this.worked().trim(),
      better: this.better().trim(),
      permission: this.permission(),
      hp: this.honeypot,
    });

    this.http
      .post<{ success?: boolean | string }>(environment.contactFormSubmitUrl, payload, {
        headers: { Accept: 'application/json' },
      })
      .pipe(timeout(SEND_TIMEOUT_MS))
      .subscribe({
        next: (response) =>
          String(response?.success) === 'false' ? void this.settle(stored) : this.status.set('sent'),
        error: () => void this.settle(stored),
      });
  }

  /** The email route failed: the review is still fine when the admin stored it. */
  private async settle(stored: Promise<boolean>): Promise<void> {
    this.status.set((await stored) ? 'sent' : 'failed');
  }
}
