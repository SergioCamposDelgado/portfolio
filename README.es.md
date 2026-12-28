# Sergio Campos Delgado — Portfolio y CV Interactivo

[![English](https://img.shields.io/badge/lang-English-11161d?style=flat-square)](README.md)
[![Español](https://img.shields.io/badge/lang-Espa%C3%B1ol-10F5A0?style=flat-square)](README.es.md)

[![React 19](https://img.shields.io/badge/React-19-10F5A0?style=flat-square&logo=react&logoColor=08090B)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-729B1B?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker ARM64](https://img.shields.io/badge/Docker-linux%2Farm64-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)

Portfolio personal y currículum interactivo construido con **React 19**, **TypeScript**, **Vite 7**, **Tailwind CSS v4** y **Framer Motion**. Diseñado para presentar proyectos reales, decisiones de arquitectura y currículums en PDF adaptados tanto en **español** como en **inglés**.

> **Idiomas:** [English](README.md) · [Español](README.es.md)

---

## Arquitectura y decisiones técnicas

- **Internacionalización (`ES / EN`) sin dependencias externas:** contexto ligero (`LanguageContext`) con detección automática del idioma del navegador, sincronización de `<html lang>` y persistencia en `localStorage`.
- **Selector de enfoque dual:** adapta dinámicamente el Hero y el resumen entre _Ingeniería Full Stack_ y _Mercado Eléctrico_, enlazando automáticamente el idioma y perfil activos con su CV en PDF ([`public/cv/`](public/cv/)).
- **Sistema de temas (`Oscuro / Claro`) con barras diferenciadas:** variables CSS (`@custom-variant dark`, incluyendo `--surface-chrome` para diferenciar Navbar y Footer) junto con un script inicial en `<head>` que evita parpadeos al cargar.
- **Carrusel reutilizable `TechCarousel`:** fuente única de datos (`TECH_STACK_SLIDES` en `src/data/techIcons.ts`) compartida entre el Hero (`compact`) y la sección Stack (`large`) con 5 categorías (`Frontend`, `Backend`, `Datos`, `Cloud`, `Testing & Ops`) e iconos SVG locales en [`public/tech/`](public/tech/) sin depender de CDNs externos en ejecución.
- **Modales de caso de estudio accesibles:** renderizados en portal sobre la cabecera (`createPortal`) con bloqueo de scroll, cierre con `Escape` y diseño responsive adaptado a móvil, detallando el _porqué_ de cada proyecto y sus decisiones técnicas (SSE frente a WebSockets, caché en Redis, aprovisionamiento serverless en OCI).
- **Navegación limpia entre secciones:** desplazamiento suave mediante `scrollIntoView` (`scrollToSection()`) sin ensuciar la URL con fragmentos `#hash`.

---

## Estructura del proyecto

```text
src/
├── components/
│   ├── common/      # Modal, Reveal, SectionHeading, SocialIconButtons, TechBadge, TechIcon
│   ├── layout/      # Navbar (cajón móvil responsive, barra de scroll, ES/EN y tema), Footer
│   └── sections/    # Hero, TechCarousel, About, Experience, Projects, ProjectModal, Skills, Contact
├── context/         # LanguageContext y ThemeContext
├── data/            # Contenido bilingüe tipado (profile, projects, translations, techIcons)
├── utils/           # assetUrl (rutas seguras con BASE_URL), scrollToSection
└── __tests__/       # Tests de integración con Vitest + React Testing Library
```

---

## Calidad de código y testing

Las validaciones automáticas se ejecutan en local y bloquean el despliegue en GitHub Actions si hay fallos ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

```bash
pnpm install
pnpm check        # TypeScript (tsc --noEmit) + ESLint + Prettier + Vitest con cobertura v8
pnpm build        # Bundle de producción optimizado en dist/
```

---

## Despliegue (Linux ARM64 + Docker + Nginx + Let's Encrypt)

La aplicación se empaqueta como contenedor multi-etapa (`node:22-alpine` → `nginx:1.27-alpine`) para arquitectura `linux/arm64`:

1. **Nginx endurecido y caché ([`nginx.conf`](nginx.conf)):** cabeceras de seguridad (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), compresión gzip, caché `immutable` de 1 año en `/assets/`, endpoint `/healthz` y fallback SPA.
2. **Stack aislado con Docker Compose ([`docker-compose.prod.yml`](docker-compose.prod.yml)):** conectado a la red externa compartida `servicios_net` sin exponer puertos en el host, detrás de **Nginx Proxy Manager** con certificados **Let's Encrypt TLS** automáticos y agrupado bajo `servicios` en **Dozzle**.
3. **CI/CD automático ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):** ejecuta primero las puertas de calidad (`ci`), compila y publica la imagen `linux/arm64` en GHCR y despliega por SSH (`GHCR_TOKEN` opcional + `docker compose -p servicios up -d --no-deps portfolio`) sin afectar al resto de contenedores del servidor. Más detalle en [`deploy/NPM_SETUP.md`](deploy/NPM_SETUP.md).

---

## Licencia

[MIT](LICENSE) © Sergio Campos Delgado
