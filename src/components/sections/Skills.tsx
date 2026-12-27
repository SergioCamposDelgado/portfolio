import { GraduationCap, Code2, Database, Terminal, Zap } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useLanguage } from '@/context/LanguageContext';
import { EDUCATION, SKILL_GROUPS } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

const GROUP_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  devops: Terminal,
  domain: Zap,
};

export function Skills() {
  const { lang } = useLanguage();

  return (
    <section id="skills" className="bg-grid-fine border-b border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t(UI_COPY.skills.eyebrow, lang)}
            title={t(UI_COPY.skills.title, lang)}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="card-surface h-full rounded-2xl p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-subtle text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{t(group.label, lang)}</h3>
                      <p className="mt-1 text-sm text-muted">{t(group.summary, lang)}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-line bg-bg/70 px-3 py-1.5 font-mono text-xs text-ink/90 transition-colors hover:border-accent/50"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Education band */}
        <div className="mt-14">
          <Reveal>
            <p className="mb-5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
              <GraduationCap className="h-4 w-4 text-accent" />
              {t(UI_COPY.skills.educationTitle, lang)}
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.06}>
                <div className="card-surface h-full rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted">{t(edu.period, lang)}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        edu.status === 'in-progress'
                          ? 'border-accent/40 bg-accent/10 text-accent'
                          : 'border-line bg-subtle text-muted'
                      }`}
                    >
                      {edu.status === 'in-progress'
                        ? t(UI_COPY.skills.inProgress, lang)
                        : t(UI_COPY.skills.completed, lang)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{t(edu.degree, lang)}</h3>
                  <p className="mt-1.5 text-sm font-medium text-ink/80">{edu.institution}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
                    {edu.modality && <span>{t(edu.modality, lang)}</span>}
                    {edu.grade && (
                      <span className="font-semibold text-accent">{t(edu.grade, lang)}</span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
