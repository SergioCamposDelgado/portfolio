import { SocialIconButtons } from '@/components/common/SocialIconButtons';
import { useLanguage } from '@/context/LanguageContext';
import { UI_COPY, t } from '@/data/translations';

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line-strong bg-chrome shadow-[0_-4px_18px_rgba(0,0,0,0.04)] dark:shadow-[0_-6px_24px_rgba(0,0,0,0.4)]">
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-accent/45 to-transparent"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="font-mono text-xs text-muted">
            © {year} {t(UI_COPY.footer.rights, lang)}
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted">
            {t(UI_COPY.footer.builtWith, lang)}
          </p>
        </div>

        <SocialIconButtons className="shrink-0" />
      </div>
    </footer>
  );
}
