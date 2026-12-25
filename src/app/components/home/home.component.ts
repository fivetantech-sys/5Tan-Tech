import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { AssistantDemoComponent } from '../assistant-demo/assistant-demo.component';
import { MarqueeComponent } from '../marquee/marquee.component';
import { IndustriesComponent } from '../industries/industries.component';
import { ServicesComponent } from '../services/services.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { ClientReviewsComponent } from '../client-reviews/client-reviews.component';
import { ProcessComponent } from '../process/process.component';
import { StarterPackagesComponent } from '../starter-packages/starter-packages.component';
import { EngagementComponent } from '../engagement/engagement.component';
import { FaqComponent } from '../faq/faq.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AssistantDemoComponent,
    MarqueeComponent,
    ServicesComponent,
    IndustriesComponent,
    PortfolioComponent,
    ClientReviewsComponent,
    ProcessComponent,
    StarterPackagesComponent,
    EngagementComponent,
    FaqComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-assistant-demo />
    <app-marquee />
    <app-services />
    <app-industries />
    <app-portfolio />
    <app-client-reviews />
    <app-process />
    <app-starter-packages />
    <app-engagement />
    <app-faq />
    <app-contact />
  `,
})
export class HomeComponent {}
