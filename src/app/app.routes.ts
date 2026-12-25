import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SERVICE_PAGES } from './content/service-pages';
import { CASE_STUDIES } from './content/case-studies';
import { ARTICLE_META } from './content/article-meta';
import { INDUSTRY_META } from './content/industry-meta';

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
    path: 'insights',
    loadComponent: () =>
      import('./components/insights/insights.component').then((m) => m.InsightsComponent),
    title: 'Insights for Software Buyers | 5Tan Solutions',
    data: {
      description: 'Plain-language guides from 5Tan Solutions for people who are buying or running software.',
    },
  },
  ...ARTICLE_META.map((article) => ({
    path: `insights/${article.slug}`,
    loadComponent: () =>
      import('./components/article/article.component').then((m) => m.ArticleComponent),
    title: article.pageTitle,
    data: { slug: article.slug, description: article.description },
  })),
  {
    path: 'industries',
    loadComponent: () =>
      import('./components/industries-index/industries-index.component').then((m) => m.IndustriesIndexComponent),
    title: 'Software for Your Industry | 5Tan Solutions',
    data: {
      description:
        'See what 5Tan Solutions builds for libraries, schools, restaurants, non-profits, artists, clinics and growing companies, with a real project for each.',
    },
  },
  ...INDUSTRY_META.map((page) => ({
    path: `industries/${page.slug}`,
    loadComponent: () =>
      import('./components/industry-page/industry-page.component').then((m) => m.IndustryPageComponent),
    title: page.pageTitle,
    data: { slug: page.slug, description: page.description },
  })),
  {
    path: 'which-software-do-i-need',
    loadComponent: () =>
      import('./components/software-quiz/software-quiz.component').then((m) => m.SoftwareQuizComponent),
    title: 'Which Software Do I Need? | 5Tan Solutions',
    data: {
      description:
        'Answer four short questions and get a plain suggestion of the kind of software help that fits your business, and a sensible first step.',
    },
  },
  {
    path: 'ai-assistant-readiness-checklist',
    loadComponent: () =>
      import('./components/ai-readiness/ai-readiness.component').then((m) => m.AiReadinessComponent),
    title: 'AI Assistant Readiness Checklist | 5Tan Solutions',
    data: {
      description:
        'Ten quick questions to check whether your business is ready for an AI assistant, with an honest score and what to fix first.',
    },
  },
  {
    path: 'glossary',
    loadComponent: () => import('./components/glossary/glossary.component').then((m) => m.GlossaryComponent),
    title: 'Software Glossary in Plain English | 5Tan Solutions',
    data: {
      description:
        'Software terms explained in plain English for business owners: API, MVP, ERP, SaaS, CI/CD, no-code and more, from 5Tan Solutions.',
    },
  },
  {
    path: 'start-a-project',
    loadComponent: () =>
      import('./components/start-project/start-project.component').then((m) => m.StartProjectComponent),
    title: 'Start a Project Brief | 5Tan Solutions',
    data: {
      description:
        'Describe your idea in two minutes. Your brief goes to our contact form, where you review it and send it yourself. Nothing is sent from this page.',
    },
  },
  {
    path: 'review',
    loadComponent: () => import('./components/review/review.component').then((m) => m.ReviewComponent),
    title: 'Share Your Feedback | 5Tan Solutions',
    data: {
      noindex: true,
      description: 'A short form for 5Tan Solutions clients to give honest feedback. Nothing is published without your permission.',
    },
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then((m) => m.AboutComponent),
    title: 'About 5Tan Solutions | Software & AI Studio',
    data: {
      description:
        '5Tan Solutions is a remote software and AI studio. See how we think, how we work and the real projects we have built for clients worldwide.',
    },
  },
  {
    path: 'automation-calculator',
    loadComponent: () =>
      import('./components/automation-calculator/automation-calculator.component').then(
        (m) => m.AutomationCalculatorComponent,
      ),
    title: 'Business Automation Cost Calculator | 5Tan Solutions',
    data: {
      description:
        'Estimate what repetitive manual work costs your business each year and how much team time automation could free up. A calculator from 5Tan Solutions.',
    },
  },
  {
    path: 'you-own-the-product',
    loadComponent: () =>
      import('./components/ownership/ownership.component').then((m) => m.OwnershipComponent),
    title: 'You Own the Product We Build | 5Tan Solutions',
    data: {
      description:
        'At 5Tan Solutions, the product we build for you is yours. See how we start small, show progress every two weeks and keep you in control.',
    },
  },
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
