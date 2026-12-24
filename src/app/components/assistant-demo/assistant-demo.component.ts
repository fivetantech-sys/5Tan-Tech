import { Component, ElementRef, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Bot, RotateCcw } from 'lucide-angular';
import { LeadService } from '../../services/lead.service';

type Sender = 'you' | 'bot' | 'team';

interface Message {
  id: number;
  from: Sender;
  text: string;
}

interface Question {
  id: string;
  label: string;
  /** What the assistant says back. Scripted: this demo calls no AI service. */
  answer: string;
  /** Shown after the answer when a person should step in. */
  offerHandover: boolean;
}

/** A made-up shop, so no real client or data appears in the demo. */
const QUESTIONS: Question[] = [
  {
    id: 'order',
    label: 'Where is my order?',
    answer:
      'I can look that up in the order system. In this sample, order #1042 is packed and goes out for delivery tomorrow.',
    offerHandover: false,
  },
  {
    id: 'sunday',
    label: 'Do you deliver on Sundays?',
    answer:
      'The delivery policy I was given says deliveries run Monday to Saturday. It does not mention Sundays, and I would rather not guess. Shall I pass this to the team?',
    offerHandover: true,
  },
  {
    id: 'person',
    label: 'I want to speak to a person',
    answer: '',
    offerHandover: false,
  },
];

const HANDOVER_NOTE =
  'Of course. I am passing this conversation to the team with everything we have said, so you do not need to repeat yourself.';
const TEAM_REPLY = 'Hello, a team member here. I can see your messages above, so let me pick up from there.';

@Component({
  selector: 'app-assistant-demo',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './assistant-demo.component.html',
  styleUrl: './assistant-demo.component.css',
})
export class AssistantDemoComponent implements OnDestroy {
  readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly BotIcon = Bot;
  readonly ResetIcon = RotateCcw;

  readonly questions = QUESTIONS;
  readonly messages = signal<Message[]>([]);
  readonly typing = signal(false);
  readonly handedOver = signal(false);
  /** A person should step in: shows the hand-over button. */
  readonly canHandOver = signal(false);
  /** True while a reply is being played, so a second question cannot overlap. */
  readonly busy = signal(false);

  private readonly log = viewChild<ElementRef<HTMLElement>>('log');
  private timers: ReturnType<typeof setTimeout>[] = [];
  private nextId = 1;

  ask(question: Question): void {
    if (this.busy() || this.handedOver()) return;
    this.busy.set(true);
    this.canHandOver.set(false);
    this.add('you', question.label);

    if (question.id === 'person') {
      this.reply(() => this.handOver(false));
      return;
    }
    this.reply(() => {
      this.add('bot', question.answer);
      this.canHandOver.set(question.offerHandover);
      this.busy.set(false);
    });
  }

  handOver(userClicked = true): void {
    if (this.handedOver()) return;
    if (userClicked) {
      if (this.busy()) return;
      this.busy.set(true);
      this.add('you', 'Yes, please pass it on');
    }
    this.canHandOver.set(false);
    this.typing.set(false);
    this.later(() => {
      this.add('bot', HANDOVER_NOTE);
      this.handedOver.set(true);
      this.later(() => {
        this.typing.set(true);
        this.scroll();
        this.later(() => {
          this.typing.set(false);
          this.add('team', TEAM_REPLY);
          this.busy.set(false);
        }, this.delay(900));
      }, this.delay(500));
    }, this.delay(userClicked ? 700 : 0));
  }

  restart(): void {
    this.clearTimers();
    this.messages.set([]);
    this.typing.set(false);
    this.handedOver.set(false);
    this.canHandOver.set(false);
    this.busy.set(false);
  }

  startProject(): void {
    this.lead.service.set('AI Chatbots & AI Agents');
    this.lead.suggest('I would like an AI assistant for my business. ');
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  private reply(done: () => void): void {
    this.typing.set(true);
    this.scroll();
    this.later(() => {
      this.typing.set(false);
      done();
    }, this.delay(1000));
  }

  private add(from: Sender, text: string): void {
    this.messages.update((list) => [...list, { id: this.nextId++, from, text }]);
    this.scroll();
  }

  /** Waits are skipped for visitors who asked for less motion. */
  private delay(ms: number): number {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms;
  }

  private later(fn: () => void, ms: number): void {
    this.timers.push(setTimeout(fn, ms));
  }

  private clearTimers(): void {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  /** Keeps the newest message in view inside the chat box only; the page does not move. */
  private scroll(): void {
    this.later(() => {
      const el = this.log()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 0);
  }
}
