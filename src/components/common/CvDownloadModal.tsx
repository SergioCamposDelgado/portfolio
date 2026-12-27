import { FileDown, ArrowUpRight } from 'lucide-react';
import { Modal } from '@/components/common/Modal';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';

interface CvDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvDownloadModal({ isOpen, onClose }: CvDownloadModalProps) {
  const { lang } = useLanguage();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t(UI_COPY.cvModal.title, lang)}
      subtitle={t(UI_COPY.cvModal.subtitle, lang)}
      closeLabel={t(UI_COPY.projects.modal.close, lang)}
      maxWidthClass="max-w-xl"
    >
      <div className="grid gap-3">
        {PROFILE.cvs.map((cv) => (
          <a
            key={cv.id}
            href={assetUrl(cv.path)}
            download={cv.filename}
            className="group flex items-start justify-between gap-4 rounded-xl border border-line bg-subtle/50 p-4 transition-all hover:border-accent/60 hover:bg-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-elevated text-accent">
                <FileDown className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-semibold text-ink">{t(cv.label, lang)}</p>
                <p className="mt-1 text-sm text-muted">{t(cv.description, lang)}</p>
                <p className="mt-2 font-mono text-xs text-accent">
                  {t(UI_COPY.cvModal.downloadBtn, lang)} · PDF
                </p>
              </div>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </a>
        ))}
      </div>
    </Modal>
  );
}
