import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { AssistantDemoComponent } from '../assistant-demo/assistant-demo.component';
import { MarqueeComponent } from '../marquee/marquee.component';
import { IndustriesComponent } from '../industries/industries.component';
import { ServicesComponent } from '../services/services.component';
import { PortfolioComponent } from '../portfolio/portfolio.component';
import { ProcessComponent } from '../process/process.component';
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
    ProcessComponent,
    EngagementComponent,
    FaqComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    @defer (on viewport; prefetch on idle) {
      <app-assistant-demo />
    } @placeholder {
      <div class="min-h-[36rem] lg:min-h-[30rem]" aria-hidden="true"></div>
    }
    <app-marquee />
    <app-services />
    <app-industries />
    <app-portfolio />
    <app-process />
    <app-engagement />
    <app-faq />
    <app-contact />
  `,
})
export class HomeComponent {}
