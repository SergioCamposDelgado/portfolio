import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Lock, Globe } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ProjectModal } from '@/components/sections/ProjectModal';
import { useLanguage } from '@/context/LanguageContext';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '@/data/projects';
import { UI_COPY, t } from '@/data/translations';

const FILTER_OPTIONS: { id: ProjectCategory; label: { es: string; en: string } }[] = [
  { id: 'all', label: UI_COPY.projects.filters.all },
  { id: 'fullstack', label: UI_COPY.projects.filters.fullstack },
  { id: 'markets', label: UI_COPY.projects.filters.markets },
  { id: 'devops', label: UI_COPY.projects.filters.devops },
];

export function Projects() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category.includes(filter));

  return (
    <section id="projects" className="border-b border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={t(UI_COPY.projects.eyebrow, lang)}
              title={t(UI_COPY.projects.title, lang)}
              subtitle={t(UI_COPY.projects.subtitle, lang)}
            />
          </Reveal>

          {/* Animated filter tabs */}
          <Reveal delay={0.08}>
            <div
              className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-elevated p-1"
              role="group"
              aria-label="Filter projects"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    aria-pressed={active}
                    className={`relative cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active ? 'text-accent-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 430, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-accent"
                      />
                    )}
                    <span className="relative z-10">{t(opt.label, lang)}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const isPublic = project.visibility === 'open-source';
              const accentClass = project.accentColor === 'emerald' ? 'text-accent' : 'text-amber';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="card-surface group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 hover:-translate-y-1 sm:p-7"
                >
                  {/* Header line */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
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
                    <span className="font-mono text-xs text-muted">{project.year}</span>
                  </div>

                  {/* Title & copy */}
                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink/80">
                    {t(project.subtitle, lang)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {t(project.summary, lang)}
                  </p>

                  {/* Metrics strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-y border-line py-3.5">
                    {project.metrics.map((metric) => (
                      <div key={metric.value + metric.label.en}>
                        <p className="font-mono text-sm font-semibold text-ink">{metric.value}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-muted uppercase">
                          {t(metric.label, lang)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-line bg-subtle/40 px-2 py-0.5 font-mono text-[11px] text-muted">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-subtle px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:bg-accent hover:text-accent-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{t(UI_COPY.projects.inspect, lang)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{t(UI_COPY.projects.source, lang)}</span>
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
