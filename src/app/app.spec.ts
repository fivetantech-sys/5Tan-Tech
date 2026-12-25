import { AppComponent } from './app.component';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ChatService } from './services/chat.service';
import { ChatLauncherComponent } from './components/chat-launcher/chat-launcher.component';
import { ServicesComponent } from './components/services/services.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { ContactComponent } from './components/contact/contact.component';
import { EngagementComponent } from './components/engagement/engagement.component';
import { LeadService } from './services/lead.service';
import { IndustriesComponent } from './components/industries/industries.component';
import { SERVICE_PAGES } from './content/service-pages';
import { SERVICE_NAMES } from './content/site';
import { INDUSTRY_PAGES } from './content/industry-pages';
import { GLOSSARY } from './content/glossary';
import { SoftwareQuizComponent } from './components/software-quiz/software-quiz.component';
import { AiReadinessComponent } from './components/ai-readiness/ai-readiness.component';
import { StartProjectComponent } from './components/start-project/start-project.component';
import { CASE_STUDIES } from './content/case-studies';
import { ARTICLES } from './content/articles';
import { ARTICLE_META } from './content/article-meta';
import { INDUSTRY_META } from './content/industry-meta';

const visibleItems = (host: HTMLElement, list: string) =>
  host.querySelectorAll(`${list} > li:not(.\\!hidden)`).length;

