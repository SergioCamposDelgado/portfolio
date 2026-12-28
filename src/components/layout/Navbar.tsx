import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { PROFILE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';
import { scrollToSection } from '@/utils/scrollToSection';

interface NavbarProps {
  cvHref: string;
}

const NAV_ITEMS = [
  { id: 'about', labelKey: 'about' as const },
  { id: 'experience', labelKey: 'experience' as const },
  { id: 'projects', labelKey: 'projects' as const },
  { id: 'skills', labelKey: 'skills' as const },
  { id: 'contact', labelKey: 'contact' as const },
];

export function Navbar({ cvHref }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line-strong bg-chrome/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'shadow-[0_6px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.55)]'
          : 'shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.35)]'
      }`}
    >
      <div className="h-[3px] w-full bg-black/10 dark:bg-white/10" aria-hidden="true">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-emerald-600 shadow-[0_0_8px_rgba(5,150,105,0.45)] dark:bg-accent dark:shadow-[0_0_10px_rgba(16,245,160,0.45)]"
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => scrollToSection(e, 'top')}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-subtle ring-1 ring-accent/45 transition-transform group-hover:scale-105">
            <img
              src={assetUrl(PROFILE.portraitPath)}
              alt={PROFILE.fullName}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight whitespace-nowrap text-ink sm:inline">
            {PROFILE.fullName}
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex lg:gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className="rounded-lg px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:bg-elevated/80 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent xl:px-3"
            >
              {t(UI_COPY.nav[item.labelKey], lang)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            className="inline-flex items-center rounded-lg border border-line bg-elevated p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switcher"
          >
            {(['es', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className={`relative cursor-pointer rounded-md px-2 py-1 font-medium uppercase transition-colors ${
                    active ? 'text-accent-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-accent"
                    />
                  )}
                  <span className="relative z-10">{code}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-elevated text-muted transition-colors hover:border-line-strong hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-line-strong bg-elevated px-3 py-2 font-mono text-xs font-medium whitespace-nowrap text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{t(UI_COPY.nav.downloadCv, lang)}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-elevated text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Overlay mobile drawer — never pushes main content */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {createPortal(
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden"
                aria-hidden="true"
              />,
              document.body,
            )}
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-line bg-elevated px-4 py-4 shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      scrollToSection(e, item.id);
                      setMenuOpen(false);
                    }}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    {t(UI_COPY.nav[item.labelKey], lang)}
                  </a>
                ))}
                <a
                  href={cvHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{t(UI_COPY.hero.ctaCv, lang)}</span>
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
