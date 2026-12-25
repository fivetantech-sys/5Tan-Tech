import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Talks to the site's own small PHP backend (/api). Everything here is best effort: the email
 * through FormSubmit stays the main route, so a failure here never shows the visitor an error.
 * Uses fetch rather than HttpClient so these quiet copies stay out of the form components' flow.
 */
@Injectable({ providedIn: 'root' })
export class RecordService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private firstView = true;

  /** Sends one JSON message to the backend. Resolves true only when it was stored. */
  async send(endpoint: 'review' | 'lead', body: Record<string, unknown>): Promise<boolean> {
    if (!this.browser) return false;
    try {
      const response = await fetch(`/api/${endpoint}.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        keepalive: true,
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  /** Counts a page view without cookies or any identifier. Skips visitors who send Do Not Track. */
  countView(path: string): void {
    if (!this.browser || typeof navigator === 'undefined') return;
    if (navigator.doNotTrack === '1') return;
    const first = this.firstView;
    this.firstView = false;
    try {
      void fetch('/api/hit.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p: path.split(/[?#]/)[0], f: first, r: first ? document.referrer : '' }),
        keepalive: true,
      }).catch(() => undefined);
    } catch {
      // ignore
    }
  }

  /** The reviews approved in the admin. An empty list when there are none or the backend is away. */
  async approvedReviews(): Promise<ApprovedReview[]> {
    if (!this.browser) return [];
    try {
      const response = await fetch('/api/reviews.php', { headers: { Accept: 'application/json' } });
      if (!response.ok) return [];
      const data = (await response.json()) as { reviews?: ApprovedReview[] };
      return Array.isArray(data.reviews) ? data.reviews.filter((r) => typeof r.text === 'string' && r.text) : [];
    } catch {
      return [];
    }
  }
}

export interface ApprovedReview {
  text: string;
  rating: number | null;
  name: string;
  company: string;
  project: string;
}
