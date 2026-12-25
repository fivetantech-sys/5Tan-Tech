import { Component, DestroyRef, afterNextRender, inject, DOCUMENT } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatLauncherComponent } from './components/chat-launcher/chat-launcher.component';
import { SITE } from './content/site';
import { RecordService } from './services/record.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ChatLauncherComponent],
  template: `
    <a href="#main" class="skip-link" (click)="skipToContent($event, main)">Skip to content</a>
    <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 overflow-x-clip">
      <app-navbar />
      <main #main id="main" tabindex="-1" class="flex-1 focus:outline-none">
        <router-outlet />
      </main>
      <app-footer />
      <app-chat-launcher />
    </div>
  `,
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly records = inject(RecordService);

  constructor() {
    afterNextRender(() => this.handleScrolling());

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe((event) => this.applyPageSettings(event.urlAfterRedirects));
  }

  skipToContent(event: Event, main: HTMLElement): void {
    // <base href="/"> would otherwise turn "#main" into a link to the home page.
    event.preventDefault();
    main.focus();
  }

  /**
   * A shared link such as /#contact jumps straight to its section, and smooth scrolling starts
   * with the visitor's first touch, wheel turn or key press. The web font arrives during loading
   * and moves the sections, so a scroll that is still gliding then stops in the wrong place.
   */
  private handleScrolling(): void {
    const view = this.document.defaultView!;
    const listening = new AbortController();
    let used = false;
    const onFirstInput = () => {
      used = true;
      this.document.documentElement.classList.add('smooth-scroll');
      listening.abort();
    };
    for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart']) {
      view.addEventListener(type, onFirstInput, { capture: true, passive: true, signal: listening.signal });
    }
    this.destroyRef.onDestroy(() => listening.abort());

    // Not every browser holds the place when content above grows, so line the section up again.
    this.document.fonts.ready.then(() => {
      const id = view.location.hash.slice(1);
      if (id && !used) this.document.getElementById(id)?.scrollIntoView();
    });
  }

  /** Keeps the head tags in step with the current route (the title is set by the router). */
  private applyPageSettings(url: string): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const canonical = `${SITE.url}${url.split(/[?#]/)[0]}`;
    const description: string = route.data['description'] ?? '';
    const title = route.routeConfig?.title?.toString() ?? SITE.name;

    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    if (!route.data['noindex']) this.records.countView(url);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title }, 'property="og:title"');
    this.meta.updateTag({ property: 'og:description', content: description }, 'property="og:description"');
    this.meta.updateTag({ property: 'og:url', content: canonical }, 'property="og:url"');
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: route.data['noindex'] ? 'noindex, nofollow' : 'index, follow',
    });
  }
}
