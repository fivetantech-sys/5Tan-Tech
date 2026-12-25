import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  effect,
  inject,
  signal,
  untracked,
  DOCUMENT,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RecordService } from '../../services/record.service';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Check, CheckCircle, ArrowRight } from 'lucide-angular';
import { timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LeadService } from '../../services/lead.service';
import { SERVICE_GROUPS, SITE } from '../../content/site';

const MIN_BRIEF_LENGTH = 20;
/** A form sent sooner than this after it appeared was filled by a script, not a person. */
const MIN_FILL_MS = 3_000;
/** A message not accepted within this time is reported as failed. */
const SEND_TIMEOUT_MS = 30_000;

type Status = 'idle' | 'sending' | 'sent' | 'failed';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RouterLink, LucideAngularModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly http = inject(HttpClient);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);
  private readonly records = inject(RecordService);
  readonly lead = inject(LeadService);

  readonly CheckIcon = Check;
  readonly CheckCircleIcon = CheckCircle;
  readonly ArrowRightIcon = ArrowRight;

  readonly email = SITE.email;
  readonly whatsapp = SITE.whatsapp;
  readonly whatsappLink = SITE.whatsappLink;
  readonly serviceGroups = SERVICE_GROUPS;
  readonly minBrief = MIN_BRIEF_LENGTH;
  /** Requires a dot in the domain, which Angular's email validator alone does not. */
  readonly emailPattern = '[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}';

  readonly status = signal<Status>('idle');
  /** False in the pre-rendered HTML, where a native submit would put the fields in the URL. */
  readonly ready = signal(false);

  constructor() {
    this.keepEarlyTyping();
    afterNextRender(() => {
      this.ready.set(true);
      this.shownAt = Date.now();
    });

    // Choosing a service or an offer after sending brings the form back.
    effect(() => {
      const chosen = this.lead.service() || this.lead.suggestion();
      if (chosen && untracked(this.status) === 'sent') this.status.set('idle');
    });
  }

  honeypot = '';
  /** When the form became usable in the browser. 0 until then. */
  shownAt = 0;
  /** Where the reply will go, shown after sending. */
  sentTo = '';

  get form() {
    return this.lead.draft;
  }

  readonly offerItems = [
    'Technical architecture document',
    'Lo-fi wireframes for core user flows',
    'Recommended tech stack, with reasons',
    'Effort estimate broken down by feature',
    'Risk register and mitigation plan',
    'Delivery timeline by sprint',
  ];

  readonly budgetOptions = [
    'Under $5,000',
    '$5,000 – $15,000',
    '$15,000 – $50,000',
    '$50,000 – $100,000',
    '$100,000+',
    'Not sure yet',
  ];

  readonly nextSteps = [
    'We read your brief and reply within 24 hours.',
    'We ask what we need to know, and sign an NDA if you want one.',
    'We suggest an approach. Larger ideas can start with the 7-day discovery package.',
  ];

  get briefLength(): number {
    return this.form.brief.trim().length;
  }

  /** Opens the visitor's mail app with what they typed, so nothing is lost if sending fails. */
  get mailtoLink(): string {
    const subject = encodeURIComponent(`Project enquiry from ${this.form.name.trim()}`);
    const body = encodeURIComponent(this.form.brief.trim());
    return `mailto:${this.email}?subject=${subject}&body=${body}`;
  }

  /** Opens WhatsApp with what they typed, a second way to reach us if sending fails. */
  get whatsappFallbackLink(): string {
    const text = `Hi 5Tan Solutions, this is ${this.form.name.trim()}. ${this.form.brief.trim()}`;
    return `https://wa.me/${this.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  }

  onSubmit(ngForm: NgForm): void {
    if (this.status() === 'sending') return;

    // Spaces alone must not satisfy "required".
    const name = this.form.name.trim();
    const brief = this.form.brief.trim();

    if (ngForm.invalid || !name || brief.length < MIN_BRIEF_LENGTH) {
      ngForm.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    // Bots fill the hidden field: show success and send nothing.
    if (this.honeypot) {
      this.finish(this.form.email.trim());
      return;
    }

    // Sent in under three seconds: no person types this fast. Offer the other ways to reach us.
    if (this.shownAt && Date.now() - this.shownAt < MIN_FILL_MS) {
      this.status.set('failed');
      return;
    }

    this.status.set('sending');

    const payload = {
      name,
      email: this.form.email.trim(),
      service: this.lead.service() || 'Not specified',
      budget: this.form.budget || 'Not specified',
      message: brief,
      page: this.document.location?.pathname || '/',
      _subject: `[5Tan] New enquiry from ${name}`,
      _replyto: this.form.email.trim(),
      _template: 'table',
    };

    // A copy for the admin's lead list. Quiet: the email below stays the main route.
    void this.records.send('lead', {
      name,
      email: payload.email,
      service: this.lead.service(),
      budget: this.form.budget,
      message: brief,
      page: payload.page,
    });

    this.http
      .post<{ success?: boolean | string }>(environment.contactFormSubmitUrl, payload, {
        headers: { Accept: 'application/json' },
      })
      .pipe(timeout(SEND_TIMEOUT_MS))
      .subscribe({
        // FormSubmit can answer 200 with success "false", for example before the inbox is activated.
        next: (response) =>
          String(response?.success) === 'false'
            ? this.status.set('failed')
            : this.finish(payload.email),
        error: () => this.status.set('failed'),
      });
  }

  /** Returns to an empty form. */
  reset(): void {
    this.status.set('idle');
    this.focusLater('#name');
  }

  private finish(email: string): void {
    this.sentTo = email;
    this.lead.clear();
    this.status.set('sent');
    // The form is much taller than the thank-you message, which would otherwise be off screen.
    this.focusLater('.success');
  }

  /**
   * On a slow connection people can type into the pre-rendered form before the
   * scripts arrive. Angular would empty those fields, so their text is read first.
   */
  private keepEarlyTyping(): void {
    const typed = (id: string) => this.host.querySelector<HTMLInputElement>(`#${id}`)?.value;
    for (const key of ['name', 'email', 'budget', 'brief'] as const) {
      const value = typed(key);
      if (value) this.form[key] = value;
    }
    const service = typed('service');
    if (service) this.lead.service.set(service);
  }

  private focusFirstInvalid(): void {
    this.focusLater('input.ng-invalid, textarea.ng-invalid, [aria-invalid="true"]');
  }

  private focusLater(selector: string): void {
    // Runs once Angular has redrawn the page. A timer can fire before that.
    afterNextRender(
      () => {
        const target = this.host.querySelector<HTMLElement>(selector);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'center' });
      },
      { injector: this.injector }
    );
  }
}
