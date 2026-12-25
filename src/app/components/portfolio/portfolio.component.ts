import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, ExternalLink, GraduationCap } from 'lucide-angular';
import { RevealDirective } from '../../directives/reveal.directive';
import { LeadService } from '../../services/lead.service';
import { caseStudyPath } from '../../content/case-studies';

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  /** Without an image the card shows a plain cover with an icon. */
  image?: {
    src: string;
    /** Intrinsic size, so the browser reserves space before the image loads. */
    width: number;
    height: number;
  };
  demoLink?: string;
  /** Text for the demo link; defaults to "View live demo". */
  linkLabel?: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, RevealDirective],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css',
})
export class PortfolioComponent {
  private readonly lead = inject(LeadService);
  readonly ArrowRightIcon = ArrowRight;
  readonly ExternalLinkIcon = ExternalLink;
  readonly CoverIcon = GraduationCap;

  /** Projects shown before "View all": the six live ones, ordered by appeal to a business buyer. */
  readonly featured = 6;
  readonly showAll = signal(false);

  /** Live projects come first, then ordered by how closely they match what business buyers look for. */
  readonly projects: Project[] = [
    {
      title: 'Library Management System (PLAMS)',
      category: 'SaaS Product',
      description:
        'A library system for catalogues, loans and memberships, with public search so readers can find books near them.',
      tags: ['Laravel', 'MySQL', 'Dashboard'],
      image: { src: 'assets/portfolio/plams.webp', width: 900, height: 416 },
      demoLink: 'https://plams.5tansolution.com',
    },
    {
      title: 'MS Trade Hub',
      category: 'Client Project',
      description:
        'A website and sales admin for an architectural lighting and smart-home importer: product catalogue, enquiries, quotations and invoices.',
      tags: ['Laravel', 'Vue 3', 'TypeScript', 'Admin Portal'],
      image: { src: 'assets/portfolio/ms-trade-hub.webp', width: 900, height: 416 },
      demoLink: 'https://mstradehub.com',
    },
    {
      title: "Zehra's Canvas",
      category: 'Client Project',
      description:
        'An online gallery and shop for a calligraphy artist, with WhatsApp ordering, a see-it-on-your-wall preview and an admin panel for new paintings.',
      tags: ['PHP', 'SQLite', 'Admin Panel', 'SEO'],
      image: { src: 'assets/portfolio/zehras-canvas.webp', width: 900, height: 416 },
      demoLink: 'https://zehrascanvas.5tansolution.com',
    },
    {
      title: 'Al Rahim Zaika House',
      category: 'Mobile App',
      description:
        'A food ordering app for Al Raheem: customers order biryani, pulao and more for pickup or home delivery, and staff sign in to manage orders.',
      tags: ['Android', 'Google Play', 'Food Ordering', 'Delivery'],
      image: { src: 'assets/portfolio/al-rahim-zaika-house.webp', width: 900, height: 416 },
      demoLink: 'https://play.google.com/store/apps/details?id=com.alrahimzaikahouse',
      linkLabel: 'Get it on Google Play',
    },
    {
      title: 'Wee Wonders',
      category: "Children's Learning Website",
      description:
        'Stories, books and games that help children aged 3 to 7 grow kind, humble and curious, with guides for parents and teachers.',
      tags: ['Laravel', 'MySQL', 'Tailwind CSS', 'Admin Panel'],
      image: { src: 'assets/portfolio/wee-wonders.webp', width: 900, height: 416 },
      demoLink: 'https://weewonders.5tansolution.com',
    },
    {
      title: 'Falah Foundation',
      category: 'Non-profit Website',
      description:
        'The website of a Lahore foundation that has supported children with special needs since 2009, with online donations, a shop and volunteer sign-up. A new website and mobile app are in progress.',
      tags: ['WordPress', 'Elementor', 'GiveWP', 'WooCommerce'],
      image: { src: 'assets/portfolio/falah-foundation.webp', width: 900, height: 416 },
      demoLink: 'https://www.falahfoundation.org.pk/',
    },
    {
      title: '5Tan ERP Suite',
      category: 'Enterprise Product',
      description:
        'Finance, HR, procurement and operations in one system, with role-based dashboards and real-time reporting.',
      tags: ['Angular', 'Laravel', 'MySQL', 'REST API'],
      image: { src: 'assets/portfolio/erp-suite.jpg', width: 600, height: 400 },
    },
    {
      title: 'Healthcare Management System',
      category: 'Industry Solution',
      description:
        'Appointments, patient records and lab workflows connected, so clinic staff and doctors stay coordinated.',
      tags: ['Angular', 'Laravel', 'MySQL', 'Scheduling'],
      image: { src: 'assets/portfolio/healthcare.jpg', width: 600, height: 400 },
    },
    {
      title: 'School ERP Management System',
      category: 'Education Product',
      description:
        'Attendance, exams, fees and class communication in one portal, with performance insights for schools and institutes.',
      tags: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery'],
    },
    {
      title: 'Real Estate CRM Platform',
      category: 'Client Project',
      description:
        'Listings, lead pipelines and agent dashboards that show a real estate team where each deal stands.',
      tags: ['React', 'Laravel', 'CRM', 'Analytics'],
      image: { src: 'assets/portfolio/real-estate.jpg', width: 600, height: 400 },
    },
    {
      title: 'Logistics Tracking Dashboard',
      category: 'Operations Product',
      description:
        'Live shipment and fleet tracking, with route insights and delivery status on one dashboard.',
      tags: ['React', 'Mapbox', 'Node.js', 'WebSockets'],
      image: { src: 'assets/portfolio/logistics.jpg', width: 600, height: 400 },
    },
  ];

  readonly caseStudyPath = caseStudyPath;

  requestWalkthrough(title: string): void {
    this.lead.suggest(`I would like a walkthrough of the ${title}.`);
  }
}
