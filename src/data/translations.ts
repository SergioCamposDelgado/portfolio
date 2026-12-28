import type { Language } from '@/context/LanguageContext';
import type { LocalizedText } from '@/data/profile';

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
    lensLabel: {
      es: 'Ver enfoque',
      en: 'Focus',
    },
    lensFullstack: { es: 'Full Stack', en: 'Full Stack' },
    lensMarkets: { es: 'Mercado Eléctrico', en: 'Energy Markets' },
    ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
    ctaCv: { es: 'Ver CV (PDF)', en: 'View CV (PDF)' },
    ctaContact: { es: 'Contactar', en: 'Get in touch' },
    cardRole: {
      es: 'Full Stack · Mercado Eléctrico',
      en: 'Full Stack · Power Markets',
    },
    cardBadge: {
      es: 'Abierto a hablar',
      en: 'Open to chat',
    },
  },
  about: {
    eyebrow: { es: '01 / Perfil', en: '01 / About' },
    title: {
      es: 'Código claro pensado para el día a día real',
      en: 'Straightforward code built for real daily work',
    },
    principlesTitle: { es: 'Mi forma de trabajar', en: 'How I work' },
    principles: {
      es: [
        {
          title: 'Calidad antes de subir',
          desc: 'Linting, formateo y pruebas automatizadas en cada cambio para desplegar con tranquilidad.',
        },
        {
          title: 'Pensado para operar',
          desc: 'Pantallas limpias y rápidas que resultan cómodas durante toda la jornada.',
        },
        {
          title: 'Automatizar lo repetitivo',
          desc: 'Si un proceso en datos, Docker o mercado se repite cada día, lo paso a código.',
        },
      ],
      en: [
        {
          title: 'Checks before every release',
          desc: 'Linting, formatting, and automated tests on every change so deploys stay boring.',
        },
        {
          title: 'Built for daily use',
          desc: 'Clean, responsive interfaces that stay easy to read through a full workday.',
        },
        {
          title: 'Automate the repetitive stuff',
          desc: 'If a task in data, Docker, or market ops repeats every day, I script or automate it.',
        },
      ],
    },
    languagesLabel: { es: 'Idiomas', en: 'Languages' },
  },
  experience: {
    eyebrow: { es: '02 / Trayectoria', en: '02 / Experience' },
    title: {
      es: 'Experiencia profesional',
      en: 'Experience',
    },
    subtitle: {
      es: 'Empecé en prácticas durante DAW y a los tres meses pasé a contrato indefinido desarrollando y operando la plataforma principal.',
      en: 'Started as a DAW intern and moved to a permanent role after three months building and operating the core platform.',
    },
  },
  projects: {
    eyebrow: { es: '03 / Proyectos', en: '03 / Selected work' },
    title: {
      es: 'Proyectos destacados',
      en: 'Featured projects',
    },
    subtitle: {
      es: 'Una selección de mi trabajo en producción y proyectos públicos en GitHub. Pulsa cualquiera para ver cómo está montado por dentro.',
      en: 'A selection of my production work and public GitHub projects. Open any card to look under the hood.',
    },
    visibility: {
      production: { es: 'Producción · Confidencial', en: 'Production · Private' },
      private: { es: 'Repo privado', en: 'Private repo' },
      'open-source': { es: 'Open source', en: 'Open source' },
    },
    inspect: { es: 'Ver detalles', en: 'View details' },
    source: { es: 'Ver en GitHub', en: 'View on GitHub' },
    modal: {
      purpose: { es: 'Por qué se hizo y qué resuelve', en: 'Why it was built & problem solved' },
      overview: { es: 'Resumen', en: 'Overview' },
      highlights: { es: 'Qué incluye', en: 'What it includes' },
      architecture: { es: 'Arquitectura', en: 'Architecture' },
      challenges: { es: 'Principal reto', en: 'Main challenge' },
      stack: { es: 'Tecnologías', en: 'Tech stack' },
      privateNote: {
        es: 'El código fuente de este proyecto es privado por confidencialidad.',
        en: 'Source code for this project is private for confidentiality reasons.',
      },
      close: { es: 'Cerrar', en: 'Close' },
    },
  },
  skills: {
    eyebrow: { es: '04 / Stack y formación', en: '04 / Stack & education' },
    title: { es: 'Tecnologías y formación', en: 'Skills & education' },
    educationTitle: { es: 'Formación', en: 'Education' },
    inProgress: { es: 'En curso', en: 'In progress' },
    completed: { es: 'Completado', en: 'Completed' },
  },
  contact: {
    eyebrow: { es: '05 / Contacto', en: '05 / Contact' },
    title: {
      es: '¿Hablamos?',
      en: "Let's talk.",
    },
    subtitle: {
      es: 'Si quieres comentar un proyecto, una colaboración o simplemente conectar, escríbeme por el canal que te sea más cómodo.',
      en: 'If you want to talk about a project, a role, or simply connect, reach out wherever is easiest for you.',
    },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    copied: { es: 'Email copiado', en: 'Email copied' },
    sendEmail: { es: 'Enviar correo', en: 'Email me' },
    callPhone: { es: 'Llamar', en: 'Call' },
    whatsapp: { es: 'WhatsApp', en: 'WhatsApp' },
    linkedin: { es: 'LinkedIn', en: 'LinkedIn' },
    github: { es: 'GitHub', en: 'GitHub' },
    cvBoxTitle: { es: 'Currículums en PDF', en: 'PDF Resumes' },
    cvBoxSub: {
      es: 'Se abren en una pestaña nueva en el idioma activo, listos para leer o descargar.',
      en: 'Open directly in a new tab in your active language, ready to read or download.',
    },
    openBtn: { es: 'Abrir', en: 'Open' },
  },
  footer: {
    builtWith: {
      es: 'Hecho con React 19, TypeScript, Tailwind CSS y Docker',
      en: 'Built with React 19, TypeScript, Tailwind CSS & Docker',
    },
    rights: {
      es: 'Sergio Campos Delgado · Sevilla',
      en: 'Sergio Campos Delgado · Seville',
    },
  },
};

export function t(entry: LocalizedText, lang: Language): string {
  return entry[lang];
}
