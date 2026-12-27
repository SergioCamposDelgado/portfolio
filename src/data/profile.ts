export type ProfileLens = 'fullstack' | 'markets';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  note?: LocalizedText;
  badge?: LocalizedText;
  highlights: LocalizedList;
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  modality?: LocalizedText;
  grade?: LocalizedText;
  status: 'in-progress' | 'completed';
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  summary: LocalizedText;
  items: string[];
}

export const PROFILE = {
  fullName: 'Sergio Campos Delgado',
  shortName: 'Sergio Campos',
  initials: 'SC',
  location: { es: 'Sevilla, España', en: 'Seville, Spain' } as LocalizedText,
  email: 'sergiocamposdelgado06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sergio-campos-delgado/',
  github: 'https://github.com/SergioCamposDelgado',
  portraitPath: 'images/sergio-portrait.jpg',
  cvs: [
    {
      id: 'fullstack',
      label: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
      description: {
        es: 'Enfoque en React, FastAPI, Spring Boot, Docker y CI/CD.',
        en: 'Focused on React, FastAPI, Spring Boot, Docker, and CI/CD.',
      },
      filename: 'CV_Sergio_Campos_FullStack.pdf',
      path: 'cv/CV_Sergio_Campos_FullStack.pdf',
    },
    {
      id: 'markets',
      label: { es: 'Operador de Mercado Eléctrico', en: 'Electricity Market Operator' },
      description: {
        es: 'Enfoque en mercados diarios/intradiarios, datos en tiempo real y Python.',
        en: 'Focused on day-ahead/intraday markets, real-time data, and Python.',
      },
      filename: 'CV_Sergio_Campos_Operador_Electrico.pdf',
      path: 'cv/CV_Sergio_Campos_Operador_Electrico.pdf',
    },
  ],
  lenses: {
    fullstack: {
      headline: {
        es: 'Construyo sistemas en tiempo real que operan dinero, energía y datos críticos.',
        en: 'I build real-time systems that handle energy, money, and mission-critical data.',
      },
      subheadline: {
        es: 'Desarrollador Web Full Stack (React · FastAPI · Spring Boot) y Operador de Mercado Eléctrico en Sevilla. Convierto flujos complejos en software rápido, medible y listo para producción.',
        en: 'Full Stack Web Developer (React · FastAPI · Spring Boot) and Electricity Market Operator based in Seville. I turn complex live data flows into fast, measurable, production-grade software.',
      },
      summary: {
        es: 'Trabajo día a día entre el desarrollo full stack en producción (APIs RESTful, SSE/WebSockets, MongoDB, Docker, GitHub Actions) y la operativa real del mercado eléctrico europeo. Entender el negocio desde dentro me permite diseñar arquitecturas limpias, automatizar procesos críticos y resolver incidencias antes de que escalen.',
        en: 'I work daily at the intersection of production full-stack engineering (REST APIs, SSE/WebSockets, MongoDB, Docker, GitHub Actions) and live European electricity market operations. Experiencing the business first-hand lets me architect cleaner software, automate critical workflows, and prevent incidents before they escalate.',
      },
    },
    markets: {
      headline: {
        es: 'Operativa de mercado eléctrico reforzada con ingeniería de datos y automatización.',
        en: 'Electricity market operations powered by data engineering and automation.',
      },
      subheadline: {
        es: 'Seguimiento diario de mercado diario (MD), subastas intradiarias y continuo (XBID), desarrollando en paralelo las herramientas en Python, Pandas y React que aceleran cada decisión.',
        en: 'Daily operation across day-ahead (DA), intraday auctions, and continuous (XBID) power markets — while building the Python, Pandas, and React tools behind every decision.',
      },
      summary: {
        es: 'Mi doble perfil operativo y técnico me permite seguir el ritmo del mercado eléctrico en tiempo real, consolidar múltiples fuentes de datos con Pandas, eliminar tareas manuales dentro de ventanas operativas ajustadas y mantener los paneles y APIs que sostienen la operativa diaria.',
        en: 'Combining live market operations with software engineering allows me to monitor real-time power flows, consolidate multi-source datasets with Pandas, eliminate manual bottlenecks inside tight operational windows, and maintain the dashboards and APIs supporting daily trading.',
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
      detail: { es: 'Promoción por desempeño', en: 'Performance promotion' },
    },
    {
      value: '8.94',
      display: { es: '8,94', en: '8.94' },
      label: { es: 'Nota media DAW', en: 'DAW Final GPA' },
      detail: { es: 'IES Camas (2024–2026)', en: 'IES Camas (2024–2026)' },
    },
    {
      value: '100%',
      display: { es: '100%', en: '100%' },
      label: { es: 'Cobertura de tests', en: 'Test coverage' },
      detail: { es: 'BotCoin (Pytest & Vitest)', en: 'BotCoin (Pytest & Vitest)' },
    },
    {
      value: '4+',
      display: { es: '4', en: '4' },
      label: { es: 'Mercados operados', en: 'Markets operated' },
      detail: { es: 'MD · ID1–ID3 · XBID', en: 'DA · ID1–ID3 · XBID' },
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'nova-energia',
    company: 'Nova Energia Trading SL',
    role: {
      es: 'Desarrollador Web Full Stack y Operador de Mercado Eléctrico',
      en: 'Full Stack Web Developer & Electricity Market Operator',
    },
    location: { es: 'Sevilla, España', en: 'Seville, Spain' },
    period: { es: 'Sep 2026 — Actualidad', en: 'Sep 2026 — Present' },
    badge: { es: 'Contrato indefinido', en: 'Permanent role' },
    note: {
      es: 'Continuidad en el mismo producto tras la subrogación desde Ingebau Soluciones de Ingeniería SL.',
      en: 'Seamless continuation on the same core product following corporate subrogation from Ingebau Soluciones de Ingeniería SL.',
    },
    highlights: {
      es: [
        'Desarrollo de extremo a extremo de la plataforma de trading energético: visualización y comparación de mercados, gestión de órdenes y seguimiento de posición y beneficio en tiempo real.',
        'Seguimiento diario del mercado diario (MD), las tres subastas intradiarias (ID1–ID3) y el mercado continuo (XBID), dando soporte directo a la toma de decisiones de compra-venta.',
        'Automatización con Python y Pandas para consolidar grandes volúmenes de datos de múltiples fuentes, eliminando procesos manuales en ventanas operativas críticas.',
        'Integración de APIs RESTful del mercado eléctrico y optimización de la persistencia en MongoDB para histórico de mercado y registro de órdenes.',
        'Despliegue en contenedores Docker con pipelines de CI/CD en GitHub Actions y resolución de incidencias en producción con usuarios activos.',
      ],
      en: [
        'End-to-end development of an energy trading platform: market visualization and comparison, order management, and real-time position and P&L tracking.',
        'Daily monitoring of the day-ahead market (DA), three intraday auctions (ID1–ID3), and continuous intraday market (XBID), supporting live buy/sell decisions.',
        'Built Python and Pandas pipelines to consolidate high-volume multi-source market data, removing manual work inside real-time operational windows.',
        'Integrated external electricity market REST APIs and optimized MongoDB persistence schemas for historical records and order lifecycles.',
        'Operated Dockerized deployments with GitHub Actions CI/CD pipelines and handled production incident triage for active trading users.',
      ],
    },
    stack: ['React', 'FastAPI', 'Spring Boot', 'Pandas', 'MongoDB', 'Redis', 'Docker', 'SSE'],
  },
  {
    id: 'ingebau',
    company: 'Ingebau Soluciones de Ingeniería SL',
    role: {
      es: 'Desarrollador Web Full Stack y Operador de Mercado Eléctrico',
      en: 'Full Stack Web Developer & Electricity Market Operator',
    },
    location: { es: 'Sevilla, España', en: 'Seville, Spain' },
    period: { es: 'Mar 2026 — Ago 2026', en: 'Mar 2026 — Aug 2026' },
    badge: { es: 'Prácticas → Fijo (3 meses)', en: 'Intern → Full-time (3 mo)' },
    note: {
      es: 'Incorporación como alumno en prácticas del ciclo superior DAW y paso a contrato indefinido a tiempo completo tras tres meses por desempeño destacado.',
      en: 'Joined as a DAW vocational intern and promoted to a permanent full-time contract after three months based on standout performance.',
    },
    highlights: {
      es: [
        'Construcción y evolución de interfaces React y servicios backend orientados a la operativa diaria del mercado eléctrico.',
        'Validación de datos horarios, análisis de precios ponderados y soporte directo ante incidencias en entornos productivos.',
        'Estandarización de flujos Git/GitHub, calidad de código y despliegues automatizados con Docker.',
      ],
      en: [
        'Built and iterated on React dashboards and backend services powering daily electricity market operations.',
        'Validated hourly market datasets, weighted pricing analytics, and live production issue resolution.',
        'Standardized Git/GitHub workflows, automated quality checks, and Dockerized deployments.',
      ],
    },
    stack: ['JavaScript', 'React', 'Python', 'FastAPI', 'MongoDB', 'Git', 'GitHub Actions'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'ai-big-data',
    institution: 'IES Zaidín Vergeles',
    degree: {
      es: 'Curso de Especialización en Inteligencia Artificial y Big Data',
      en: 'Specialization Course in Artificial Intelligence & Big Data',
    },
    period: { es: '2026 — 2027', en: '2026 — 2027' },
    modality: { es: 'Modalidad a distancia', en: 'Remote / Distance learning' },
    status: 'in-progress',
  },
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: { es: 'Frontend & Tiempo Real', en: 'Frontend & Real-Time UI' },
    summary: {
      es: 'Interfaces rápidas, accesibles y preparadas para flujos de datos en vivo.',
      en: 'Fast, accessible interfaces built for live streaming data.',
    },
    items: [
      'React 19',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vite',
      'Tailwind CSS v4',
      'Zustand',
      'TanStack Query',
      'WebSockets / SSE',
      'ApexCharts & Plotly',
      'HTML5 / CSS3',
    ],
  },
  {
    id: 'backend',
    label: { es: 'Backend & Datos', en: 'Backend & Data Engineering' },
    summary: {
      es: 'APIs tipadas, procesamiento vectorizado y persistencia transaccional.',
      en: 'Typed APIs, vectorized data pipelines, and transactional storage.',
    },
    items: [
      'Python',
      'FastAPI',
      'Pandas',
      'Java',
      'Spring Boot',
      'Pydantic v2',
      'RESTful APIs',
      'MongoDB (Replica Set)',
      'Redis',
      'MySQL / PostgreSQL',
    ],
  },
  {
    id: 'devops',
    label: { es: 'DevOps, Calidad & Cloud', en: 'DevOps, Quality & Cloud' },
    summary: {
      es: 'Automatización de despliegues, cobertura estricta y operación en Linux ARM64.',
      en: 'Automated delivery, strict test coverage, and ARM64 Linux operations.',
    },
    items: [
      'Docker & Compose',
      'GitHub Actions (CI/CD)',
      'Oracle Cloud (ARM64)',
      'Nginx & Proxy Manager',
      'Git & GitHub',
      'Pytest & Vitest',
      'Playwright E2E',
      'Ruff / Pyrefly / ESLint',
    ],
  },
  {
    id: 'domain',
    label: { es: 'Dominio & Aptitudes', en: 'Domain & Soft Skills' },
    summary: {
      es: 'Especialización operativa en mercados energéticos y respuesta a incidentes.',
      en: 'Operational depth in energy markets and production incident response.',
    },
    items: [
      'Mercado diario (MD)',
      'Subastas intradiarias (ID1–ID3)',
      'Mercado continuo (XBID)',
      'Trading Spot & Ed25519',
      'Resolución de incidencias',
      'Aprendizaje autónomo',
      'Trabajo en equipo',
      'Orientación al dato',
    ],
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
      es: 'B1 · Preparando certificación B2',
      en: 'B1 · Preparing B2 certification',
    },
    progress: 65,
  },
];
