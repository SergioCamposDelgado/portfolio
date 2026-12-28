import type { LocalizedList, LocalizedText } from '@/data/profile';

export type ProjectVisibility = 'production' | 'private' | 'open-source';

export interface ProjectMetric {
  label: LocalizedText;
  value: string | LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  visibility: ProjectVisibility;
  role: LocalizedText;
  featured: boolean;
  summary: LocalizedText;
  purpose?: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  architecture: LocalizedList;
  challenges: LocalizedText;
  metrics: ProjectMetric[];
  stack: string[];
  githubUrl?: string;
  accentColor: 'emerald' | 'amber';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'energy-trading-platform',
    index: '01',
    title: 'Energy Trading Platform',
    subtitle: {
      es: 'Plataforma en tiempo real para los mercados spot de OMIE',
      en: 'Real-time platform for OMIE spot electricity markets',
    },
    visibility: 'production',
    role: {
      es: 'Desarrollador Full Stack y Operador',
      en: 'Full Stack Developer & Operator',
    },
    featured: true,
    summary: {
      es: 'Creada para operar en todos los mercados spot de OMIE desde un único panel en tiempo real, evitando procesos manuales y errores en hojas de cálculo.',
      en: 'Built to operate across all OMIE spot markets from a single real-time dashboard, cutting out manual spreadsheet work and reducing operational errors.',
    },
    purpose: {
      es: 'Nació de la necesidad real de centralizar datos de múltiples fuentes en una sola herramienta rápida y fiable. Antes, buena parte del seguimiento y la validación se apoyaban en procesos manuales; ahora la operativa en todos los mercados spot de OMIE se consulta y actualiza en directo sin perder tiempo en ventanas muy ajustadas.',
      en: 'Built out of a real operational need to bring multi-source market data into one fast, reliable tool. Much of the tracking and validation used to rely on manual steps; now trading across all OMIE spot markets can be monitored and updated live without losing time inside tight windows.',
    },
    description: {
      es: 'Proyecto iniciado en Ingebau Soluciones de Medida SL y continuado en Nova Energia Trading SL tras la subrogación. Reúne flujos de datos procesados con Pandas, paneles interactivos en React y filtrado en servidor para todos los mercados spot de OMIE. Por confidencialidad no se publica código fuente ni datos internos.',
      en: 'Started at Ingebau Soluciones de Medida SL and continued at Nova Energia Trading SL after the subrogation. Brings together live Pandas-processed data, interactive React views, and server-side filtering across all OMIE spot markets. Source code and internal data stay private for confidentiality.',
    },
    highlights: {
      es: [
        'Actualizaciones en directo (SSE) de reportes horarios y actividad de mercado sin recargar la página.',
        'Cálculos vectorizados en Pandas para beneficio neto, deltas de energía y precios ponderados.',
        'Validación automática de Excels de ofertas comprobando límites de potencia y garantías.',
        'Frontend organizado por módulos funcionales con gráficos en ApexCharts y Plotly.',
        'Contenedores Docker sin usuario root, proxy Nginx y despliegue automático por SSH con GitHub Actions.',
      ],
      en: [
        'Live SSE updates for hourly reports and market activity without reloading the page.',
        'Vectorized Pandas calculations for net P&L, energy deltas, and weighted market prices.',
        'Automatic validation of Excel bid files checking power limits and financial guarantees.',
        'Feature-based React frontend with interactive ApexCharts and Plotly visualizations.',
        'Non-root Docker containers, Nginx reverse proxy, and automated SSH deploys via GitHub Actions.',
      ],
    },
    architecture: {
      es: [
        '¿Por qué SSE y no WebSockets? Los paneles de mercado necesitan envío unidireccional servidor → cliente: SSE corre sobre HTTP estándar, reconecta solo, evita estado extra en el proxy Nginx y simplifica la infraestructura.',
        'Caché con Redis para acelerar respuestas frecuentes y desacoplar tareas asíncronas, mientras MongoDB almacena el histórico y las órdenes.',
        'Backend FastAPI en capas con concurrencia asíncrona + Pandas vectorizado, coordinado con servicios Java (Spring Boot) y control de acceso por roles (RBAC).',
      ],
      en: [
        'Why SSE instead of WebSockets? Market dashboards primarily need server-to-client push: SSE runs over standard HTTP, reconnects natively in the browser, avoids stateful WebSocket proxying in Nginx, and lowers operational overhead.',
        'Redis caching speeds up hot resource reads and decouples async background work, while MongoDB handles durable historical and order persistence.',
        'Layered FastAPI backend with async concurrency and vectorized Pandas pipelines alongside Java (Spring Boot) services and RBAC.',
      ],
    },
    challenges: {
      es: 'Mantener los datos actualizados y consistentes dentro de las ventanas cortas de mercado, sustituyendo trabajo manual sin interrumpir a los usuarios activos.',
      en: 'Keeping data accurate and consistent inside short market windows while replacing manual workflows without disrupting active users.',
    },
    metrics: [
      { label: { es: 'Estado', en: 'Status' }, value: { es: 'Producción', en: 'Production' } },
      { label: { es: 'Cobertura', en: 'Scope' }, value: 'OMIE Spot' },
      { label: { es: 'Datos', en: 'Updates' }, value: 'SSE Live' },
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
    accentColor: 'emerald',
  },
  {
    id: 'oci-auto-retry',
    index: '02',
    title: 'OCI Auto-Retry',
    subtitle: {
      es: 'Automatización para conseguir un servidor gratuito en Oracle Cloud',
      en: 'Automation to claim a free ARM64 server on Oracle Cloud',
    },
    visibility: 'open-source',
    role: {
      es: 'Creador y mantenedor',
      en: 'Creator & Maintainer',
    },
    featured: true,
    summary: {
      es: 'Resuelve la falta de stock en las VMs gratuitas de Oracle Cloud sin dejar un PC encendido: gracias a ella conseguí el servidor donde se aloja esta misma web.',
      en: 'Solves out-of-capacity errors on Oracle Cloud’s free ARM64 tier without running a local PC — it’s how I got the server hosting this very site.',
    },
    purpose: {
      es: 'Lo hice para conseguir una instancia Always Free Ampere A1 sin tener que probar manualmente durante semanas ni dejar un ordenador encendido 24/7. Al ejecutarse de forma gratuita en GitHub Actions, resolvió el bloqueo de capacidad y me permitió tener el servidor ARM64 donde está alojada esta misma página y donde puedo desplegar mis propias aplicaciones sin pagar hosting.',
      en: 'I built it to claim an Always Free Ampere A1 instance without clicking manually for weeks or keeping a home PC on 24/7. Running serverless on GitHub Actions, it got past capacity limits and gave me the free ARM64 server that hosts this site and lets me deploy my own apps with zero hosting cost.',
    },
    description: {
      es: 'En regiones con mucha demanda como Madrid o Frankfurt, las instancias gratuitas Ampere A1 suelen devolver "Out of host capacity". Este proyecto lanza Resource Manager Stacks desde GitHub Actions, gestiona limpiamente los intentos sin capacidad, avisa por Telegram en cuanto se crea la VM y se desactiva solo con GitHub CLI.',
      en: 'In high-demand regions like Madrid or Frankfurt, Oracle’s free Ampere A1 VMs often return "Out of host capacity". This workflow triggers OCI Resource Manager Stacks from GitHub Actions, handles capacity misses cleanly, sends a Telegram alert the moment your VM is ready, and disables itself via the GitHub CLI.',
    },
    highlights: {
      es: [
        'Usa directamente OCI CLI y Oracle Resource Manager Stacks.',
        'Termina con código 0 cuando no hay capacidad para no llenar el historial de falsos errores.',
        'Envía una alerta al móvil mediante Telegram Bot API en cuanto consigue la máquina.',
        'Se auto-desactiva con `gh workflow disable` para evitar reintentos innecesarios.',
        'Incluye documentación en español e inglés y scripts auxiliares en Bash y PowerShell.',
      ],
      en: [
        'Runs directly against OCI CLI and Oracle Resource Manager Stacks.',
        'Exits cleanly with code 0 on capacity misses so workflow history stays readable.',
        'Sends an instant mobile alert through the Telegram Bot API once the VM is created.',
        'Disables itself with `gh workflow disable` so it never runs unnecessarily again.',
        'Comes with bilingual EN/ES documentation plus Bash and PowerShell helper scripts.',
      ],
    },
    architecture: {
      es: [
        'Se puede disparar por cron externo (`repository_dispatch`), programación nativa o de forma manual.',
        'Credenciales `.pem` y tokens guardados únicamente en GitHub Secrets.',
      ],
      en: [
        'Supports external webhook cron (`repository_dispatch`), scheduled runs, or manual triggers.',
        'Private `.pem` keys and tokens stored strictly in GitHub Secrets.',
      ],
    },
    challenges: {
      es: 'Evitar que GitHub pause el workflow tras 60 días sin commits usando un disparo externo y ajustar los permisos mínimos para que pueda desactivarse solo.',
      en: 'Keeping the schedule alive past GitHub’s 60-day inactivity pause via external triggers while granting only the minimal permissions needed to self-disable.',
    },
    metrics: [
      { label: { es: 'Licencia', en: 'License' }, value: 'MIT' },
      { label: { es: 'Coste', en: 'Cost' }, value: '0 €' },
      { label: { es: 'Ejecución', en: 'Runtime' }, value: 'Serverless' },
    ],
    stack: ['GitHub Actions', 'Oracle Cloud', 'Shell', 'PowerShell', 'Telegram API'],
    githubUrl: 'https://github.com/SergioCamposDelgado/oci-auto-retry',
    accentColor: 'amber',
  },
  {
    id: 'musicstream',
    index: '03',
    title: 'MusicStream',
    subtitle: {
      es: 'Proyecto final de DAW · Streaming de música',
      en: 'DAW capstone project · Music streaming app',
    },
    visibility: 'open-source',
    role: {
      es: 'Proyecto final de DAW (IES Camas)',
      en: 'DAW Capstone Project (IES Camas)',
    },
    featured: false,
    summary: {
      es: 'Mi proyecto final de DAW: nació para construir y desplegar un servicio completo de streaming con roles, autenticación JWT y reproducción de audio continua.',
      en: 'My DAW final capstone project: built to ship a complete streaming service with user roles, JWT auth, and continuous audio playback from end to end.',
    },
    purpose: {
      es: 'Es el proyecto final de mi grado superior en Desarrollo de Aplicaciones Web (DAW). Quería resolver un caso completo y realista en lugar de un ejercicio aislado: gestionar roles (administrador, artista y usuario), proteger la API con JWT, servir audio de forma fluida y dejar toda la aplicación lista para levantar en producción con HTTPS y Docker.',
      en: 'This was the final capstone project for my Web Application Development (DAW) degree. Rather than building an isolated class exercise, I wanted to solve a realistic end-to-end product: role-based access (admin, artist, and listener), JWT-secured APIs, smooth audio streaming, and a full Docker + HTTPS deployment.',
    },
    description: {
      es: 'Plataforma web full stack construida con React + TypeScript en frontend, Spring Boot 4 + Spring Security (JWT) en backend y PostgreSQL 15. Todo corre en contenedores detrás de Nginx Proxy Manager con certificados SSL automáticos.',
      en: 'Full-stack web platform built with React + TypeScript on the frontend, Spring Boot 4 + Spring Security (JWT) on the backend, and PostgreSQL 15. Runs fully containerized behind Nginx Proxy Manager with automated SSL certificates.',
    },
    highlights: {
      es: [
        'API REST con Spring Boot 4.0.6, Spring Security (JWT) y base de datos PostgreSQL 15.',
        'Frontend SPA en React 18.3, TypeScript, Vite 6.4 y Tailwind CSS.',
        'Despliegue reproducible con Docker Compose (base de datos, API, web y Nginx Proxy Manager).',
        'Certificados SSL automáticos con Let’s Encrypt y datos de prueba cargados al arrancar.',
      ],
      en: [
        'REST API with Spring Boot 4.0.6, Spring Security (JWT), and PostgreSQL 15.',
        'SPA frontend built with React 18.3, TypeScript, Vite 6.4, and Tailwind CSS.',
        'Reproducible Docker Compose setup (database, API, frontend, and Nginx Proxy Manager).',
        'Automated Let’s Encrypt SSL certificates and seeded demo accounts on first boot.',
      ],
    },
    architecture: {
      es: [
        'Cuatro contenedores: PostgreSQL, API Spring Boot, frontend Nginx y Nginx Proxy Manager.',
        'Enrutamiento de `/api` bajo el mismo dominio para simplificar CORS.',
      ],
      en: [
        'Four containers: PostgreSQL, Spring Boot API, Nginx frontend, and Nginx Proxy Manager.',
        'Same-domain `/api` reverse proxy routing to keep CORS simple.',
      ],
    },
    challenges: {
      es: 'Combinar una reproducción de audio fluida en React con autenticación JWT por roles y un despliegue HTTPS sencillo desde cero con Docker Compose.',
      en: 'Balancing smooth audio playback in React with role-based JWT auth and a one-command HTTPS deployment in Docker Compose.',
    },
    metrics: [
      { label: { es: 'Backend', en: 'Backend' }, value: 'Spring 4' },
      { label: { es: 'Base de datos', en: 'Database' }, value: 'PostgreSQL' },
      { label: { es: 'Nota DAW', en: 'DAW GPA' }, value: { es: '8,94', en: '8.94' } },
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
    accentColor: 'emerald',
  },
  {
    id: 'portfolio-web',
    index: '04',
    title: 'Portfolio Web',
    subtitle: {
      es: 'Esta misma web · TypeScript, Docker ARM64 y servidor propio',
      en: 'This site itself · TypeScript, Docker ARM64 & self-hosting',
    },
    visibility: 'open-source',
    role: {
      es: 'Proyecto propio · Autoalojado',
      en: 'Personal project · Self-hosted',
    },
    featured: true,
    summary: {
      es: 'Esta misma página: construida en TypeScript estricto con tests al 100 % y autoalojada en mi servidor Linux ARM64 con Docker, TLS y logs en Dozzle.',
      en: 'This very site: built in strict TypeScript with 100% test coverage and self-hosted on my Linux ARM64 server using Docker, TLS, and Dozzle logs.',
    },
    purpose: {
      es: 'La desarrollé para demostrar en un proyecto real lo que no cabe en un CV estático: arquitectura limpia en React y TypeScript, cambio dinámico de enfoque e idioma con cuatro PDFs ATS, tests al 100 % y despliegue automatizado en mi propio servidor Ubuntu sin coste de hosting.',
      en: 'I built it to show in a live project what a static resume cannot: clean React and TypeScript architecture, dynamic language/profile switching across four ATS PDFs, 100% test coverage, and automated deployment on my own Ubuntu server at zero hosting cost.',
    },
    description: {
      es: 'SPA bilingüe (ES/EN) desarrollada con React 19, TypeScript estricto y Tailwind CSS v4. Sirve los estáticos desde Nginx en un contenedor Docker ARM64 detrás de Nginx Proxy Manager con certificados TLS de Let’s Encrypt y monitorización de logs mediante Dozzle.',
      en: 'Bilingual (ES/EN) SPA built with React 19, strict TypeScript, and Tailwind CSS v4. Served by Nginx inside a linux/arm64 Docker container behind Nginx Proxy Manager with Let’s Encrypt TLS certificates and Dozzle container log monitoring.',
    },
    highlights: {
      es: [
        'TypeScript 6 estricto, ESLint sin warnings (--max-warnings=0) y Vitest con 100 % de cobertura en líneas, ramas y funciones.',
        'Selector bilingüe (ES/EN) y enfoque dual conectado a cuatro CVs en PDF optimizados para ATS.',
        'Autoalojado en Linux (Ubuntu ARM64) detrás de Nginx Proxy Manager con certificados TLS automáticos de Let’s Encrypt.',
        'CI/CD con GitHub Actions: pasa tests, compila imagen linux/arm64 en GHCR y actualiza el contenedor por SSH.',
        'Monitorización en tiempo real de logs y estado del contenedor dentro del grupo de servicios en Dozzle.',
      ],
      en: [
        'Strict TypeScript 6, zero-warning ESLint (--max-warnings=0), and Vitest enforcing 100% line, branch, and function coverage.',
        'Bilingual (ES/EN) switcher and dual profile lens wired directly to four ATS-friendly PDF resumes.',
        'Self-hosted on Linux (Ubuntu ARM64) behind Nginx Proxy Manager with automated Let’s Encrypt TLS certificates.',
        'GitHub Actions CI/CD: validates checks, builds a linux/arm64 image in GHCR, and recreates the service over SSH.',
        'Real-time container log and health monitoring inside Dozzle under the shared servicios stack.',
      ],
    },
    architecture: {
      es: [
        'Build multi-etapa (node:22-alpine → nginx:1.27-alpine) con cabeceras de seguridad, gzip, caché immutable y endpoint /healthz.',
        'Integrado en el stack Compose compartido (`servicios_net`) sin exponer puertos al host.',
      ],
      en: [
        'Multi-stage build (node:22-alpine → nginx:1.27-alpine) with security headers, gzip, immutable asset caching, and /healthz check.',
        'Registered inside the shared Compose stack (`servicios_net`) without exposing host ports.',
      ],
    },
    challenges: {
      es: 'Mantener una interfaz bilingüe sin saltos de diseño en móvil ni escritorio mientras todo el flujo (CI, build ARM64 y despliegue SSH) queda automatizado.',
      en: 'Keeping a bilingual interface free of layout shifts across mobile and desktop while automating CI, ARM64 builds, and SSH deploys end to end.',
    },
    metrics: [
      { label: { es: 'Estado', en: 'Status' }, value: { es: 'Producción', en: 'Production' } },
      { label: { es: 'Cobertura', en: 'Coverage' }, value: '100%' },
      { label: { es: 'Host', en: 'Host' }, value: 'Linux ARM64' },
    ],
    stack: [
      'TypeScript',
      'React 19',
      'Tailwind CSS',
      'Vitest',
      'Docker',
      'Nginx',
      "Let's Encrypt",
      'Linux',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/SergioCamposDelgado/portfolio',
    accentColor: 'emerald',
  },
];
