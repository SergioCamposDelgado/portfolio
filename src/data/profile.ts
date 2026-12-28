import type { Language } from '@/context/LanguageContext';

export type ProfileLens = 'fullstack' | 'markets';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface CvEdition {
  id: ProfileLens;
  label: LocalizedText;
  description: LocalizedText;
  paths: Record<Language, string>;
}

export interface ExperienceItem {
  id: string;
  company: string;
  logoPath: string;
  linkedinUrl: string;
  role: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  badge?: LocalizedText;
  note?: LocalizedText;
  highlights: LocalizedList;
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  grade?: LocalizedText;
  status: 'in-progress' | 'completed';
}

export const PROFILE = {
  fullName: 'Sergio Campos Delgado',
  location: { es: 'Sevilla, España', en: 'Seville, Spain' } as LocalizedText,
  email: 'sergiocamposdelgado06@gmail.com',
  phone: '+34 722 38 11 26',
  phoneHref: 'tel:+34722381126',
  whatsappUrl: 'https://wa.me/34722381126',
  linkedin: 'https://www.linkedin.com/in/sergio-campos-delgado/',
  github: 'https://github.com/SergioCamposDelgado',
  portraitPath: 'images/sergio-portrait.jpg',
  cvs: [
    {
      id: 'fullstack',
      label: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
      description: {
        es: 'React, FastAPI, Spring Boot, Docker y CI/CD.',
        en: 'React, FastAPI, Spring Boot, Docker, and CI/CD.',
      },
      paths: {
        es: 'cv/CV_Sergio_Campos_Delgado_Desarrollador_Full_Stack.pdf',
        en: 'cv/CV_Sergio_Campos_Delgado_Full_Stack_Developer.pdf',
      },
    },
    {
      id: 'markets',
      label: { es: 'Operador de Mercado Eléctrico', en: 'Electricity Market Operator' },
      description: {
        es: 'OMIE Spot, datos en tiempo real y automatización en Python.',
        en: 'OMIE Spot, real-time data flows, and Python automation.',
      },
      paths: {
        es: 'cv/CV_Sergio_Campos_Delgado_Operador_Mercado.pdf',
        en: 'cv/CV_Sergio_Campos_Delgado_Market_Operator.pdf',
      },
    },
  ] satisfies CvEdition[],
  lenses: {
    fullstack: {
      headline: {
        es: 'Desarrollo software en tiempo real para el sector energético.',
        en: 'I build real-time software for the energy market.',
      },
      subheadline: {
        es: 'Desarrollador Full Stack (React · FastAPI · Spring Boot) y Operador de Mercado Eléctrico en Sevilla. Construyo aplicaciones y automatizaciones que se usan cada día en producción.',
        en: 'Full Stack Developer (React · FastAPI · Spring Boot) and Electricity Market Operator in Seville. I build web apps and automation tools used every day in production.',
      },
      summary: {
        es: 'Trabajo entre el desarrollo full stack (React, FastAPI, Spring Boot, MongoDB, Docker y GitHub Actions) y la operativa diaria del mercado eléctrico. Conocer el negocio por dentro me ayuda a diseñar herramientas útiles, automatizar tareas repetitivas y anticiparme a los fallos antes de que afecten al día a día.',
        en: 'My work sits between full-stack development (React, FastAPI, Spring Boot, MongoDB, Docker, and GitHub Actions) and daily electricity market operations. Knowing the business from the inside helps me build practical tools, automate repetitive work, and spot issues before they disrupt operations.',
      },
    },
    markets: {
      headline: {
        es: 'Operativa de mercado eléctrico apoyada en datos y código.',
        en: 'Electricity market operations backed by data and code.',
      },
      subheadline: {
        es: 'Operativa diaria en los mercados del OMIE Spot y seguimiento de flujos en tiempo real, creando a la vez las herramientas en Python, Pandas y React que agilizan cada sesión.',
        en: 'Daily operations across OMIE Spot electricity markets and real-time data flows — while building the Python, Pandas, and React tools behind each session.',
      },
      summary: {
        es: 'Combinar la mesa de operación con la programación me permite consolidar grandes volúmenes de datos con Pandas, quitar trabajo manual en ventanas muy ajustadas y mantener los paneles y APIs con los que se toman decisiones cada día.',
        en: 'Combining market operations with software engineering lets me consolidate large datasets with Pandas, cut out manual steps inside tight operational windows, and maintain the dashboards and APIs people rely on every day.',
      },
    },
  } satisfies Record<
    ProfileLens,
    { headline: LocalizedText; subheadline: LocalizedText; summary: LocalizedText }
  >,
  metrics: [
    {
      value: '3 mo',
      display: { es: '3 meses', en: '3 mo' },
      label: { es: 'Prácticas → indefinido', en: 'Intern → full-time' },
      detail: { es: 'Paso a fijo por desempeño', en: 'Promoted to permanent' },
    },
    {
      value: '8.94',
      display: { es: '8,94', en: '8.94' },
      label: { es: 'Nota media DAW', en: 'DAW Final GPA' },
      detail: { es: 'IES Camas (2024–2026)', en: 'IES Camas (2024–2026)' },
    },
    {
      value: 'OMIE',
      display: { es: 'OMIE', en: 'OMIE' },
      label: { es: 'Mercados spot', en: 'Spot markets' },
      detail: { es: 'Operativa en tiempo real', en: 'Real-time operations' },
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'nova-energia',
    company: 'Nova Energia Trading SL',
    logoPath: 'images/companies/nova-energia-trading.png',
    linkedinUrl: 'https://www.linkedin.com/company/nova-energ%C3%ADa-trading-sl/home/',
    role: {
      es: 'Desarrollador Web Full Stack y Operador de Mercado Eléctrico',
      en: 'Full Stack Web Developer & Electricity Market Operator',
    },
    location: { es: 'Sevilla, España', en: 'Seville, Spain' },
    period: { es: 'Sep 2026 — Actualidad', en: 'Sep 2026 — Present' },
    badge: { es: 'Contrato indefinido', en: 'Permanent' },
    note: {
      es: 'Continuidad en el mismo proyecto tras la subrogación desde Ingebau Soluciones de Medida SL.',
      en: 'Continued on the same project following subrogation from Ingebau Soluciones de Medida SL.',
    },
    highlights: {
      es: [
        'Desarrollo completo de una plataforma de trading energético: visualización y comparación de datos de mercado, gestión de órdenes y seguimiento de posición y beneficio en tiempo real mediante SSE (Server-Sent Events).',
        'Operativa diaria en los mercados del OMIE Spot, con seguimiento de los flujos de datos asociados y apoyo directo a las decisiones de compra-venta.',
        'Scripts en Python con Pandas para consolidar y procesar grandes volúmenes de datos de varias fuentes, eliminando tareas manuales en ventanas operativas en tiempo real.',
        'Integración de APIs RESTful del mercado eléctrico, concurrencia/multihilo en backend, persistencia en MongoDB para histórico y órdenes, y caché en Redis para acelerar la carga y los procesos asíncronos.',
        'Despliegues en Docker sobre Linux con proxy inverso Nginx, certificados TLS (Let’s Encrypt), monitorización con Dozzle, pipelines en GitHub Actions y pruebas con Pytest, JUnit, Vitest y Bruno.',
      ],
      en: [
        'End-to-end development of an energy trading platform: market data views and comparisons, order management, and real-time position and P&L tracking via SSE (Server-Sent Events).',
        'Daily operations across OMIE Spot electricity markets, monitoring live data flows and supporting buy and sell decisions.',
        'Python and Pandas scripts to consolidate and process high-volume data from multiple sources, eliminating manual work inside real-time operational windows.',
        'Integration of electricity market REST APIs, backend concurrency & multithreading, MongoDB persistence for historical and order records, and Redis caching to speed up resource loads and async jobs.',
        'Docker deployments on Linux with Nginx reverse proxy, Let’s Encrypt TLS, Dozzle log monitoring, GitHub Actions CI/CD, and testing with Pytest, JUnit, Vitest, and Bruno.',
      ],
    },
    stack: ['React', 'FastAPI', 'Spring Boot', 'Pandas', 'MongoDB', 'Redis', 'Docker', 'SSE'],
  },
  {
    id: 'ingebau',
    company: 'Ingebau Soluciones de Medida SL',
    logoPath: 'images/companies/ingebau.png',
    linkedinUrl: 'https://www.linkedin.com/company/ingebau/home/',
    role: {
      es: 'Desarrollador Web Full Stack',
      en: 'Full Stack Web Developer',
    },
    location: { es: 'Sevilla, España', en: 'Seville, Spain' },
    period: { es: 'Mar 2026 — Ago 2026', en: 'Mar 2026 — Aug 2026' },
    badge: { es: 'Prácticas → Indefinido (3 meses)', en: 'Intern → Permanent (3 mo)' },
    note: {
      es: 'Entré como alumno en prácticas del ciclo superior DAW y a los tres meses pasé a contrato indefinido a tiempo completo.',
      en: 'Started as a DAW intern and moved to a permanent full-time contract after three months.',
    },
    highlights: {
      es: [
        'Desarrollo y mantenimiento de interfaces en React y servicios backend en Python (FastAPI).',
        'Integración de APIs REST, diseño de colecciones en MongoDB y resolución de incidencias en producción.',
        'Organización del trabajo con Git/GitHub y automatización de despliegues en Docker.',
      ],
      en: [
        'Built and maintained React interfaces and Python (FastAPI) backend services.',
        'Integrated REST APIs, modeled MongoDB collections, and resolved production issues.',
        'Kept Git/GitHub workflows tidy and automated deployments with Docker.',
      ],
    },
    stack: ['JavaScript', 'React', 'Python', 'FastAPI', 'MongoDB', 'Git', 'GitHub Actions'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'daw',
    institution: 'IES Camas',
    degree: {
      es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher Technician in Web Application Development (DAW)',
    },
    period: { es: '2024 — 2026', en: '2024 — 2026' },
    grade: { es: 'Nota media: 8,94 / 10', en: 'GPA: 8.94 / 10' },
    status: 'completed',
  },
];

export const SPOKEN_LANGUAGES = [
  {
    code: 'ES',
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
    progress: 100,
  },
  {
    code: 'EN',
    name: { es: 'Inglés', en: 'English' },
    level: {
      es: 'B1 · Preparando B2',
      en: 'B1 · Working toward B2',
    },
    progress: 65,
  },
];