describe('Site', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('scrolls smoothly only once the visitor has started using the page', async () => {
    const root = document.documentElement;
    root.classList.remove('smooth-scroll');
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(root.classList).not.toContain('smooth-scroll');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    expect(root.classList).toContain('smooth-scroll');
    root.classList.remove('smooth-scroll');
    fixture.destroy();
  });

  it('shows the not-found page for an unknown address', async () => {
    const harness = await RouterTestingHarness.create('/verification');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });

  it('uses the official company name in every page title', () => {
    for (const route of routes) {
      expect(String(route.title)).toContain('5Tan Solutions');
    }
  });

  it('shows one category of services at a time, with all of them in the page', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    const openPanels = () =>
      Array.from(host.querySelectorAll('[role="tabpanel"]:not([hidden])'), (panel) => panel.id);

    expect(openPanels()).toEqual(['panel-ai-data']);
    expect(host.querySelectorAll('h3').length).toBe(SERVICE_NAMES.length);

    host.querySelector<HTMLButtonElement>('#tab-cloud-security')!.click();
    fixture.detectChanges();
    expect(openPanels()).toEqual(['panel-cloud-security']);
  });

  it('moves between service categories with the arrow keys', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;

    host
      .querySelector<HTMLButtonElement>('#tab-ai-data')!
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', cancelable: true }));
    fixture.detectChanges();
    expect(host.querySelector('#tab-support-growth')!.getAttribute('aria-selected')).toBe('true');
  });

  it('starts the contact message when a walkthrough is requested', () => {
    const contact = TestBed.createComponent(ContactComponent);
    const portfolio = TestBed.createComponent(PortfolioComponent);
    portfolio.componentInstance.requestWalkthrough('5Tan ERP Suite');
    contact.detectChanges();
    expect(contact.componentInstance.form.brief).toContain('5Tan ERP Suite');
  });

  it('shows the six live projects until "View all" is pressed', () => {
    const fixture = TestBed.createComponent(PortfolioComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(visibleItems(host, '#project-list')).toBe(6);

    host.querySelector<HTMLButtonElement>('.more-btn')!.click();
    fixture.detectChanges();
    expect(visibleItems(host, '#project-list')).toBe(fixture.componentInstance.projects.length);
  });

  it('notices when the chat button would cover a marked element', () => {
    const marked = document.createElement('div');
    marked.setAttribute('data-keep-clear', '');
    marked.style.cssText = 'position: fixed; bottom: 0; height: 40px; width: 100%';

    const fixture = TestBed.createComponent(ChatLauncherComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.covering()).toBeFalse();

    document.body.appendChild(marked);
    window.dispatchEvent(new Event('scroll'));
    expect(fixture.componentInstance.covering()).toBeTrue();

    marked.remove();
    window.dispatchEvent(new Event('scroll'));
    expect(fixture.componentInstance.covering()).toBeFalse();
  });

  it('offers a WhatsApp button next to the chat button once the visitor scrolls', () => {
    const fixture = TestBed.createComponent(ChatLauncherComponent);
    fixture.componentInstance.scrolled.set(true);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLAnchorElement>('a.whatsapp');
    expect(link?.href).toContain('https://wa.me/923352227626');
    expect(link?.getAttribute('aria-label')).toBe('Message us on WhatsApp');
  });

  it('backs every industry with a project from Our Work and prefills the contact form', () => {
    const fixture = TestBed.createComponent(IndustriesComponent);
    fixture.detectChanges();
    const projects = TestBed.createComponent(PortfolioComponent).componentInstance.projects.map((p: { title: string }) => p.title);
    const proofs: Record<string, string> = {
      'Restaurants & food businesses': 'Al Rahim Zaika House',
      'Schools, libraries & education': 'Library Management System (PLAMS)',
      'Non-profits & foundations': 'Falah Foundation',
      'Artists, makers & small shops': "Zehra's Canvas",
      'Clinics & healthcare': 'Healthcare Management System',
      'Growing companies': '5Tan ERP Suite',
    };
    for (const industry of fixture.componentInstance.industries) {
      expect(projects).toContain(proofs[industry.name]);
    }

    const lead = TestBed.inject(LeadService);
    const spy = spyOn(lead, 'suggest');
    fixture.componentInstance.choose(fixture.componentInstance.industries[0]);
    expect(spy).toHaveBeenCalledWith('I run a food business and want our own ordering app.');
  });

  it('keeps every page title short enough for search results', () => {
    for (const route of routes) {
      expect(String(route.title).length).toBeLessThanOrEqual(60);
    }
  });

  it('describes every service to search engines, once', () => {
    const first = TestBed.createComponent(ServicesComponent);
    TestBed.createComponent(ServicesComponent);
    const blocks = document.querySelectorAll('#services-schema');
    expect(blocks.length).toBe(1);

    const data = JSON.parse(blocks[0].textContent!);
    expect(data.itemListElement.map((entry: { item: { name: string } }) => entry.item.name)).toEqual(
      first.componentInstance.services.map((service) => service.title),
    );
  });

  it('shows each service page with its headline and search data', async () => {
    const harness = await RouterTestingHarness.create();
    for (const page of SERVICE_PAGES) {
      await harness.navigateByUrl(`/services/${page.slug}`);
      const host = harness.routeNativeElement!;
      expect(host.querySelector('h1')?.textContent).toContain(page.headline);
      expect(host.querySelectorAll('h1').length).toBe(1);

      const data = JSON.parse(document.getElementById('service-page-schema')!.textContent!);
      expect(data['@graph'][0].url).toContain(`/services/${page.slug}`);
    }
  });

  it('gives every service its own page, linked from its home page card', () => {
    const fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;

    expect(new Set(SERVICE_PAGES.map((page) => page.slug)).size).toBe(SERVICE_NAMES.length);
    for (const page of SERVICE_PAGES) {
      expect(host.querySelector(`a[href="/services/${page.slug}"]`)).not.toBeNull();
    }
  });

  it('keeps every page description short enough for search results', () => {
    for (const route of routes) {
      expect(String(route.data?.['description']).length).toBeLessThanOrEqual(160);
    }
  });

  it('prepares the contact form for the chosen way of working', () => {
    const engagement = TestBed.createComponent(EngagementComponent).componentInstance;
    const lead = TestBed.inject(LeadService);
    const byTitle = (title: string) => engagement.options.find((option) => option.title === title)!;

    engagement.choose(byTitle('Dedicated team'));
    expect(lead.service()).toBe('Dedicated Development Teams');

    engagement.choose(byTitle('Discovery package'));
    expect(lead.service()).toBe('');
    expect(lead.draft.brief).toContain('discovery package');
  });

  it('replaces a suggested message, but never one the visitor wrote', () => {
    const lead = TestBed.inject(LeadService);

    lead.suggest('First suggestion');
    lead.suggest('Second suggestion');
    expect(lead.draft.brief).toBe('Second suggestion');

    lead.suggest('');
    expect(lead.draft.brief).toBe('');

    lead.draft.brief = 'My own words';
    lead.suggest('Third suggestion');
    expect(lead.draft.brief).toBe('My own words');
  });

  it('preselects the service from the process section of its page', async () => {
    const harness = await RouterTestingHarness.create('/services/devops');
    const buttons = harness.routeNativeElement!.querySelectorAll<HTMLElement>('app-process a');
    buttons[buttons.length - 1].click();
    expect(TestBed.inject(LeadService).service()).toBe('DevOps & CI/CD');
  });

  it('shows marketing and consulting their own process, not the software one', async () => {
    const harness = await RouterTestingHarness.create('/services/digital-marketing');
    let text = harness.routeNativeElement!.querySelector('app-process')!.textContent!;
    expect(text).toContain('Audit & tracking');
    expect(text).not.toContain('Build in sprints');

    await harness.navigateByUrl('/services/it-consulting');
    text = harness.routeNativeElement!.querySelector('app-process')!.textContent!;
    expect(text).toContain('Roadmap');
    expect(text).not.toContain('Jira');

    await harness.navigateByUrl('/services/devops');
    text = harness.routeNativeElement!.querySelector('app-process')!.textContent!;
    expect(text).toContain('Build in sprints');
  });

  it('gives every industry page real proof, questions and a link to an existing case study or a walkthrough offer', () => {
    for (const page of INDUSTRY_PAGES) {
      expect(page.problems.length).toBeGreaterThanOrEqual(3);
      expect(page.builds.length).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length).toBeGreaterThanOrEqual(3);
      expect(page.questions.length).toBeGreaterThanOrEqual(3);
      if (page.proof.path) {
        const slug = page.proof.path.replace('/work/', '');
        expect(CASE_STUDIES.some((study) => study.slug === slug)).toBeTrue();
      }
    }
  });

  it('renders an industry page into the page text', async () => {
    const harness = await RouterTestingHarness.create('/industries/library-management-software');
    const text = harness.routeNativeElement!.textContent!;
    expect(text).toContain('Library management software');
    expect(text).toContain('PLAMS');
    expect(text).toContain('Common questions');
  });

  it('keeps the glossary free of duplicate terms', () => {
    const names = GLOSSARY.map((entry) => entry.term.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });

  it('suggests a service and a first step only after the four quiz questions are answered', () => {
    const fixture = TestBed.createComponent(SoftwareQuizComponent);
    const quiz = fixture.componentInstance;
    expect(quiz.result()).toBeNull();
    quiz.pick('goal', 'time');
    quiz.pick('place', 'sheets');
    quiz.pick('user', 'team');
    expect(quiz.result()).toBeNull();
    quiz.pick('sure', 'unsure');
    expect(quiz.result()!.primary.slug).toBe('ai-automation');
    expect(quiz.result()!.step.name).toContain('Workflow Rescue Sprint');
    quiz.pick('goal', 'sell');
    expect(quiz.result()!.step.name).toContain('7-day discovery');
  });

  it('scores the AI assistant readiness checklist from what is ticked', () => {
    const fixture = TestBed.createComponent(AiReadinessComponent);
    const page = fixture.componentInstance;
    expect(page.score()).toBe(0);
    expect(page.verdict().title).toBe('Start smaller');
    const tick = (id: string) => page.toggle(id, { target: { checked: true } } as unknown as Event);
    ['repeat', 'answers', 'stable', 'channel'].forEach(tick);
    expect(page.verdict().title).toBe('Nearly there');
    ['person', 'escalate', 'hours', 'history'].forEach(tick);
    expect(page.verdict().title).toBe('You look ready');
  });

  it('builds the project brief from the answers and needs the problem first', () => {
    const fixture = TestBed.createComponent(StartProjectComponent);
    const page = fixture.componentInstance;
    expect(page.ready()).toBeFalse();
    page.problem.set('Orders get lost');
    page.users.set('My team of six');
    expect(page.ready()).toBeTrue();
    expect(page.brief()).toContain('The problem: Orders get lost');
    expect(page.brief()).toContain('Who will use it: My team of six');
  });

  it('keeps the route metadata in step with the article and industry pages', () => {
    const pick = (list: { slug: string; pageTitle: string; description: string }[]) =>
      list.map(({ slug, pageTitle, description }) => ({ slug, pageTitle, description }));
    expect(ARTICLE_META).toEqual(pick(ARTICLES));
    expect(INDUSTRY_META).toEqual(pick(INDUSTRY_PAGES));
  });

  it('does not load the chat script until asked', () => {
    TestBed.inject(ChatService);
    expect(document.getElementById('tawkto-script')).toBeNull();
  });
});
