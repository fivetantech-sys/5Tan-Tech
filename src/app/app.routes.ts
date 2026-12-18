import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SERVICE_PAGES } from './content/service-pages';
import { CASE_STUDIES } from './content/case-studies';

const loadLegal = () =>
  import('./components/legal/legal.component').then((m) => m.LegalComponent);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomeComponent,
    title: '5Tan Solutions | AI Automation, Software & Mobile Apps',
    data: {
      description:
        '5Tan Solutions designs, builds and supports custom software, AI assistants, mobile apps, cloud systems and Power BI dashboards worldwide.',
    },
  },
  ...SERVICE_PAGES.map((page) => ({
    path: `services/${page.slug}`,
    loadComponent: () =>
      import('./components/service-page/service-page.component').then((m) => m.ServicePageComponent),
    title: page.pageTitle,
    data: { slug: page.slug, description: page.description },
  })),
  ...CASE_STUDIES.map((study) => ({
    path: `work/${study.slug}`,
    loadComponent: () =>
      import('./components/case-study/case-study.component').then((m) => m.CaseStudyComponent),
    title: study.pageTitle,
    data: { slug: study.slug, description: study.description },
  })),
  {
    path: 'privacy',
    loadComponent: loadLegal,
    title: 'Privacy Policy | 5Tan Solutions',
    data: {
      page: 'privacy',
      description: 'How 5Tan Solutions handles information collected through this website.',
    },
  },
  {
    path: 'terms',
    loadComponent: loadLegal,
    title: 'Terms of Service | 5Tan Solutions',
    data: {
      page: 'terms',
      description: 'Terms that apply to your use of the 5Tan Solutions website, and how project agreements, intellectual property and liability are handled.',
    },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page not found | 5Tan Solutions',
    data: { noindex: true, description: 'This page does not exist.' },
  },
];
