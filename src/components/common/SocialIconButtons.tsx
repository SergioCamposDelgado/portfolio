import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE } from '@/data/profile';
import { WHATSAPP_ICON } from '@/data/techIcons';
import { UI_COPY, t } from '@/data/translations';

interface SocialIconButtonsProps {
  className?: string;
}

const BASE_BTN_CLASS =
  'inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent';

/**
 * Shared row of quick-action contact & profile icon buttons (GitHub, LinkedIn, WhatsApp, Phone, Email).
 */
export function SocialIconButtons({ className = '' }: SocialIconButtonsProps) {
  const { lang } = useLanguage();

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={`${BASE_BTN_CLASS} hover:border-line-strong hover:text-ink`}
      >
        <Github className="h-4 w-4" />
      </a>
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={`${BASE_BTN_CLASS} hover:border-line-strong hover:text-ink`}
      >
        <Linkedin className="h-4 w-4" />
      </a>
      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={`${BASE_BTN_CLASS} hover:border-[#15803d]/60 hover:text-[#15803d] dark:hover:border-[#25D366]/60 dark:hover:text-[#25D366]`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d={WHATSAPP_ICON.path} />
        </svg>
      </a>
      <a
        href={PROFILE.phoneHref}
        aria-label={t(UI_COPY.contact.callPhone, lang)}
        className={`${BASE_BTN_CLASS} hover:border-accent hover:text-accent`}
      >
        <Phone className="h-4 w-4" />
      </a>
      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Email"
        className={`${BASE_BTN_CLASS} hover:border-line-strong hover:text-ink`}
      >
        <Mail className="h-4 w-4" />
      </a>
    </div>
  );
}
