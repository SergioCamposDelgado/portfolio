import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock, Globe } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TechBadge } from '@/components/common/TechBadge';
import { ProjectModal } from '@/components/sections/ProjectModal';
import { useLanguage } from '@/context/LanguageContext';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import { UI_COPY, t } from '@/data/translations';

export function Projects() {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-b border-line py-20 sm:py-24 lg:min-h-[1080px] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="lg:min-h-[148px]">
            <SectionHeading
              eyebrow={t(UI_COPY.projects.eyebrow, lang)}
              title={t(UI_COPY.projects.title, lang)}
              subtitle={t(UI_COPY.projects.subtitle, lang)}
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:min-h-[584px] lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_1fr_auto] lg:gap-y-0">
          {PROJECTS.map((project, idx) => {
            const isPublic = project.visibility === 'open-source';
            const accentClass = project.accentColor === 'emerald' ? 'text-accent' : 'text-amber';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="card-surface group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 hover:-translate-y-1 sm:p-7 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-y-0"
              >
                {/* Row 1: Header line */}
                <div className="flex flex-wrap items-center gap-3 self-start">
                  <span className={`font-mono text-sm font-semibold ${accentClass}`}>
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    {isPublic ? (
                      <Globe className="h-3 w-3 text-accent" />
                    ) : (
                      <Lock className="h-3 w-3 text-amber" />
                    )}
                    {t(UI_COPY.projects.visibility[project.visibility], lang)}
                  </span>
                </div>

                {/* Row 2: Title, subtitle & summary */}
                <div className="mt-5 pb-5">
                  <h3 className="text-2xl font-bold tracking-tight text-ink">{project.title}</h3>
                  <p className="mt-1 text-sm font-medium text-ink/80">
                    {t(project.subtitle, lang)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {t(project.summary, lang)}
                  </p>
                </div>

                {/* Row 3: Metrics strip — proportionally spaced so values never collide */}
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 self-start border-y border-line py-3.5">
                  {project.metrics.map((metric) => {
                    const valueText =
                      typeof metric.value === 'string' ? metric.value : t(metric.value, lang);
                    return (
                      <div key={metric.label.en} className="min-w-0">
                        <p className="font-mono text-[13px] font-semibold whitespace-nowrap text-ink xl:text-sm">
                          {valueText}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted uppercase">
                          {t(metric.label, lang)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Row 4: Stack with brand icons — starts at exact same line */}
                <div className="flex flex-1 flex-wrap content-start gap-1.5 pt-4 pb-6">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>

                {/* Row 5: Actions — aligned to top of Row 5 baseline across all 3 cards */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 lg:mt-0 lg:self-start">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-subtle px-2.5 py-2 font-mono text-[11px] font-medium whitespace-nowrap text-ink transition-colors hover:bg-line-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:gap-1.5 xl:px-3 xl:text-xs"
                  >
                    <span>{t(UI_COPY.projects.inspect, lang)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-2 font-mono text-[11px] font-semibold whitespace-nowrap text-accent transition-colors hover:bg-accent hover:text-accent-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:gap-1.5 xl:px-3 xl:text-xs"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{t(UI_COPY.projects.source, lang)}</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
