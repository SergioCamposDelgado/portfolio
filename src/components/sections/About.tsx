import { Globe2, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE, SPOKEN_LANGUAGES, type ProfileLens } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

interface AboutProps {
  lens: ProfileLens;
}

export function About({ lens }: AboutProps) {
  const { lang } = useLanguage();
  const principles = UI_COPY.about.principles[lang];

  return (
    <section id="about" className="border-b border-line py-20 sm:py-24 lg:min-h-[928px] lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Quick snapshot & spoken languages column */}
          <Reveal className="lg:col-span-4">
            <div className="card-surface rounded-2xl p-6">
              <div className="space-y-3.5 border-b border-line pb-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="font-mono text-[11px] text-muted uppercase">
                      {lang === 'es' ? 'Ubicación' : 'Location'}
                    </p>
                    <p className="font-medium text-ink">{t(PROFILE.location, lang)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="font-mono text-[11px] text-muted uppercase">
                      {lang === 'es' ? 'Empresa actual' : 'Current role'}
                    </p>
                    <p className="font-medium text-ink">Nova Energia Trading SL</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <div>
                    <p className="font-mono text-[11px] text-muted uppercase">
                      {lang === 'es' ? 'Formación' : 'Education'}
                    </p>
                    <p className="font-medium text-ink">
                      {lang === 'es' ? 'DAW · IES Camas (8,94)' : 'DAW · IES Camas (8.94)'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Spoken languages */}
              <div className="mt-5">
                <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                  <Globe2 className="h-3.5 w-3.5 text-accent" />
                  {t(UI_COPY.about.languagesLabel, lang)}
                </p>
                <div className="space-y-3">
                  {SPOKEN_LANGUAGES.map((item) => (
                    <div key={item.code}>
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-medium text-ink">{t(item.name, lang)}</span>
                        <span className="font-mono text-[11px] text-muted">
                          {t(item.level, lang)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-emerald-600 transition-all duration-500 dark:bg-accent"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial bio & principles */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="lg:min-h-[304px] xl:min-h-[268px]">
                <SectionHeading
                  eyebrow={t(UI_COPY.about.eyebrow, lang)}
                  title={t(UI_COPY.about.title, lang)}
                />
                <p className="mt-6 text-base leading-[1.75] text-muted sm:text-lg">
                  {t(PROFILE.lenses[lens].summary, lang)}
                </p>
              </div>
            </Reveal>

            <div className="mt-10">
              <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PROFILE.metrics.map((metric) => (
                  <Reveal key={metric.value} className="h-full">
                    <div className="card-surface h-full rounded-2xl px-4 py-3.5">
                      <p className="font-display text-2xl font-bold tracking-tight text-ink tabular-nums">
                        {t(metric.display, lang)}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-ink/90">
                        {t(metric.label, lang)}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-muted">
                        {t(metric.detail, lang)}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <p className="mb-4 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                {t(UI_COPY.about.principlesTitle, lang)}
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {principles.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.06} className="h-full">
                    <div className="card-surface h-full rounded-2xl p-5">
                      <span className="font-mono text-xs font-semibold text-accent">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 text-base font-semibold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
