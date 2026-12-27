import { Building2, Calendar, MapPin } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { EXPERIENCE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

export function Experience() {
  const { lang } = useLanguage();

  return (
    <section id="experience" className="bg-grid-fine border-b border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t(UI_COPY.experience.eyebrow, lang)}
            title={t(UI_COPY.experience.title, lang)}
            subtitle={t(UI_COPY.experience.subtitle, lang)}
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-line-strong sm:before:left-[19px]">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="relative pl-10 sm:pl-14">
              {/* Timeline marker */}
              <span
                className={`absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-[13px] ${
                  idx === 0
                    ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--glow-emerald)]'
                    : 'border-line-strong bg-elevated'
                }`}
                aria-hidden="true"
              />

              <article className="card-surface rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
                        <Building2 className="h-3.5 w-3.5" />
                        {item.company}
                      </span>
                      {item.badge && (
                        <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                          {t(item.badge, lang)}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {t(item.role, lang)}
                    </h3>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1 font-mono text-xs text-muted sm:items-end">
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {t(item.period, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {t(item.location, lang)}
                    </span>
                  </div>
                </div>

                {item.note && (
                  <p className="mt-4 rounded-xl border border-line bg-subtle/50 px-4 py-3 text-sm leading-relaxed text-ink/90">
                    {t(item.note, lang)}
                  </p>
                )}

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {item.highlights[lang].map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
