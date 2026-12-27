import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { PROFILE } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';

interface NavbarProps {
  onOpenCvModal: () => void;
}

const NAV_ITEMS = [
  { id: 'about', labelKey: 'about' as const },
  { id: 'experience', labelKey: 'experience' as const },
  { id: 'projects', labelKey: 'projects' as const },
  { id: 'skills', labelKey: 'skills' as const },
  { id: 'contact', labelKey: 'contact' as const },
];

export function Navbar({ onOpenCvModal }: NavbarProps) {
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
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-bg/85 backdrop-blur-md'
          : 'border-transparent bg-bg/60 backdrop-blur-sm'
      }`}
    >
      <motion.div style={{ scaleX }} className="h-[2px] origin-left bg-accent" aria-hidden="true" />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-elevated font-mono text-xs font-semibold text-accent transition-transform group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:inline">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-subtle hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t(UI_COPY.nav[item.labelKey], lang)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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

          <button
            type="button"
            onClick={onOpenCvModal}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-line-strong bg-elevated px-3 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{t(UI_COPY.nav.downloadCv, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-line bg-elevated text-ink md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
                className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden"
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
              className="absolute inset-x-0 top-full z-40 border-b border-line bg-elevated px-4 py-4 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    {t(UI_COPY.nav[item.labelKey], lang)}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCvModal();
                  }}
                  className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink"
                >
                  <FileDown className="h-4 w-4" />
                  <span>{t(UI_COPY.hero.ctaCv, lang)}</span>
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
