/**
 * Single source of truth for portfolio content.
 *
 * Every LinkedIn button on the site reads LINKEDIN_URL below.
 * Leave it empty and the buttons show a "link coming soon" toast.
 */
export const LINKEDIN_URL: string = 'https://www.linkedin.com/in/rajakumarsaravanan';
export const GITHUB_URL = 'https://github.com/rajakumar1099';

export interface SkillGroup {
  id: string;
  label: string;
  note?: string;
  skills: string[];
}

export interface Role {
  company: string;
  title: string;
  period: string;
  badge?: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  kind: string;
}

export const PROFILE = {
  name: 'Rajakumar',
  title: 'Angular Developer',
  titleLine: 'Angular Developer | Angular, TypeScript, RxJS, NgRx',
  location: 'Madurai, Tamil Nadu, India',
  email: 'rajakumarsaravanan@gmail.com',
  noticePeriod: '45 days',
  summary:
    'Angular Developer with 6.5 years of experience developing scalable enterprise web applications, with strong expertise in Angular (versions 12 through the latest), TypeScript, JavaScript, HTML5, CSS3, RxJS, and NgRx, supported by Core Java basics and Java / Spring Boot REST API exposure. Skilled in building responsive, high-performance user interfaces and integrating REST APIs. Experienced in real-time features using Server-Sent Events (SSE) and WebSockets, multi-tenant authorization, debugging, problem-solving, and application performance optimization. Good understanding of microservices architecture and API integration, with hands-on experience in Git, CI/CD pipelines, and Agile / Scrum delivery. Skilled in AI-assisted development using Muse, Microsoft 365 Copilot, Claude, and Gemini for writing tests and managing code, with hands-on experience writing Playwright UI test cases using MCP tools.',
  strengths: [
    {
      heading: 'Angular at the core',
      text: 'Scalable enterprise interfaces with Angular, TypeScript, RxJS and NgRx — dashboards, search and filter flows, and data-heavy screens that stay fast.',
    },
    {
      heading: 'Real-time by default',
      text: 'Live updates with Server-Sent Events and WebSockets, plus multi-tenant authorization and careful session handling.',
    },
    {
      heading: 'AI-assisted, test-backed',
      text: 'Muse, Microsoft 365 Copilot, Claude and Gemini in the daily workflow, with unit testing in Jasmine, Karma and Jest, plus Playwright UI tests written using MCP tools.',
    },
  ],
  stats: [
    { value: 6.5, suffix: '', label: 'Years of experience' },
    { value: 3, suffix: '', label: 'Companies' },
    { value: 4, suffix: '', label: 'Awards' },
    { value: 45, suffix: ' days', label: 'Notice period' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['Angular (12 → latest)', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3 (Flexbox, Grid)', 'RxJS', 'NgRx (Redux)', 'Angular Material', 'PrimeNG', 'Tailwind CSS', 'Bootstrap', 'ngx-bootstrap', 'JSP', 'jQuery'],
  },
  {
    id: 'backend',
    label: 'Backend & Database',
    note: 'Supporting exposure',
    skills: ['Java', 'Core Java (OOP, Collections, Exception Handling)', 'Spring Boot', 'Spring MVC', 'RESTful APIs', 'API Integration', 'JPA / Hibernate', 'SQL', 'PostgreSQL', 'Node.js', 'JSON'],
  },
  {
    id: 'security',
    label: 'Security & Real-Time',
    skills: ['Server-Sent Events (SSE)', 'WebSockets', 'Multi-Tenant Access Validation', 'Tenant-Scoped Authorization', 'Session and Authentication Handling'],
  },
  {
    id: 'cloud',
    label: 'Cloud, Containers & CI/CD',
    skills: ['Docker', 'Docker Compose', 'Ubuntu Server (Linux)', 'Microsoft Azure (AZ-900)', 'Jenkins', 'Azure DevOps', 'CI/CD Pipelines'],
  },
  {
    id: 'tools',
    label: 'Tools & Practices',
    skills: ['Git', 'Bitbucket', 'Jira', 'VS Code', 'Eclipse', 'Agile / Scrum', 'Debugging', 'Performance Optimization'],
  },
  {
    id: 'ai',
    label: 'AI-Assisted Development & Testing',
    skills: ['Muse', 'Microsoft 365 Copilot', 'Claude', 'Gemini', 'Playwright', 'Jasmine', 'Karma', 'Jest', 'Unit Testing', 'MCP (Model Context Protocol)', 'UI Automation Testing'],
  },
];

export const ROLES: Role[] = [
  {
    company: 'Atos',
    title: 'Consultant',
    period: 'May 2023 – Present',
    badge: 'Notice period: 45 days',
    highlights: [
      'Develop Angular and TypeScript user interfaces for scalable web applications, including dashboards, search and filter interfaces, and data export features.',
      'Support Java, Spring Boot, and Spring MVC backend services and REST APIs, including JSP views and API integration for enterprise application features.',
      'Applied Core Java basics (OOP, Collections, Exception Handling) while supporting Java and Spring Boot REST API development and debugging.',
      'Implemented Server-Sent Events (SSE) for real-time status notifications and live application updates.',
      'Use AI-assisted development tools (Muse, Microsoft 365 Copilot, Claude, Gemini) to write tests, review and manage code, and improve development productivity.',
      'Wrote Playwright test cases for UI testing using MCP tools to validate user flows and improve application quality.',
      'Handled session and authentication handling, multi-tenant access validation, and tenant-scoped authorization to secure application access.',
      'Worked with JPA / Hibernate and SQL for schema changes and database configuration, and supported health checks, monitoring, reliability fixes, debugging, and performance optimization.',
    ],
  },
  {
    company: 'Capgemini Engineering',
    title: 'Professional Engineer - I (B1)',
    period: 'August 2021 – May 2023',
    highlights: [
      'Built responsive web applications using Angular, TypeScript, HTML5, and CSS3 with Flexbox and Grid.',
      'Used NgRx (Redux) and RxJS observables to manage application state and real-time data streams.',
      'Implemented Angular Routing, lazy loading, and code-splitting to improve application performance and navigation.',
      'Integrated WebSockets for bidirectional real-time updates and notifications, with REST API integration.',
      'Used Core Java basics to understand backend REST API contracts and support frontend-backend integration and debugging.',
      'Worked in an Agile team using Jira and Git, with Jenkins CI and automated deployment as part of CI/CD pipelines.',
    ],
  },
  {
    company: 'Hitasoft Technologies',
    title: 'Software Engineer',
    period: 'June 2020 – August 2021',
    highlights: [
      'Developed mobile and web chat user interfaces with voice messaging, Giphy GIFs, live geolocation, and media attachments.',
      'Integrated asynchronous REST APIs using OkHttp, Retrofit, and Volley.',
      'Applied MVVM architecture and XML UI layouts, working with Android Activity and Fragment lifecycle, and optimized memory and UI bottlenecks for better performance.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Clinic Management and POS Billing Platform',
    kind: 'Laya Advanced Homoeo Care',
    description:
      'Angular, Spring Boot, PostgreSQL, Docker, and Ubuntu Server application for patient visits, POS billing, and medicine inventory, deployed with Docker on a self-hosted Ubuntu server with nightly Google Sheets sync.',
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Docker', 'Ubuntu Server'],
  },
  {
    name: 'AI-Assisted Homeopathy Repertory and Remedy Analysis Web App',
    kind: 'AI web application',
    description:
      'Angular and TypeScript web application using vector embeddings and the Gemini API for structured symptom analysis and remedy insights.',
    stack: ['Angular', 'TypeScript', 'Vector Embeddings', 'Gemini API'],
  },
];

export const EDUCATION = {
  degree: 'B.E. Electronics and Communication Engineering',
  school: 'Sethu Institute of Technology, Kariapatti',
  period: '2016–2020',
};

export const CERTIFICATION = {
  name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
  date: 'December 2025',
};

export const AWARDS: string[] = [
  'Rising Star Accolade – Atos (July 2026)',
  'Bronze Accolade – Atos (June 2025)',
  'Outstanding Contribution in Delivery – Capgemini Engineering (Q4 2022)',
  'Star Award – Capgemini Engineering (Q3 2022)',
];
