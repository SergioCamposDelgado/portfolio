import { GraduationCap, Zap } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TechCarousel } from '@/components/sections/TechCarousel';
import { useLanguage } from '@/context/LanguageContext';
import { EDUCATION } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

const DOMAIN_STRENGTHS = {
  es: ['OMIE Spot · MIBEL · ESIOS', 'Tiempo real (SSE)', 'Dozzle (logs)', 'Soporte en producción'],
  en: ['OMIE Spot · MIBEL · ESIOS', 'Real-time (SSE)', 'Dozzle (logs)', 'Production support'],
};

export function Skills() {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      className="bg-grid-fine border-b border-line py-20 sm:py-24 lg:min-h-[1200px] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t(UI_COPY.skills.eyebrow, lang)}
            title={t(UI_COPY.skills.title, lang)}
          />
        </Reveal>

        {/* Large interactive categorized stack carousel (includes Testing & Ops tab) */}
        <Reveal delay={0.06} className="mt-10">
          <div className="card-surface rounded-3xl px-3 py-4 sm:p-8 lg:p-10">
            <TechCarousel variant="large" />
          </div>
        </Reveal>

        {/* Education & Energy Market Domain side-by-side */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.08} className="h-full">
            <div className="card-surface h-full rounded-2xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                <GraduationCap className="h-4 w-4 text-accent" />
                {t(UI_COPY.skills.educationTitle, lang)}
              </p>
              {EDUCATION.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted">{t(edu.period, lang)}</span>
                    <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
                      {edu.status === 'in-progress'
                        ? t(UI_COPY.skills.inProgress, lang)
                        : t(UI_COPY.skills.completed, lang)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{t(edu.degree, lang)}</h3>
                  <p className="mt-1.5 text-sm font-medium text-ink/80">{edu.institution}</p>
                  {edu.grade && (
                    <p className="mt-2 font-mono text-xs font-semibold text-accent">
                      {t(edu.grade, lang)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="h-full">
            <div className="card-surface h-full rounded-2xl p-6">
              <p className="mb-4 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                <Zap className="h-4 w-4 text-amber" />
                {lang === 'es' ? 'Sector eléctrico y operativa' : 'Energy sector & operations'}
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {lang === 'es'
                  ? 'Conocimiento directo de la operativa diaria del mercado eléctrico español, monitorización de contenedores y resolución de incidencias en entornos con usuarios activos.'
                  : 'Hands-on experience in daily Spanish electricity market operations, container log monitoring, and live incident resolution with active users.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {DOMAIN_STRENGTHS[lang].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-bg/70 px-3 py-1.5 font-mono text-xs text-ink/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
