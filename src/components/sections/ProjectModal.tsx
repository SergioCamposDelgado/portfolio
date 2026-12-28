import { ArrowUpRight, Lock, Layers, Cpu, AlertTriangle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { TechBadge } from '@/components/common/TechBadge';
import { useLanguage } from '@/context/LanguageContext';
import type { ProjectItem } from '@/data/projects';
import { UI_COPY, t } from '@/data/translations';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project ? `${project.index} · ${project.title}` : ''}
      subtitle={project ? t(project.subtitle, lang) : ''}
      closeLabel={t(UI_COPY.projects.modal.close, lang)}
      maxWidthClass="max-w-3xl"
    >
      {project && (
        <div className="space-y-5 sm:space-y-6">
          {/* Status & link row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-medium text-accent">
                {t(UI_COPY.projects.visibility[project.visibility], lang)}
              </span>
              <span className="max-w-full rounded-xl border border-line bg-subtle px-3 py-1 break-words text-ink sm:rounded-full">
                {t(project.role, lang)}
              </span>
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:w-auto"
              >
                <span>{t(UI_COPY.projects.source, lang)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            {project.metrics.map((metric) => {
              const valueText =
                typeof metric.value === 'string' ? metric.value : t(metric.value, lang);
              return (
                <div
                  key={metric.label.en}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-line bg-subtle/50 px-4 py-3 sm:block sm:p-3.5"
                >
                  <p className="min-w-0 font-mono text-[11px] text-muted sm:hidden">
                    {t(metric.label, lang)}
                  </p>
                  <p className="shrink-0 text-right font-display text-base font-bold text-ink sm:text-left sm:text-xl">
                    {valueText}
                  </p>
                  <p className="mt-0.5 hidden font-mono text-[11px] text-muted sm:block">
                    {t(metric.label, lang)}
                  </p>
                </div>
              );
            })}
          </div>

          {project.purpose && (
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
              <h4 className="mb-1.5 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
                {t(UI_COPY.projects.modal.purpose, lang)}
              </h4>
              <p className="text-sm leading-relaxed text-ink/90">{t(project.purpose, lang)}</p>
            </div>
          )}

          <div>
            <h4 className="mb-2 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
              {t(UI_COPY.projects.modal.overview, lang)}
            </h4>
            <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
              {t(project.description, lang)}
            </p>
          </div>

          <div>
            <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-accent uppercase">
              <Cpu className="h-3.5 w-3.5" />
              {t(UI_COPY.projects.modal.highlights, lang)}
            </h4>
            <ul className="space-y-2 text-sm leading-relaxed text-muted">
              {project.highlights[lang].map((line) => (
                <li key={line} className="flex min-w-0 gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="min-w-0 break-words">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-line bg-subtle/40 p-4">
              <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-ink uppercase">
                <Layers className="h-3.5 w-3.5 shrink-0 text-accent" />
                {t(UI_COPY.projects.modal.architecture, lang)}
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
                {project.architecture[lang].map((line) => (
                  <li key={line} className="flex min-w-0 gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span className="min-w-0 break-words">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-xl border border-line bg-subtle/40 p-4">
              <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-ink uppercase">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber" />
                {t(UI_COPY.projects.modal.challenges, lang)}
              </h4>
              <p className="text-xs leading-relaxed break-words text-muted sm:text-sm">
                {t(project.challenges, lang)}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-2.5 font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
              {t(UI_COPY.projects.modal.stack, lang)}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>
          </div>

          {!project.githubUrl && (
            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-bg/80 p-3.5 text-xs text-muted">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber" />
              <p>{t(UI_COPY.projects.modal.privateNote, lang)}</p>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
