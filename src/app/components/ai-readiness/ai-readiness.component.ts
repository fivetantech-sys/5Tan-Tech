import { Component, DestroyRef, OnInit, computed, inject, signal, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { SITE } from '../../content/site';
import { LeadService } from '../../services/lead.service';

interface CheckItem {
  id: string;
  text: string;
  why: string;
}

const ITEMS: CheckItem[] = [
  {
    id: 'repeat',
    text: 'Customers ask us the same questions again and again.',
    why: 'An assistant is most useful on repeated questions. If every question is different, it has little to learn from.',
  },
  {
    id: 'answers',
    text: 'We can write down the answers to our twenty most common questions.',
    why: 'The assistant can only be as good as the approved answers it is given.',
  },
  {
    id: 'stable',
    text: 'Those answers stay the same most days, or we know who updates them when they change.',
    why: 'Out-of-date answers are worse than no answer, so someone must own them.',
  },
  {
    id: 'channel',
    text: 'Customers already contact us on a channel such as WhatsApp, our website or email.',
    why: 'The assistant works best where your customers already talk to you.',
  },
  {
    id: 'person',
    text: 'A named person or team can take over a conversation.',
    why: 'A hand-over only works if someone is there to receive it.',
  },
  {
    id: 'escalate',
    text: 'We know which situations must go to a person, such as complaints, refunds or health and legal questions.',
    why: 'Deciding where the assistant stops is part of the design.',
  },
  {
    id: 'hours',
    text: 'We know when a person will be available to reply.',
    why: 'Customers should be told honestly when to expect an answer.',
  },
  {
    id: 'history',
    text: 'We can look at past conversations to see what customers really ask.',
    why: 'Real wording from your customers beats guesses.',
  },
  {
    id: 'measure',
    text: 'We have a way to tell whether it is working, such as fewer repeat questions or faster replies.',
    why: 'A goal you can check keeps the project honest.',
  },
  {
    id: 'review',
    text: 'Someone will read a sample of real conversations each week after launch.',
    why: 'Customers always find cases nobody planned for, and the assistant improves when someone reads them.',
  },
];

@Component({
  selector: 'app-ai-readiness',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './ai-readiness.component.html',
})
export class AiReadinessComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly lead = inject(LeadService);

  readonly ArrowRightIcon = ArrowRight;
  readonly items = ITEMS;
  readonly checked = signal<ReadonlySet<string>>(new Set());

  readonly score = computed(() => this.checked().size);

  readonly verdict = computed(() => {
    const score = this.score();
    if (score >= 8) {
      return {
        title: 'You look ready',
        text: 'You have the basics an assistant needs. A small pilot on one set of questions is a sensible next step, so you see how it behaves before going further.',
      };
    }
    if (score >= 4) {
      return {
        title: 'Nearly there',
        text: 'You have some of what you need. Fix the unticked items first, especially who takes over a conversation and who keeps the answers up to date. A short discovery step can help you decide.',
      };
    }
    return {
      title: 'Start smaller',
      text: 'An assistant may not be the right first step yet. Collect your common questions and decide who answers them. That groundwork helps whichever way you go, and we will tell you honestly if something simpler suits you better.',
    };
  });

  toggle(id: string, event: Event): void {
    const next = new Set(this.checked());
    if ((event.target as HTMLInputElement).checked) next.add(id);
    else next.delete(id);
    this.checked.set(next);
  }

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'readiness-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'AI assistant readiness checklist', item: `${SITE.url}/ai-assistant-readiness-checklist` },
      ],
    });
  }

  enquire(): void {
    this.lead.service.set('AI Chatbots & AI Agents');
    this.lead.suggest(
      `I ticked ${this.score()} of ${ITEMS.length} on your AI assistant readiness checklist and would like to talk about a pilot.`,
    );
  }
}
