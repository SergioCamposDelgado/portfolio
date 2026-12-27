import { MapPin, Globe2 } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE, SPOKEN_LANGUAGES, type ProfileLens } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';

interface AboutProps {
  lens: ProfileLens;
}

export function About({ lens }: AboutProps) {
  const { lang } = useLanguage();
  const principles = UI_COPY.about.principles[lang];

  return (
    <section id="about" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Portrait & metadata column */}
          <Reveal className="lg:col-span-4">
            <div className="card-surface overflow-hidden rounded-2xl p-5">
              <div className="relative overflow-hidden rounded-xl border border-line bg-subtle">
                <img
                  src={assetUrl(PROFILE.portraitPath)}
                  alt={PROFILE.fullName}
                  className="aspect-square w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 pt-8 pb-3">
                  <p className="font-display text-sm font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-white/80">
                    <MapPin className="h-3 w-3 text-[#10F5A0]" />
                    {t(PROFILE.location, lang)}
                  </p>
                </div>
              </div>

              {/* Spoken languages */}
              <div className="mt-5 border-t border-line pt-4">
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
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-500"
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
              <SectionHeading
                eyebrow={t(UI_COPY.about.eyebrow, lang)}
                title={t(UI_COPY.about.title, lang)}
              />
              <p className="mt-6 text-base leading-[1.75] text-muted sm:text-lg">
                {t(PROFILE.lenses[lens].summary, lang)}
              </p>
            </Reveal>

            <div className="mt-10">
              <p className="mb-4 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                {t(UI_COPY.about.principlesTitle, lang)}
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {principles.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.06}>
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
