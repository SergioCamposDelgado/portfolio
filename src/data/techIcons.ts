import {
  siGit,
  siGnubash,
  siJsonwebtokens,
  siJunit5,
  siLetsencrypt,
  siLinux,
  siNginx,
  siPydantic,
  siReactquery,
  siTelegram,
  siWhatsapp,
  type SimpleIcon,
} from 'simple-icons';
import type { LocalizedText } from '@/data/profile';

export interface TechSlideItem {
  name: string;
  compactName?: string;
  key: string;
  note?: LocalizedText;
}

export interface TechSlide {
  id: string;
  label: LocalizedText;
  compactLabel?: LocalizedText;
  items: TechSlideItem[];
}

export type ResolvedTechIcon =
  | { type: 'custom-oracle' }
  | { type: 'img'; src: string }
  | { type: 'svg'; icon: SimpleIcon; color?: string; className?: string }
  | null;

export const WHATSAPP_ICON = {
  path: siWhatsapp.path,
  color: '#25D366',
};

/**
 * Single source of truth for technology slides shared by the reusable
 * `TechCarousel` component in both the Hero (`compact`) and Stack (`large`) sections.
 */
export const TECH_STACK_SLIDES: TechSlide[] = [
  {
    id: 'frontend',
    label: { es: 'Frontend', en: 'Frontend' },
    items: [
      {
        name: 'React 19',
        compactName: 'React',
        key: 'React 19',
        note: { es: 'SPAs y paneles en tiempo real', en: 'SPAs & real-time dashboards' },
      },
      {
        name: 'JavaScript',
        key: 'JavaScript',
        note: { es: 'ES6+ modular y limpio', en: 'Clean modular ES6+' },
      },
      {
        name: 'Tailwind CSS v4',
        compactName: 'Tailwind v4',
        key: 'Tailwind CSS',
        note: { es: 'Diseño responsive y temas', en: 'Responsive UI & theming' },
      },
      {
        name: 'TypeScript',
        key: 'TypeScript',
        note: { es: 'Tipado estricto en proyectos', en: 'Typed frontend builds' },
      },
      {
        name: 'TanStack Query',
        compactName: 'TanStack',
        key: 'TanStack Query',
        note: { es: 'Caché y sincronización server', en: 'Server-state & caching' },
      },
      {
        name: 'Vite',
        key: 'Vite',
        note: { es: 'Build rápido y code-splitting', en: 'Fast builds & splitting' },
      },
    ],
  },
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    items: [
      {
        name: 'Python',
        key: 'Python',
        note: { es: 'Automatización y servicios', en: 'Automation & backend logic' },
      },
      {
        name: 'FastAPI',
        key: 'FastAPI',
        note: { es: 'APIs async de alto rendimiento', en: 'Fast async REST APIs' },
      },
      {
        name: 'Java',
        key: 'Java',
        note: { es: 'Servicios backend robustos', en: 'Reliable backend services' },
      },
      {
        name: 'Pandas',
        key: 'Pandas',
        note: { es: 'Cálculo y limpieza de datos', en: 'Vectorized data pipelines' },
      },
      {
        name: 'Pydantic v2',
        compactName: 'Pydantic',
        key: 'Pydantic v2',
        note: { es: 'Esquemas y validación estricta', en: 'Strict schema validation' },
      },
      {
        name: 'Spring Boot',
        key: 'Spring Boot',
        note: { es: 'REST APIs y seguridad JWT', en: 'REST APIs & JWT security' },
      },
    ],
  },
  {
    id: 'data',
    label: { es: 'Datos', en: 'Data' },
    items: [
      {
        name: 'MongoDB',
        key: 'MongoDB',
        note: { es: 'Histórico, órdenes y agregaciones', en: 'History, orders & pipelines' },
      },
      {
        name: 'Redis',
        key: 'Redis',
        note: { es: 'Caché y estado en memoria', en: 'Caching & in-memory state' },
      },
      {
        name: 'PostgreSQL',
        key: 'PostgreSQL',
        note: { es: 'Modelado relacional sólido', en: 'Solid relational modeling' },
      },
      {
        name: 'WebSockets',
        key: 'WebSockets',
        note: { es: 'Canales bidireccionales live', en: 'Live two-way channels' },
      },
      {
        name: 'SSE',
        key: 'SSE',
        note: { es: 'Streaming de reportes en directo', en: 'Live report streaming' },
      },
      {
        name: 'Plotly',
        key: 'Plotly',
        note: { es: 'Gráficos interactivos de mercado', en: 'Interactive market charts' },
      },
    ],
  },
  {
    id: 'cloud',
    label: { es: 'Cloud', en: 'Cloud' },
    items: [
      {
        name: 'Docker',
        key: 'Docker',
        note: { es: 'Contenedores en producción', en: 'Production containerization' },
      },
      {
        name: 'Nginx',
        key: 'Nginx',
        note: { es: 'Reverse proxy y caché estática', en: 'Reverse proxy & caching' },
      },
      {
        name: 'GitHub Actions',
        compactName: 'GH Actions',
        key: 'GitHub Actions',
        note: { es: 'CI/CD y despliegues SSH', en: 'CI/CD & SSH deployments' },
      },
      {
        name: 'Oracle Cloud',
        key: 'Oracle Cloud',
        note: { es: 'Servidor propio Linux ARM64', en: 'Self-hosted ARM64 server' },
      },
      {
        name: "Let's Encrypt",
        key: "Let's Encrypt",
        note: { es: 'Certificados TLS automáticos', en: 'Automated TLS certificates' },
      },
      {
        name: 'Linux',
        key: 'Linux',
        note: { es: 'Administración y contenedores', en: 'Server & container ops' },
      },
    ],
  },
  {
    id: 'testing-ops',
    label: { es: 'Testing & Ops', en: 'Testing & Ops' },
    compactLabel: { es: 'Testing', en: 'Testing' },
    items: [
      {
        name: 'Pytest',
        key: 'Pytest',
        note: { es: 'Pruebas unitarias en Python', en: 'Python unit & API tests' },
      },
      {
        name: 'JUnit',
        key: 'JUnit',
        note: { es: 'Suites de pruebas en Java', en: 'Java test automation' },
      },
      {
        name: 'Vitest',
        key: 'Vitest',
        note: { es: 'Testing rápido en React', en: 'Fast React test suites' },
      },
      {
        name: 'Bruno',
        key: 'Bruno',
        note: { es: 'Colecciones y pruebas de APIs', en: 'API testing collections' },
      },
      {
        name: 'Git',
        key: 'Git',
        note: { es: 'Control de versiones y ramas', en: 'Version control & branching' },
      },
      {
        name: 'Bash',
        key: 'Bash',
        note: { es: 'Scripts CLI y automatización', en: 'CLI & automation scripts' },
      },
    ],
  },
];

