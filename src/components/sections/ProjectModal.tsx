import { ArrowUpRight, Lock, Layers, Cpu, AlertTriangle } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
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
        <div className="space-y-6">
          {/* Status & metrics row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-medium text-accent">
                {t(UI_COPY.projects.visibility[project.visibility], lang)}
              </span>
              <span className="rounded-full border border-line bg-subtle px-3 py-1 text-muted">
                {project.year}
              </span>
              <span className="rounded-full border border-line bg-subtle px-3 py-1 text-ink">
                {t(project.role, lang)}
              </span>
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                <span>{t(UI_COPY.projects.source, lang)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.value + metric.label.en}
                className="rounded-xl border border-line bg-subtle/50 p-3.5"
              >
                <p className="font-display text-lg font-bold text-ink sm:text-xl">{metric.value}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">{t(metric.label, lang)}</p>
              </div>
            ))}
          </div>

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
                <li key={line} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-subtle/40 p-4">
              <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-ink uppercase">
                <Layers className="h-3.5 w-3.5 text-accent" />
                {t(UI_COPY.projects.modal.architecture, lang)}
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
                {project.architecture[lang].map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line bg-subtle/40 p-4">
              <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-ink uppercase">
                <AlertTriangle className="h-3.5 w-3.5 text-amber" />
                {t(UI_COPY.projects.modal.challenges, lang)}
              </h4>
              <p className="text-xs leading-relaxed text-muted sm:text-sm">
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
                <span
                  key={tech}
                  className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink"
                >
                  {tech}
                </span>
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
