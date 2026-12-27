import type { Language } from '@/context/LanguageContext';

export const UI_COPY = {
  skipToContent: { es: 'Saltar al contenido principal', en: 'Skip to main content' },
  nav: {
    about: { es: 'Perfil', en: 'About' },
    experience: { es: 'Experiencia', en: 'Experience' },
    projects: { es: 'Proyectos', en: 'Projects' },
    skills: { es: 'Stack', en: 'Stack' },
    contact: { es: 'Contacto', en: 'Contact' },
    downloadCv: { es: 'CV PDF', en: 'CV PDF' },
  },
  hero: {
    status: {
      es: 'Sevilla, ES · En producción',
      en: 'Seville, ES · In production',
    },
    lensLabel: {
      es: 'Enfoque del perfil',
      en: 'Profile lens',
    },
    lensFullstack: { es: 'Ingeniería Full Stack', en: 'Full Stack Engineer' },
    lensMarkets: { es: 'Mercado Eléctrico', en: 'Energy Markets' },
    ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
    ctaCv: { es: 'Descargar CV', en: 'Download CV' },
    ctaContact: { es: 'Contactar', en: 'Get in touch' },
    telemetryTitle: {
      es: 'Telemetría operativa (demo visual)',
      en: 'Operational telemetry (UI demo)',
    },
    telemetrySub: {
      es: 'Señal ilustrativa · Flujo intradiario',
      en: 'Illustrative signal · Intraday flow',
    },
    telemetryStat1: { es: 'Streams activos', en: 'Active streams' },
    telemetryStat2: { es: 'Calidad CI', en: 'CI quality' },
    telemetryStat3: { es: 'Despliegue', en: 'Deployment' },
  },
  about: {
    eyebrow: { es: '01 / Perfil', en: '01 / About' },
    title: {
      es: 'Código limpio con contexto real de negocio',
      en: 'Clean engineering grounded in real business operations',
    },
    principlesTitle: { es: 'Cómo trabajo', en: 'How I work' },
    principles: {
      es: [
        {
          title: 'Calidad verificable',
          desc: 'Linting estricto, tipado, formateo y tests automatizados antes de cada despliegue.',
        },
        {
          title: 'Diseño orientado a operación',
          desc: 'Interfaces que aguantan sesiones largas en tiempo real sin ruido ni latencia visual.',
        },
        {
          title: 'Automatización de extremo a extremo',
          desc: 'Si una tarea se repite en Docker, datos o mercado, la convierto en un pipeline fiable.',
        },
      ],
      en: [
        {
          title: 'Verifiable quality',
          desc: 'Strict linting, static typing, formatting, and automated tests before every release.',
        },
        {
          title: 'Operations-first UX',
          desc: 'Interfaces built for long real-time sessions without visual noise or wasted clicks.',
        },
        {
          title: 'End-to-end automation',
          desc: 'If a task repeats across Docker, data, or markets, I turn it into a reliable pipeline.',
        },
      ],
    },
    languagesLabel: { es: 'Idiomas', en: 'Languages' },
    portraitCaption: {
      es: 'Full Stack & Mercado Eléctrico · Sevilla',
      en: 'Full Stack & Power Markets · Seville',
    },
  },
  experience: {
    eyebrow: { es: '02 / Trayectoria', en: '02 / Experience' },
    title: {
      es: 'Experiencia profesional',
      en: 'Professional experience',
    },
    subtitle: {
      es: 'Evolución rápida desde prácticas de DAW hasta contrato indefinido operando y desarrollando un producto crítico.',
      en: 'Fast progression from DAW internship to a permanent role building and operating a mission-critical platform.',
    },
  },
  projects: {
    eyebrow: { es: '03 / Casos seleccionados', en: '03 / Selected Work' },
    title: {
      es: 'Proyectos destacados',
      en: 'Featured projects',
    },
    subtitle: {
      es: 'Desde plataformas de trading en tiempo real hasta automatización serverless en la nube. Pulsa cualquier tarjeta para ver su arquitectura.',
      en: 'From real-time trading platforms to serverless cloud automation. Select any project to inspect its architecture and trade-offs.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      fullstack: { es: 'Full Stack', en: 'Full Stack' },
      markets: { es: 'Mercados & Trading', en: 'Markets & Trading' },
      devops: { es: 'DevOps & Cloud', en: 'DevOps & Cloud' },
    },
    visibility: {
      production: { es: 'Producción · Confidencial', en: 'Production · Confidential' },
      private: { es: 'Repo privado', en: 'Private repo' },
      'open-source': { es: 'Open source', en: 'Open source' },
    },
    inspect: { es: 'Ver arquitectura', en: 'Inspect case study' },
    source: { es: 'Código fuente', en: 'Source code' },
    modal: {
      overview: { es: 'Visión general', en: 'Overview' },
      highlights: { es: 'Qué se construyó', en: 'Key highlights' },
      architecture: { es: 'Arquitectura', en: 'Architecture' },
      challenges: { es: 'Reto técnico', en: 'Key engineering challenge' },
      stack: { es: 'Stack tecnológico', en: 'Tech stack' },
      privateNote: {
        es: 'El código fuente no es público por tratarse de un repositorio privado o confidencial.',
        en: 'Source code is not publicly available due to private or confidential ownership.',
      },
      close: { es: 'Cerrar', en: 'Close' },
    },
  },
  skills: {
    eyebrow: { es: '04 / Capacidades', en: '04 / Capabilities' },
    title: { es: 'Stack técnico y formación', en: 'Technical stack & education' },
    educationTitle: { es: 'Formación académica', en: 'Education' },
    inProgress: { es: 'En curso', en: 'In progress' },
    completed: { es: 'Completado', en: 'Completed' },
  },
  contact: {
    eyebrow: { es: '05 / Contacto', en: '05 / Contact' },
    title: {
      es: '¿Hablamos de tu próximo proyecto o equipo?',
      en: "Let's talk about your next project or team.",
    },
    subtitle: {
      es: 'Abierto a conectar con otros ingenieros, equipos de producto y oportunidades interesantes en desarrollo full stack, datos en tiempo real o mercados energéticos.',
      en: 'Always glad to connect with engineers, product teams, and compelling opportunities across full-stack engineering, real-time data, or energy markets.',
    },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    copied: { es: '¡Email copiado!', en: 'Email copied!' },
    sendEmail: { es: 'Escribir correo', en: 'Send email' },
    linkedin: { es: 'Conectar en LinkedIn', en: 'Connect on LinkedIn' },
    github: { es: 'Explorar GitHub', en: 'Explore GitHub' },
    cvBoxTitle: { es: 'Currículums en PDF', en: 'Downloadable PDF CVs' },
    cvBoxSub: {
      es: 'Dos versiones enfocadas según el perfil (disponibles en español).',
      en: 'Two tailored PDF editions depending on role focus (currently in Spanish).',
    },
  },
  cvModal: {
    title: { es: 'Descargar currículum', en: 'Download resume' },
    subtitle: {
      es: 'Elige la versión que mejor se adapte al rol que estás evaluando.',
      en: 'Choose the edition best tailored to the role you are reviewing.',
    },
    downloadBtn: { es: 'Descargar PDF', en: 'Download PDF' },
  },
  footer: {
    builtWith: {
      es: 'React 19 · TypeScript · Tailwind v4 · Framer Motion · Docker ARM64',
      en: 'React 19 · TypeScript · Tailwind v4 · Framer Motion · Docker ARM64',
    },
    rights: {
      es: 'Sergio Campos Delgado · Sevilla',
      en: 'Sergio Campos Delgado · Seville',
    },
  },
};

export function t(entry: { es: string; en: string }, lang: Language): string {
  return entry[lang];
}