// Official full-color local SVGs in `public/tech/`
const DEVICON_MAP: Record<string, string> = {
  React: 'tech/react.svg',
  'React 19': 'tech/react.svg',
  'React 18': 'tech/react.svg',
  TypeScript: 'tech/typescript.svg',
  JavaScript: 'tech/javascript.svg',
  'JavaScript (ES6+)': 'tech/javascript.svg',
  'Tailwind CSS': 'tech/tailwindcss.svg',
  'Tailwind v4': 'tech/tailwindcss.svg',
  Vite: 'tech/vite.svg',
  FastAPI: 'tech/fastapi.svg',
  Python: 'tech/python.svg',
  Java: 'tech/java.svg',
  'Spring Boot': 'tech/spring.svg',
  'Spring Boot 4': 'tech/spring.svg',
  Pandas: 'tech/pandas.svg',
  MongoDB: 'tech/mongodb.svg',
  'MongoDB 8': 'tech/mongodb.svg',
  Redis: 'tech/redis.svg',
  'Redis 8': 'tech/redis.svg',
  PostgreSQL: 'tech/postgresql.svg',
  'PostgreSQL 15': 'tech/postgresql.svg',
  Docker: 'tech/docker.svg',
  'GitHub Actions': 'tech/githubactions.svg',
  Bruno: 'tech/bruno.svg',
  PowerShell: 'tech/powershell.svg',
  Pytest: 'tech/pytest.svg',
  Vitest: 'tech/vitest.svg',
  Playwright: 'tech/playwright.svg',
  Plotly: 'tech/plotly.svg',
};

// Crisp square vector icons that stay sharp at 14px and 32px
const SIMPLE_MAP: Record<string, { icon: SimpleIcon; color?: string; className?: string }> = {
  'TanStack Query': { icon: siReactquery, color: '#FF4154' },
  Nginx: { icon: siNginx, color: '#009639' },
  Linux: { icon: siLinux, className: 'text-ink' },
  Git: { icon: siGit, color: '#F05032' },
  Shell: { icon: siGnubash, color: '#4EAA25' },
  Bash: { icon: siGnubash, color: '#4EAA25' },
  JUnit: { icon: siJunit5, color: '#25A162' },
  "Let's Encrypt": { icon: siLetsencrypt, color: '#3B82F6' },
  Pydantic: { icon: siPydantic, color: '#E92063' },
  'Pydantic v2': { icon: siPydantic, color: '#E92063' },
  JWT: { icon: siJsonwebtokens, color: '#D63AFF' },
  'Telegram API': { icon: siTelegram, color: '#26A5E4' },
};

/**
 * Resolves a technology name to either a local multi-color Devicon SVG path,
 * a crisp square Simple Icon, or a custom geometric mark.
 */
export function resolveTechIcon(name: string): ResolvedTechIcon {
  if (name === 'Oracle Cloud') {
    return { type: 'custom-oracle' };
  }
  if (DEVICON_MAP[name]) {
    return { type: 'img', src: DEVICON_MAP[name] };
  }
  if (SIMPLE_MAP[name]) {
    return { type: 'svg', ...SIMPLE_MAP[name] };
  }
  return null;
}
