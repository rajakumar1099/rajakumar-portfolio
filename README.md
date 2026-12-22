# Rajakumar — Portfolio

Personal portfolio website for **Rajakumar**, an Angular Developer based in
Madurai, Tamil Nadu, India, with 6+ years of experience building scalable
enterprise web applications with Angular, TypeScript, RxJS, and NgRx.

Live site: https://rajakumar.pro (self-hosted with Docker + Cloudflare Tunnel)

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

## Deployment (Docker + Cloudflare Tunnel)

The site is self-hosted on a home server with Docker and exposed to the
internet through a Cloudflare Tunnel — no open ports or static IP needed.
Two containers run via `docker-compose.yml`:

- **portfolio** — multi-stage Docker build (Node 24 → nginx) serving the
  Angular app; bound to `0.0.0.0:8081` on the server, so it is reachable
  on the local network at http://192.168.1.18:8081 (port 8080 is already
  used by another app on this server).
- **cloudflared** — Cloudflare Tunnel connector; public traffic for
  `rajakumar.pro` arrives through the tunnel to `portfolio:80`.

### Prerequisites

- `rajakumar.pro` DNS managed by Cloudflare.
- Docker Engine + Docker Compose plugin installed on the server.

### 1. Create the Cloudflare Tunnel (one time)

1. Cloudflare dashboard → **Zero Trust → Networks → Tunnels → Create a
   tunnel** → choose **Cloudflared**, name it (e.g. `rajakumar-portfolio`).
2. Copy the tunnel **token** shown in the install command.
3. In the tunnel's **Public Hostname** tab, add:
   - Subdomain: *(blank)*, Domain: `rajakumar.pro`
   - Type: `HTTP`, URL: `portfolio:80`
   - Optionally repeat with subdomain `www` pointing to the same service.

### 2. Run it on the server

```bash
ssh Rajakumar1099@192.168.1.18

git clone https://github.com/rajakumar1099/rajakumar-portfolio.git
# (or, if already cloned: cd rajakumar-portfolio && git pull)
cd rajakumar-portfolio

cp .env.example .env
nano .env          # paste the real TUNNEL_TOKEN

docker compose up -d --build
docker compose ps
docker compose logs -f cloudflared   # check the tunnel connects
curl -I http://127.0.0.1:8081        # local check
```

Then open **https://rajakumar.pro**, or http://192.168.1.18:8081 from any
device on the local network.

### Using an already-running cloudflared container

If a `cloudflared` container (e.g. `cloudflared_tunnel`) is already running
on the server for an existing tunnel, don't start the `cloudflared` service
from this compose file. Run only the portfolio:

```bash
docker compose up -d --build portfolio
curl -I http://127.0.0.1:8081        # local check
```

The portfolio is also reachable on the local network at
http://192.168.1.18:8081. In the existing tunnel's **Public Hostname**
tab, add `rajakumar.pro` → Type `HTTP`, URL `192.168.1.18:8081`
(optionally repeat for `www`). `localhost` will not work from inside the
cloudflared container.

Alternatively, attach the existing cloudflared container to this project's
network and point the Public Hostname at the portfolio container by name:

```bash
docker network connect rajakumar-portfolio_default cloudflared_tunnel
```

Then use URL `rajakumar-portfolio:80` instead.

### Updating

```bash
cd rajakumar-portfolio
git pull
docker compose up -d --build
```

or simply `./deploy.sh`.

> The real tunnel token lives only in `.env` on the server — it is
> git-ignored and must never be committed.

### Alternative: GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`, added manually)
can also build with `--base-href /rajakumar-portfolio/` and deploy to GitHub
Pages after enabling **Settings → Pages → Source: GitHub Actions**.
