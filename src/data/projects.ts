import type { LocalizedList, LocalizedText } from '@/data/profile';

export type ProjectCategory = 'all' | 'fullstack' | 'markets' | 'devops';
export type ProjectVisibility = 'production' | 'private' | 'open-source';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>[];
  visibility: ProjectVisibility;
  year: string;
  role: LocalizedText;
  featured: boolean;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  architecture: LocalizedList;
  challenges: LocalizedText;
  metrics: ProjectMetric[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentColor: 'emerald' | 'amber';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'botcoin',
    index: '01',
    title: 'BotCoin',
    subtitle: {
      es: 'Plataforma multi-tenant de trading spot en criptomonedas',
      en: 'Multi-tenant cryptocurrency spot trading platform',
    },
    category: ['fullstack', 'markets', 'devops'],
    visibility: 'private',
    year: '2026',
    role: {
      es: 'Arquitecto y desarrollador en solitario',
      en: 'Solo Architect & Full Stack Engineer',
    },
    featured: true,
    summary: {
      es: 'Terminal de trading spot conectada a Revolut X con claves Ed25519 cifradas con Fernet, transacciones ACID en MongoDB, Redis, WebSockets/SSE y 100% de cobertura de tests.',
      en: 'Spot trading terminal integrated with Revolut X featuring Fernet-encrypted Ed25519 keys, MongoDB ACID transactions, Redis, WebSockets/SSE, and 100% test coverage.',
    },
    description: {
      es: 'BotCoin es una plataforma personal multi-empresa diseñada con estándares de producción para operar en spot sobre la API de Revolut X. Cada tenant aísla sus credenciales criptográficas, entorno (sandbox o live) y permisos RBAC (admin, manager, user), con revocación instantánea de JWT mediante versionado de sesión y Kill Switch de emergencia.',
      en: 'BotCoin is a personal multi-tenant platform built to production standards for spot trading on the Revolut X API. Each tenant isolates cryptographic credentials, execution environment (sandbox or live), and RBAC permissions (admin, manager, user), with instant JWT revocation via session versioning and an emergency Kill Switch.',
    },
    highlights: {
      es: [
        'Cifrado simétrico Fernet en reposo para claves privadas Ed25519 (excluidas siempre de respuestas JSON).',
        'Transacciones ACID sobre MongoDB 8.0 Replica Set (rs0) para cambios críticos e invalidación atómica de sesiones.',
        'Terminal operativa en React 19 con órdenes límite Post-Only, balances en tiempo real, streaming SSE de logs y Kill Switch.',
        'Suite de calidad estricta: 100.00% de cobertura en Pytest (líneas y ramas) y Vitest, además de auditoría visual Playwright multi-resolución.',
        'Despliegue continuo multi-entorno (test / prod) en Oracle Cloud ARM64 mediante imágenes GHCR, SSH y Nginx Proxy Manager.',
      ],
      en: [
        'Fernet symmetric encryption at rest for Ed25519 private keys, strictly excluded from all JSON API responses.',
        'ACID transactions on a MongoDB 8.0 Replica Set (rs0) for sensitive updates and atomic session invalidation.',
        'React 19 trading terminal with Post-Only limit orders, live balances, SSE log streaming, and an emergency Kill Switch.',
        'Strict quality gates: 100.00% coverage in Pytest (lines & branches) and Vitest, plus multi-viewport Playwright visual audits.',
        'Multi-environment CI/CD (test / prod) targeting Oracle Cloud ARM64 via GHCR images, SSH, and Nginx Proxy Manager.',
      ],
    },
    architecture: {
      es: [
        'Backend modular FastAPI + Pydantic v2 + Motor (async MongoDB) + Redis 8.',
        'Frontend SPA React 19 + Vite 7 + Tailwind CSS v4 + Zustand + Axios con auto-refresh JWT.',
        'Aislamiento completo por proyectos Docker Compose en red externa compartida sin exponer puertos.',
      ],
      en: [
        'Modular FastAPI + Pydantic v2 + Motor (async MongoDB) + Redis 8 backend.',
        'React 19 + Vite 7 + Tailwind CSS v4 + Zustand + Axios SPA with automatic JWT refresh.',
        'Isolated Docker Compose stacks on a shared external network with zero host-exposed ports.',
      ],
    },
    challenges: {
      es: 'Garantizar precisión decimal estricta sin errores de coma flotante (Decimal de extremo a extremo), mantener 100% de cobertura real sin trampas y aislar despliegues en un servidor ARM64 compartido con otros servicios activos.',
      en: 'Enforcing strict decimal precision with zero floating-point drift (end-to-end Decimal), maintaining real 100% test coverage without hacks, and isolating deployments on a shared ARM64 server hosting active services.',
    },
    metrics: [
      { label: { es: 'Cobertura', en: 'Coverage' }, value: '100%' },
      { label: { es: 'Entornos', en: 'Environments' }, value: 'Test / Prod' },
      { label: { es: 'Arquitectura', en: 'Runtime' }, value: 'ARM64' },
    ],
    stack: [
      'React 19',
      'Tailwind v4',
      'Zustand',
      'FastAPI',
      'MongoDB 8',
      'Redis 8',
      'Ed25519',
      'WebSockets',
      'SSE',
      'Playwright',
      'Docker',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'energy-trading-platform',
    index: '02',
    title: 'Energy Trading Platform',
    subtitle: {
      es: 'Suite operativa en tiempo real para mercados eléctricos',
      en: 'Real-time operational suite for electricity markets',
    },
    category: ['fullstack', 'markets'],
    visibility: 'production',
    year: '2026',
    role: {
      es: 'Desarrollador Full Stack y Operador',
      en: 'Full Stack Developer & Operator',
    },
    featured: true,
    summary: {
      es: 'Plataforma corporativa en producción para seguimiento de mercados diarios (MD), intradiarios (ID1–ID3) y continuo (XBID), cálculo de garantías y analítica horaria en vivo vía SSE.',
      en: 'Production corporate platform for day-ahead (DA), intraday (ID1–ID3), and continuous (XBID) power markets, bid guarantee checks, and live hourly analytics over SSE.',
    },
    description: {
      es: 'Desarrollada y mantenida para Nova Energia Trading (anteriormente Ingebau). Consolida flujos de datos de mercado eléctrico en tiempo real con motores vectorizados en Pandas, paneles interactivos en React y filtrado/paginación totalmente delegados al servidor. Por motivos de confidencialidad no se muestra código fuente ni datos operativos.',
      en: 'Built and maintained for Nova Energia Trading (formerly Ingebau). Consolidates live electricity market feeds with vectorized Pandas engines, interactive React dashboards, and fully server-side filtering and pagination. Source code and operational data are private for confidentiality.',
    },
    highlights: {
      es: [
        'Streaming SSE de reportes horarios y estadísticas del mercado continuo (XBID) sin recarga de página.',
        'Calculadoras vectorizadas con Pandas para beneficio neto, deltas de energía y precios ponderados por periodo.',
        'Validador de ofertas Excel (MD/ID1–ID3) con comprobación automática de límites de potencia y garantías financieras.',
        'Arquitectura frontend por features (hooks como única fuente de verdad) con gráficos ApexCharts y Plotly.',
        'Contenedores Docker no-root con caché de BuildKit, proxy Nginx con DNS dinámico y CI/CD por SSH.',
      ],
      en: [
        'Live SSE streaming of hourly trading reports and continuous market (XBID) statistics without page reloads.',
        'Vectorized Pandas calculators for net P&L, energy deltas, and weighted market prices per delivery period.',
        'Excel bid-offer validator (DA/ID1–ID3) checking unit power limits and required financial guarantees.',
        'Feature-based React architecture (hooks as single source of truth) with ApexCharts and Plotly visualizations.',
        'Non-root Docker containers using BuildKit cache mounts, resilient Nginx proxying, and SSH-driven CI/CD.',
      ],
    },
    architecture: {
      es: [
        'Backend en capas (api / application / domain / infrastructure / repository / calculators) en FastAPI + MongoDB + Redis.',
        'Integración con servicios Java (Spring Boot) y APIs externas del mercado eléctrico.',
        'RBAC granular (admin, manager, user) y auditoría en tiempo real.',
      ],
      en: [
        'Layered backend (api / application / domain / infrastructure / repository / calculators) on FastAPI + MongoDB + Redis.',
        'Integration with Java (Spring Boot) services and external electricity market APIs.',
        'Granular RBAC (admin, manager, user) and real-time audit logging.',
      ],
    },
    challenges: {
      es: 'Responder en tiempo real dentro de las ventanas ajustadas del mercado eléctrico mientras se eliminaban cuellos de botella manuales y se mantenía la fiabilidad ante usuarios operando en vivo.',
      en: 'Delivering accurate real-time analytics within tight power-market operating windows while eliminating manual spreadsheet steps for active traders.',
    },
    metrics: [
      { label: { es: 'Estado', en: 'Status' }, value: 'Production' },
      { label: { es: 'Mercados', en: 'Markets' }, value: 'MD/ID/MC' },
      { label: { es: 'Streaming', en: 'Streaming' }, value: 'SSE Live' },
    ],
    stack: [
      'React 19',
      'TanStack Query',
      'ApexCharts',
      'Plotly',
      'Python',
      'FastAPI',
      'Pandas',
      'Spring Boot',
      'MongoDB',
      'Docker',
    ],
    accentColor: 'amber',
  },
  {
    id: 'oci-auto-retry',
    index: '03',
    title: 'OCI Auto-Retry',
    subtitle: {
      es: 'Aprovisionamiento serverless automático en Oracle Cloud',
      en: 'Serverless Oracle Cloud instance provisioning automation',
    },
    category: ['devops'],
    visibility: 'open-source',
    year: '2026',
    role: {
      es: 'Creador y mantenedor',
      en: 'Creator & Maintainer',
    },
    featured: true,
    summary: {
      es: 'Automatización open-source con GitHub Actions y OCI Resource Manager para conseguir instancias Always Free Ampere A1 (ARM) con alertas en Telegram y auto-desactivación.',
      en: 'Open-source GitHub Actions & OCI Resource Manager automation that provisions high-demand Always Free Ampere A1 (ARM) VMs, notifies via Telegram, and disables itself.',
    },
    description: {
      es: 'Las instancias gratuitas Ampere A1 de Oracle Cloud suelen devolver errores de "Out of host capacity" en regiones con alta demanda como Madrid o Frankfurt. Este repositorio resuelve el problema sin dejar un PC encendido 24/7: ejecuta Stacks de Terraform mediante GitHub Actions, controla los fallos de forma limpia, envía una alerta instantánea por Telegram cuando consigue la VM y se auto-desactiva con GitHub CLI.',
      en: 'Oracle Cloud Always Free Ampere A1 instances frequently return "Out of host capacity" errors in popular regions like Madrid or Frankfurt. This open-source tool replaces fragile local scripts with GitHub Actions triggering OCI Resource Manager Terraform Stacks: it logs capacity misses cleanly (exit 0), alerts Telegram on success, and automatically disables its own workflow via GitHub CLI.',
    },
    highlights: {
      es: [
        'Integración nativa con OCI CLI y Resource Manager Stacks (Terraform administrado por Oracle).',
        'Salida limpia (exit 0) cuando no hay capacidad para no saturar el historial con falsos errores.',
        'Notificación instantánea por Telegram Bot API al completarse el aprovisionamiento.',
        'Auto-terminación automática mediante `gh workflow disable` para evitar ejecuciones redundantes.',
        'Documentación bilingüe completa (EN / ES) y scripts auxiliares en Bash y PowerShell.',
      ],
      en: [
        'Native integration with OCI CLI and Resource Manager Stacks (Oracle-managed Terraform).',
        'Graceful exit (code 0) on host capacity misses to avoid noisy red workflow runs.',
        'Instant Telegram Bot API notification the moment the VM is provisioned.',
        'Automatic self-termination via `gh workflow disable` to prevent redundant runs.',
        'Complete bilingual documentation (EN / ES) plus Bash and PowerShell helper scripts.',
      ],
    },
    architecture: {
      es: [
        'Disparo por cron externo (`repository_dispatch`), programación nativa o manual (`workflow_dispatch`).',
        'Gestión segura de credenciales `.pem` y tokens exclusivamente en GitHub Secrets.',
      ],
      en: [
        'Triggered via external cron webhook (`repository_dispatch`), built-in schedule, or manual dispatch.',
        'Secure `.pem` key and API token handling strictly inside encrypted GitHub Secrets.',
      ],
    },
    challenges: {
      es: 'Evitar el pausado automático de workflows tras 60 días de inactividad en GitHub y manejar permisos mínimos seguros para que el propio workflow pueda desactivarse.',
      en: 'Avoiding GitHub’s 60-day schedule auto-pause via external webhook dispatches while keeping minimal, safe workflow permissions for self-disabling.',
    },
    metrics: [
      { label: { es: 'Licencia', en: 'License' }, value: 'MIT' },
      { label: { es: 'Docs', en: 'Docs' }, value: 'EN / ES' },
      { label: { es: 'Runner', en: 'Runner' }, value: 'Serverless' },
    ],
    stack: ['GitHub Actions', 'Oracle Cloud', 'Terraform', 'Shell', 'PowerShell', 'Telegram API'],
    githubUrl: 'https://github.com/SergioCamposDelgado/oci-auto-retry',
    accentColor: 'emerald',
  },
  {
    id: 'musicstream',
    index: '04',
    title: 'MusicStream',
    subtitle: {
      es: 'Plataforma web full stack de streaming de música',
      en: 'Full-stack music streaming web platform',
    },
    category: ['fullstack'],
    visibility: 'open-source',
    year: '2025 — 2026',
    role: {
      es: 'Proyecto final DAW (IES Camas)',
      en: 'DAW Capstone Project (IES Camas)',
    },
    featured: false,
    summary: {
      es: 'Aplicación de streaming de audio con React + TypeScript, Spring Boot 4 + JWT, PostgreSQL 15 y despliegue contenerizado detrás de Nginx Proxy Manager con SSL automático.',
      en: 'Audio streaming app built with React + TypeScript, Spring Boot 4 + JWT, PostgreSQL 15, and containerized deployment behind Nginx Proxy Manager with Let’s Encrypt SSL.',
    },
    description: {
      es: 'Proyecto final del Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Web (DAW). Permite escuchar música online con reproducción continua, gestión diferenciada de roles (administrador, artista y usuario) y una interfaz moderna con estética glassmorphism.',
      en: 'Final capstone project for the Higher Technician degree in Web Application Development (DAW). Features continuous online audio playback, role-based workflows (admin, artist, user), and a polished glassmorphism interface.',
    },
    highlights: {
      es: [
        'API REST segura con Spring Boot 4.0.6, Spring Security (JWT) y persistencia relacional en PostgreSQL 15.',
        'Frontend SPA en React 18.3, TypeScript y Vite 6.4 con Tailwind CSS.',
        'Despliegue reproducible con Docker Compose (BD, API, frontend y Nginx Proxy Manager).',
        'Certificados SSL automáticos con Let’s Encrypt y inicialización automática de datos de prueba.',
      ],
      en: [
        'Secure REST API powered by Spring Boot 4.0.6, Spring Security (JWT), and PostgreSQL 15.',
        'SPA frontend built with React 18.3, TypeScript, Vite 6.4, and Tailwind CSS.',
        'Reproducible Docker Compose stack (database, API, frontend, and Nginx Proxy Manager).',
        'Automated Let’s Encrypt SSL certificates and seeded demo accounts for instant testing.',
      ],
    },
    architecture: {
      es: [
        'Arquitectura de 4 contenedores: PostgreSQL, Spring Boot API, Nginx web y Nginx Proxy Manager.',
        'Enrutamiento `/api` bajo el mismo dominio para evitar problemas de CORS.',
      ],
      en: [
        'Four-container architecture: PostgreSQL, Spring Boot API, Nginx frontend, and Nginx Proxy Manager.',
        'Unified `/api` reverse-proxy routing under a single domain to simplify CORS.',
      ],
    },
    challenges: {
      es: 'Integrar reproducción de audio fluida en React junto con seguridad JWT por roles y despliegue HTTPS reproducible desde cero con Docker Compose.',
      en: 'Combining smooth React audio playback with role-based JWT security and reproducible HTTPS deployment from scratch with Docker Compose.',
    },
    metrics: [
      { label: { es: 'Backend', en: 'Backend' }, value: 'Spring 4' },
      { label: { es: 'DB', en: 'DB' }, value: 'PostgreSQL' },
      { label: { es: 'Nota DAW', en: 'DAW GPA' }, value: '8.94' },
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Java',
      'Spring Boot 4',
      'JWT',
      'PostgreSQL 15',
      'Docker',
    ],
    githubUrl: 'https://github.com/SergioCamposDelgado/MusicStream',
    accentColor: 'amber',
  },
];
