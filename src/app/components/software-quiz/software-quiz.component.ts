import { Component, DestroyRef, OnInit, computed, inject, signal, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

interface Choice {
  id: string;
  label: string;
}

interface Goal extends Choice {
  /** Service page that fits this goal. */
  slug: string;
  service: string;
  serviceLabel: string;
  why: string;
}

const GOALS: Goal[] = [
  {
    id: 'time',
    label: 'Stop wasting time on repeated manual work',
    slug: 'ai-automation',
    service: 'AI Business Automation',
    serviceLabel: 'AI business automation',
    why: 'Automation takes over the steps people repeat, such as copying data, preparing documents and chasing approvals.',
  },
  {
    id: 'questions',
    label: 'Answer customer questions faster',
    slug: 'ai-chatbots',
    service: 'AI Chatbots & AI Agents',
    serviceLabel: 'AI chatbots and agents',
    why: 'An assistant answers the repeated questions at any hour and hands the rest to your team.',
  },
  {
    id: 'sell',
    label: 'Sell or take orders online',
    slug: 'websites-ecommerce',
    service: 'Website & E-commerce Development',
    serviceLabel: 'Websites and e-commerce',
    why: 'A website or shop puts your products in front of buyers and brings the orders into one place.',
  },
  {
    id: 'app',
    label: 'Give customers or staff an app on their phone',
    slug: 'mobile-apps',
    service: 'Mobile App Development',
    serviceLabel: 'Mobile app development',
    why: 'A mobile app puts the job in the pocket of the people who do it, such as ordering or field work.',
  },
  {
    id: 'operations',
    label: 'Run my operations from one system',
    slug: 'custom-software',
    service: 'Custom Software Development',
    serviceLabel: 'Custom software development',
    why: 'Custom software fits the way your business works, and replaces a patchwork of files and tools.',
  },
  {
    id: 'numbers',
    label: 'See my numbers clearly',
    slug: 'power-bi',
    service: 'Power BI & Business Intelligence',
    serviceLabel: 'Power BI and business intelligence',
    why: 'Dashboards bring your figures together, so you decide from current numbers and not from guesses.',
  },
  {
    id: 'fix',
    label: 'Fix or improve something I already have',
    slug: 'maintenance-support',
    service: 'Maintenance & Support',
    serviceLabel: 'Maintenance and support',
    why: 'A review finds what slows the system down or breaks, and a support plan keeps it healthy.',
  },
];

const WHERE: (Choice & { slug?: string; service?: string; serviceLabel?: string; why?: string })[] = [
  { id: 'paper', label: 'On paper or in registers' },
  { id: 'sheets', label: 'In spreadsheets' },
  { id: 'tools', label: 'Across several tools that do not talk to each other', slug: 'cloud-api-integration', service: 'Cloud & API Integration', serviceLabel: 'Cloud and API integration', why: 'Your tools can often be connected so data moves between them without retyping.' },
  { id: 'software', label: 'In software that is slow, old or hard to change', slug: 'it-consulting', service: 'IT & Digital Transformation Consulting', serviceLabel: 'IT and digital transformation consulting', why: 'A short review shows whether to repair, replace or build around what you have.' },
];

const WHO: Choice[] = [
  { id: 'team', label: 'My team' },
  { id: 'customers', label: 'My customers' },
  { id: 'both', label: 'Both' },
];

const CLARITY: Choice[] = [
  { id: 'clear', label: 'I know exactly what I need' },
  { id: 'rough', label: 'I have a rough idea' },
  { id: 'unsure', label: 'I only know what hurts' },
];

@Component({
  selector: 'app-software-quiz',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './software-quiz.component.html',
})
export class SoftwareQuizComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);

  readonly ArrowRightIcon = ArrowRight;
  readonly goals = GOALS;
  readonly where = WHERE;
  readonly who = WHO;
  readonly clarity = CLARITY;

  readonly goal = signal('');
  readonly place = signal('');
  readonly user = signal('');
  readonly sure = signal('');

  /** True once every question has an answer. */
  readonly complete = computed(() => !!(this.goal() && this.place() && this.user() && this.sure()));

  readonly result = computed(() => {
    if (!this.complete()) return null;
    const primary = GOALS.find((item) => item.id === this.goal())!;
    const place = WHERE.find((item) => item.id === this.place())!;
    const second =
      place.slug && place.slug !== primary.slug
        ? { slug: place.slug, service: place.service!, serviceLabel: place.serviceLabel!, why: place.why! }
        : this.place() !== 'tools' && this.place() !== 'software' && primary.slug !== 'custom-software'
          ? {
              slug: 'custom-software',
              service: 'Custom Software Development',
              serviceLabel: 'Custom software development',
              why: 'Work that lives on paper or in spreadsheets often grows into a small system built around how you work.',
            }
          : null;
    return { primary, second, step: this.firstStep(primary.id) };
  });

  private firstStep(goalId: string): { name: string; text: string } {
    if (goalId === 'time') {
      return {
        name: 'Workflow Rescue Sprint (about 5 working days)',
        text: 'A short review of one job that wastes time, with a plan for what to automate first.',
      };
    }
    if (goalId === 'questions') {
      return {
        name: 'AI Assistant Pilot (7 to 10 working days)',
        text: 'A small assistant for one set of questions, so you see how it behaves with your customers before going further.',
      };
    }
    if (this.sure() === 'clear') {
      return {
        name: 'Send us your brief',
        text: 'You already know what you need, so a short written brief is the quickest way to get an honest view.',
      };
    }
    return {
      name: '7-day discovery package',
      text: 'We work out the problem with you and give you a plan, before you decide how much to build.',
    };
  }

  pick(question: 'goal' | 'place' | 'user' | 'sure', id: string): void {
    const target = { goal: this.goal, place: this.place, user: this.user, sure: this.sure }[question];
    target.set(id);
  }

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'quiz-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Which software do I need?', item: `${SITE.url}/which-software-do-i-need` },
      ],
    });
  }

  /** Puts the answers into the contact form, so the visitor does not start from nothing. */
  enquire(): void {
    const result = this.result();
    if (!result) return;
    const goal = result.primary.label.toLowerCase();
    const place = WHERE.find((item) => item.id === this.place())!.label.toLowerCase();
    const user = WHO.find((item) => item.id === this.user())!.label.toLowerCase();
    this.lead.service.set(result.primary.service);
    this.lead.suggest(
      `I want to ${goal}. The work lives ${place}, and it is for ${user}. I used your "Which software do I need?" guide.`,
    );
  }
}
