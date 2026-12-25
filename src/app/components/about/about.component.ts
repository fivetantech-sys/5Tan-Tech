import { Component, DestroyRef, OnInit, inject, DOCUMENT } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, Mail, MessageCircle } from 'lucide-angular';
import { addStructuredData } from '../../content/structured-data';
import { CASE_STUDIES } from '../../content/case-studies';
import { SITE, STATS } from '../../content/site';
import { TEAM } from '../../content/team';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './about.component.html',
})
export class AboutComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  readonly ArrowRightIcon = ArrowRight;
  readonly MailIcon = Mail;
  readonly ChatIcon = MessageCircle;
  readonly site = SITE;
  readonly team = TEAM;
  readonly studies = CASE_STUDIES;
  /** The discovery offer has its own section, so the facts row keeps to the three track-record figures. */
  readonly facts = STATS.filter((stat) => stat.label !== 'Discovery package');

  readonly beliefs = [
    {
      title: 'Problem first',
      text: 'We start with what slows your business down, then choose the technology. Not the other way round.',
    },
    {
      title: 'Small first steps',
      text: 'Our starter packages have a set scope and a clear deliverable, so you can see how we work before committing to more.',
    },
    {
      title: 'You own the product',
      text: 'We build the product to solve your problem, and when the project is complete it belongs to you.',
    },
    {
      title: 'Plain language',
      text: 'We explain choices in words a business owner can use, and we say so when we do not know.',
    },
  ];

  readonly ways = [
    'Remote, working with clients worldwide.',
    'Monday to Friday, working asynchronously across time zones.',
    'A working build to try every two weeks, so you decide what comes next.',
    'A project manager who owns your delivery, so you always know what is done and what is next.',
    '30 days of support after launch.',
  ];

  ngOnInit(): void {
    addStructuredData(this.document, this.destroyRef, 'about-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE.url}/about` },
          ],
        },
        {
          '@type': 'AboutPage',
          '@id': `${SITE.url}/about#page`,
          url: `${SITE.url}/about`,
          name: 'About 5Tan Solutions',
          about: { '@id': `${SITE.url}/#organization` },
        },
      ],
    });
  }
}
