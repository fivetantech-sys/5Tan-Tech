import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, CheckCircle } from 'lucide-angular';
import { STATS } from '../../content/site';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckIcon = CheckCircle;
  /** The discovery package is an offer, not a result, so it is shown as a link instead. */
  readonly proof = STATS.filter((stat) => stat.label !== 'Discovery package');
  readonly assurances = ['Reply within 24 hours', 'NDA signed on request'];
}
