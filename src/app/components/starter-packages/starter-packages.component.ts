import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Check, Workflow, Bot, Compass } from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';
import { ServiceName } from '../../content/site';

interface StarterPackage {
  title: string;
  /** The buyer's situation, in their words. */
  problem: string;
  duration: string;
  icon: typeof Workflow;
  does: string[];
  receive: string;
  action: string;
  service: ServiceName | '';
  brief: string;
}

@Component({
  selector: 'app-starter-packages',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './starter-packages.component.html',
  styleUrl: './starter-packages.component.css',
})
export class StarterPackagesComponent {
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = Check;

  readonly packages: StarterPackage[] = [
    {
      title: 'Workflow Rescue Sprint',
      problem: 'Work is stuck in spreadsheets, chats and manual approvals.',
      duration: 'About 5 working days',
      icon: Workflow,
      does: [
        'Map one workflow and where it slows down',
        'Pick the steps that are worth automating',
        'Build a small proof of concept with sample data',
        'Estimate the effort for the full build',
      ],
      receive: 'A practical automation roadmap and a working demo, before you commit to a build.',
      action: 'Assess my workflow',
      service: 'AI Business Automation',
      brief: 'I would like a Workflow Rescue Sprint. The process I want to improve is: ',
    },
    {
      title: 'AI Assistant Pilot',
      problem: 'Your team answers the same customer or staff questions again and again.',
      duration: '7 to 10 working days',
      icon: Bot,
      does: [
        'One use case on one channel',
        'Answers only from material you approve',
        'Hands over to a person when it is unsure',
        'Tested against questions we agree together',
      ],
      receive: 'A tested pilot, and a clear answer on whether a full assistant is worth building.',
      action: 'Test an AI assistant',
      service: 'AI Chatbots & AI Agents',
      brief: 'I would like an AI Assistant Pilot. The questions it would answer are: ',
    },
    {
      title: 'Discovery package',
      problem: 'You have an idea for software but no clear plan yet.',
      duration: '7 days',
      icon: Compass,
      does: [
        'Architecture for the product',
        'Wireframes of the main screens',
        'An effort estimate',
        'A delivery timeline',
      ],
      receive: 'A written plan before any building starts.',
      action: 'Plan my software',
      service: 'Custom Software Development',
      brief: 'I am interested in the 7-day discovery package.',
    },
  ];

  choose(item: StarterPackage): void {
    this.lead.service.set(item.service);
    this.lead.suggest(item.brief);
  }
}
