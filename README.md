# Sergio Campos Delgado — Interactive Portfolio & CV

[![English](https://img.shields.io/badge/lang-English-10F5A0?style=flat-square)](README.md)
[![Español](https://img.shields.io/badge/lang-Espa%C3%B1ol-11161d?style=flat-square)](README.es.md)

[![React 19](https://img.shields.io/badge/React-19-10F5A0?style=flat-square&logo=react&logoColor=08090B)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-729B1B?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker ARM64](https://img.shields.io/badge/Docker-linux%2Farm64-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)

Personal portfolio and interactive CV built with **React 19**, **TypeScript**, **Vite 7**, **Tailwind CSS v4**, and **Framer Motion**. Designed to present real projects, technical trade-offs, and language-aware PDF resumes across **English** and **Spanish**.

> **Languages:** [English](README.md) · [Español](README.es.md)

---

## Architecture & Engineering Decisions

- **Bilingual i18n (`ES / EN`) without external bloat:** lightweight React context (`LanguageContext`) with browser-language detection, `<html lang>` synchronization, and `localStorage` persistence.
- **Dual-Profile Lens Switcher:** dynamically adapts the hero and narrative between _Full Stack Developer_ and _Electricity Market Operator_, matching the active language and profile directly to its corresponding PDF CV ([`public/cv/`](public/cv/)).
- **Theme System (`Dark / Light`) with Dedicated Chrome:** CSS custom properties (`@custom-variant dark`, including `--surface-chrome` for clear Navbar/Footer separation) paired with an inline `<head>` script to eliminate flash-of-unstyled-theme.
- **Reusable Categorized `TechCarousel`:** single source of truth (`TECH_STACK_SLIDES` in `src/data/techIcons.ts`) driving both the Hero (`compact`) and Stack (`large`) carousels across 5 categories (`Frontend`, `Backend`, `Data`, `Cloud`, `Testing & Ops`) using local SVG brand assets in [`public/tech/`](public/tech/) with zero external CDN runtime dependencies.
- **Accessible Case-Study Modals:** portaled above the sticky navbar (`createPortal`) with scroll lock, `Escape` handling, and responsive mobile-first layouts explaining _why_ each project was built and key architectural decisions (e.g., SSE vs. WebSockets, Redis caching, serverless OCI provisioning).
- **Clean Section Navigation:** smooth `scrollIntoView` scrolling via `scrollToSection()` without polluting the URL with `#hash` fragments.

---

## Project Structure

```text
src/
├── components/
│   ├── common/      # Modal, Reveal, SectionHeading, SocialIconButtons, TechBadge, TechIcon
│   ├── layout/      # Navbar (responsive drawer, scroll progress, ES/EN & theme toggles), Footer
│   └── sections/    # Hero, TechCarousel, About, Experience, Projects, ProjectModal, Skills, Contact
├── context/         # LanguageContext & ThemeContext
├── data/            # Strictly typed bilingual content (profile, projects, translations, techIcons)
├── utils/           # assetUrl (BASE_URL-safe paths), scrollToSection
└── __tests__/       # Vitest + React Testing Library integration tests
```

---

## Quality Gates & Testing

Automated checks run locally and gate the deployment pipeline in GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

```bash
pnpm install
pnpm check        # TypeScript (tsc --noEmit) + ESLint + Prettier + Vitest with v8 coverage
pnpm build        # Code-split production bundle to dist/
```

---

## Deployment (Linux ARM64 + Docker + Nginx + Let's Encrypt)

The application ships as a multi-stage container (`node:22-alpine` builder → `nginx:1.27-alpine` runtime) targeting `linux/arm64`:

1. **Nginx hardening & caching ([`nginx.conf`](nginx.conf)):** security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), gzip compression, 1-year `immutable` cache for hashed `/assets/`, `/healthz` endpoint, and SPA fallback.
2. **Isolated Compose stack ([`docker-compose.prod.yml`](docker-compose.prod.yml)):** attaches to the shared external `servicios_net` network without exposing host ports, fronted by **Nginx Proxy Manager** with automated **Let's Encrypt TLS** certificates and grouped under `servicios` in **Dozzle**.
3. **Automated CI/CD ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):** runs quality gates (`ci`), builds and pushes `linux/arm64` images to GHCR, and deploys over SSH (`GHCR_TOKEN` optional login + `docker compose -p servicios up -d --no-deps portfolio`) without touching sibling containers. See [`deploy/NPM_SETUP.md`](deploy/NPM_SETUP.md).

---

## License

[MIT](LICENSE) © Sergio Campos Delgado
