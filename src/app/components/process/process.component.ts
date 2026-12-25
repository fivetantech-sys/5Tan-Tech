import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Search,
  Code,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Target,
  Megaphone,
  ChartLine,
  Map as MapIcon,
  Users,
} from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';
import { ServiceName } from '../../content/site';

interface ProcessStep {
  step: string;
  icon: typeof Search;
  title: string;
  description: string;
  bullets: string[];
}

@Component({
  selector: 'app-process',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './process.component.html',
  styleUrl: './process.component.css',
})
export class ProcessComponent {
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  /** The animated product preview belongs to the home page; service pages keep the plain grid. */
  readonly preview = computed(() => !this.service());
  /** Which step is in the middle of the screen. Drives the preview and the rail. */
  readonly stage = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.preview() || typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) this.stage.set(Number((entry.target as HTMLElement).dataset['index']));
          }
        },
        { rootMargin: '-40% 0px -40% 0px' },
      );
      this.host.querySelectorAll('[data-index]').forEach((el) => observer.observe(el));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Set on a service page, so that "Start a Project" preselects that service. */
  readonly service = input<ServiceName>();

  start(): void {
    const service = this.service();
    if (service) this.lead.service.set(service);
  }

  /** Marketing and consulting are not software builds, so they get their own steps. */
  readonly steps = computed(() => STEPS_BY_SERVICE[this.service() ?? ''] ?? this.buildSteps);
  readonly commitments = computed(
    () => COMMITMENTS_BY_SERVICE[this.service() ?? ''] ?? this.buildCommitments,
  );

  private readonly buildSteps: ProcessStep[] = [
    {
      step: '1',
      icon: Search,
      title: 'Discovery & planning',
      description: 'We learn your goals, users and constraints, then write the plan before any code.',
      bullets: [
        'Scope broken into deliverables',
        'Technical roadmap and stack choice',
        'Risks listed with mitigations',
        'Stakeholder alignment workshop',
      ],
    },
    {
      step: '2',
      icon: Code,
      title: 'Build in sprints',
      description: 'Every two weeks you get a working build to try, and you decide what comes next.',
      bullets: [
        'Two-week sprint cadence',
        'Demo-ready staging deployments',
        'Daily async stand-ups',
        'Live Jira board access',
      ],
    },
    {
      step: '3',
      icon: ShieldCheck,
      title: 'Quality assurance',
      description: 'Testing happens inside every sprint, not as a rush at the end.',
      bullets: [
        'Test plan agreed up front',
        'Automated regression tests',
        'Peer review on every change',
        'Performance and security checks',
      ],
    },
    {
      step: '4',
      icon: Rocket,
      title: 'Launch & support',
      description: 'We deploy, monitor and stay with you while real users arrive.',
      bullets: [
        'Cloud infrastructure set-up',
        'Releases planned to avoid downtime',
        'Post-launch monitoring',
        '30 days of post-launch support',
      ],
    },
  ];

  private readonly buildCommitments = [
    'PMP-certified project managers',
    'Agile / Scrum',
    'Weekly progress reports',
    'Dedicated Slack channel',
    'Real-time Jira access',
    'NDA signed on request',
  ];
}

const STEPS_BY_SERVICE: Partial<Record<ServiceName | '', ProcessStep[]>> = {
  'Digital Marketing & AI Ads': [
    {
      step: '1',
      icon: Search,
      title: 'Audit & tracking',
      description: 'We check what you run today and set up tracking before any money is spent.',
      bullets: [
        'Website, search and ad account review',
        'Conversion tracking for enquiries and sales',
        'Competitor and keyword research',
        'Agreed targets and budget',
      ],
    },
    {
      step: '2',
      icon: Target,
      title: 'Plan & build',
      description: 'You approve the channels, audiences and messages before anything goes live.',
      bullets: [
        'Channel and budget plan',
        'Audience and keyword selection',
        'Ad copy and creative for approval',
        'Landing pages where needed',
      ],
    },
    {
      step: '3',
      icon: Megaphone,
      title: 'Launch campaigns',
      description: 'Campaigns start small, so early results guide where the budget goes.',
      bullets: [
        'Google Ads and Meta Ads set-up',
        'SEO and content work in parallel',
        'Spend limits and checks',
        'Early tests of messages and audiences',
      ],
    },
    {
      step: '4',
      icon: ChartLine,
      title: 'Measure & improve',
      description: 'We report what campaigns brought in and move budget to what works.',
      bullets: [
        'Regular plain-language reports',
        'Results tied to enquiries and sales',
        'Budget moved to what performs',
        'Next steps agreed with you',
      ],
    },
  ],
  'IT & Digital Transformation Consulting': [
    {
      step: '1',
      icon: Search,
      title: 'Review how you work',
      description: 'We talk to your team and look at the systems and processes you use today.',
      bullets: [
        'Interviews with key staff',
        'Map of current systems and data',
        'Pain points and costs listed',
        'Quick wins noted along the way',
      ],
    },
    {
      step: '2',
      icon: Target,
      title: 'Agree the goals',
      description: 'Together we decide what success looks like and how it will be measured.',
      bullets: [
        'Business goals turned into targets',
        'Constraints: budget, skills, timing',
        'Options compared side by side',
        'Stakeholder alignment workshop',
      ],
    },
    {
      step: '3',
      icon: MapIcon,
      title: 'Roadmap',
      description: 'A phased plan sets the order of changes, with costs and risks for each step.',
      bullets: [
        'Phased technology roadmap',
        'Cloud adoption plan where it fits',
        'Effort and cost estimates',
        'Risks listed with mitigations',
      ],
    },
    {
      step: '4',
      icon: Users,
      title: 'Support the change',
      description: 'We help your team adopt the changes, whoever builds them.',
      bullets: [
        'Supplier and tool selection support',
        'Training and handover material',
        'Progress reviews against targets',
        'Plan usable by your team or another supplier',
      ],
    },
  ],
};

const COMMITMENTS_BY_SERVICE: Partial<Record<ServiceName | '', string[]>> = {
  'Digital Marketing & AI Ads': [
    'PMP-certified project managers',
    'Tracking before spending',
    'Ad spend shown separately',
    'Plain-language reports',
    'NDA signed on request',
  ],
  'IT & Digital Transformation Consulting': [
    'PMP-certified project managers',
    'No obligation to build with us',
    'Weekly progress reports',
    'Plan your team can own',
    'NDA signed on request',
  ],
};
