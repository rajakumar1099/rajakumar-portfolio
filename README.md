# Rajakumar — Portfolio

Personal portfolio website for **Rajakumar**, an Angular Developer based in
Madurai, Tamil Nadu, India, with 6+ years of experience building scalable
enterprise web applications with Angular, TypeScript, RxJS, and NgRx.

Live site (GitHub Pages): https://rajakumar1099.github.io/rajakumar-portfolio/

## Tech stack

- **Angular 22** — standalone components, signals, zoneless change detection
- **TypeScript** with strict templates
- **SCSS** — hand-written design system with light/dark themes (CSS custom
  properties), fully responsive layout, and scroll animations via
  `IntersectionObserver` that respect `prefers-reduced-motion`
- **Vitest** unit tests via the Angular builder
- No heavy UI library; icons are inline SVG

## Project structure

```
src/app/
  data/resume.data.ts        Typed resume content — single source of truth
  components/                Header, hero, about, skills, experience,
                             projects, credentials, contact
  directives/                Scroll-reveal and animated counters
  services/                  Theme, toast, and social-link handling
```

All portfolio content (summary, skills, experience, projects, education,
certification, awards) lives in `src/app/data/resume.data.ts`. Edit that file
to update the site.

### Updating the LinkedIn link

The LinkedIn URL is intentionally not guessed. Paste the exact profile URL
into the `LINKEDIN_URL` constant at the top of `src/app/data/resume.data.ts`
and every LinkedIn button on the site will use it. While it is empty, the
buttons show a "LinkedIn link coming soon" toast.

## Local development

Requires Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`.

```bash
npm install
npm start          # dev server at http://localhost:4200/
npm test           # unit tests (Vitest)
npm run build      # production build into dist/portfolio/browser
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which installs
dependencies with `npm ci`, builds with `--base-href /rajakumar-portfolio/`, and deploys
to GitHub Pages using the official Pages actions.

One-time setup in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.
