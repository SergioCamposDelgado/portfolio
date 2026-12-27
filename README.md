# Sergio Campos Delgado — Interactive Portfolio & CV

[![CI](https://github.com/SergioCamposDelgado/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/SergioCamposDelgado/portfolio/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/SergioCamposDelgado/portfolio/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/SergioCamposDelgado/portfolio/actions/workflows/deploy-pages.yml)
[![React 19](https://img.shields.io/badge/React-19-10F5A0?style=flat-square&logo=react&logoColor=08090B)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker ARM64](https://img.shields.io/badge/Docker-linux%2Farm64-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)

Personal portfolio and interactive CV built with **React 19**, **TypeScript**, **Vite 7**, **Tailwind CSS v4**, and **Framer Motion**. Designed to reflect real-time operations and clean engineering craft across both **Spanish** and **English**.

> **Live Demo (GitHub Pages):** `https://sergiocamposdelgado.github.io/portfolio/`

---

## Highlights

- **Bilingual (ES / EN)** with instant switching, browser-language fallback, and `localStorage` persistence.
- **Dual-Profile Lens Switcher:** dynamically adapts the hero and bio between _Full Stack Engineer_ and _Electricity Market Operator_ perspectives.
- **Dark & Light Themes** engineered from CSS custom properties with flash-free pre-mount hydration.
- **Interactive Project Case Studies:** filterable grid with portaled architecture modals (keyboard `Escape`, scroll lock, accessible ARIA roles).
- **Tailored PDF CV Downloads:** direct selector for both the Full Stack Developer and Electricity Market Operator CV editions.
- **Motion with Restraint:** scroll progress rail, staggered section reveals, animated `layoutId` pills, and full `prefers-reduced-motion` support.
- **Production-Ready Infrastructure:** strict CI pipeline, multi-stage Docker image for `linux/arm64`, security-hardened Nginx config, and dual auto-deploy workflows (GitHub Pages + Oracle Cloud ARM64 server via GHCR/SSH).

---

## Project Structure

```text
src/
├── components/
│   ├── common/      # Reusable UI primitives (Modal, Reveal, SectionHeading, CvDownloadModal)
│   ├── layout/      # Navbar (overlay mobile menu, ES/EN & theme toggles), Footer
│   └── sections/    # Hero, TelemetryWidget, About, Experience, Projects, Skills, Contact
├── context/         # LanguageContext & ThemeContext with safe storage persistence
├── data/            # Bilingual structured content (profile, experience, projects, translations)
├── hooks/           # useLiveClock (Europe/Madrid)
├── utils/           # assetUrl (BASE_URL-safe asset resolution)
└── __tests__/       # Vitest + React Testing Library test suite
```

---

## Local Development

```bash
pnpm install
pnpm dev
```

### Quality Gates

```bash
pnpm check        # TypeScript + ESLint + Prettier + Vitest coverage
pnpm build        # Production build to dist/
```

---

## Deployment

Every push to `main` automatically runs:

1. **CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)): typecheck, lint, format check, unit tests with coverage, and build verification.
2. **GitHub Pages** ([`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)): zero-config live static hosting.
3. **ARM64 Docker Server** ([`.github/workflows/deploy-server.yml`](.github/workflows/deploy-server.yml)): builds and pushes `linux/arm64` image to GHCR, then deploys over SSH to an isolated Docker Compose stack when server secrets are configured. See [`deploy/NPM_SETUP.md`](deploy/NPM_SETUP.md).

---

## License

[MIT](LICENSE) © Sergio Campos Delgado
