import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { EXPERIENCE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';

export function Experience() {
  const { lang } = useLanguage();

  return (
    <section
      id="experience"
      className="bg-grid-fine border-b border-line py-20 sm:py-24 lg:min-h-[1440px] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t(UI_COPY.experience.eyebrow, lang)}
            title={t(UI_COPY.experience.title, lang)}
            subtitle={t(UI_COPY.experience.subtitle, lang)}
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[10px] before:w-px before:bg-line-strong sm:before:left-[19px]">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="relative pl-7 sm:pl-14">
              {/* Timeline marker */}
              <span
                className={`absolute top-6 left-[4px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:top-7 sm:left-[13px] ${
                  idx === 0
                    ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--glow-emerald)]'
                    : 'border-line-strong bg-elevated'
                }`}
                aria-hidden="true"
              />

              <article className="card-surface rounded-2xl p-4 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    {/* Clickable company logo opening LinkedIn */}
                    <a
                      href={item.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.company} — LinkedIn`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-line-strong transition-transform duration-200 hover:scale-105 hover:ring-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-14 sm:w-14"
                    >
                      <img
                        src={assetUrl(item.logoPath)}
                        alt={item.company}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </a>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={item.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/company inline-flex items-center gap-1 font-mono text-xs font-medium text-accent transition-opacity hover:opacity-85"
                        >
                          <span>{item.company}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5" />
                        </a>
                        {item.badge && (
                          <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            {t(item.badge, lang)}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                        {t(item.role, lang)}
                      </h3>
                    </div>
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
                    <li key={bullet} className="flex min-w-0 gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="min-w-0 break-words">{bullet}</span>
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
