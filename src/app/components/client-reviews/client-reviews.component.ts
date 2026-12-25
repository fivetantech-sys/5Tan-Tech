import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { ApprovedReview, RecordService } from '../../services/record.service';

/**
 * Feedback approved in the admin. Nothing is drawn until at least one review exists, so there is
 * never an empty box or a made-up quote.
 */
@Component({
  selector: 'app-client-reviews',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (reviews().length) {
      <section id="client-reviews" class="py-16 sm:py-20" aria-labelledby="client-reviews-title">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="client-reviews-title" class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            What clients say
          </h2>
          <p class="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            In their own words, shared with their permission.
          </p>
          <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            @for (review of reviews(); track $index) {
              <figure class="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                @if (review.rating) {
                  <p class="text-amber-500" [attr.aria-label]="review.rating + ' out of 5'">
                    {{ '★'.repeat(review.rating) }}<span class="text-slate-300 dark:text-slate-700">{{ '★'.repeat(5 - review.rating) }}</span>
                  </p>
                }
                <blockquote class="mt-3 flex-1 whitespace-pre-line text-slate-700 dark:text-slate-300">
                  “{{ review.text }}”
                </blockquote>
                <figcaption class="mt-4 text-sm">
                  <span class="font-semibold text-slate-900 dark:text-white">{{ review.name }}</span>
                  @if (review.company) {
                    <span class="text-slate-500 dark:text-slate-400">, {{ review.company }}</span>
                  }
                  @if (review.project) {
                    <span class="block text-slate-500 dark:text-slate-400">{{ review.project }}</span>
                  }
                </figcaption>
              </figure>
            }
          </div>
        </div>
      </section>
    }
  `,
})
export class ClientReviewsComponent {
  private readonly records = inject(RecordService);
  readonly reviews = signal<ApprovedReview[]>([]);

  constructor() {
    afterNextRender(() => {
      void this.records.approvedReviews().then((list) => this.reviews.set(list));
    });
  }
}
