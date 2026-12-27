import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { TelemetryWidget } from '@/components/sections/TelemetryWidget';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE, type ProfileLens } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { useLiveClock } from '@/hooks/useLiveClock';

interface HeroProps {
  lens: ProfileLens;
  onLensChange: (lens: ProfileLens) => void;
  onOpenCvModal: () => void;
}

export function Hero({ lens, onLensChange, onOpenCvModal }: HeroProps) {
  const { lang } = useLanguage();
  const sevilleTime = useLiveClock();
  const lensCopy = PROFILE.lenses[lens];

  return (
    <section
      id="top"
      className="bg-signal-grid relative overflow-hidden border-b border-line pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          {/* Status bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-elevated/90 px-3.5 py-1.5 font-mono text-xs text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {t(UI_COPY.hero.status, lang)}
            </span>
            <span className="font-mono text-xs text-muted tabular-nums">CET {sevilleTime}</span>
          </motion.div>

          {/* Identity line */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mb-3 font-mono text-xs font-medium tracking-[0.16em] text-muted uppercase sm:text-sm"
          >
            {PROFILE.fullName}
          </motion.p>

          {/* Dual-profile interactive headline */}
          <div className="min-h-[120px] sm:min-h-[155px] lg:min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lens}-${lang}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
                  {t(lensCopy.headline, lang)}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {t(lensCopy.subheadline, lang)}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive lens switcher */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              {t(UI_COPY.hero.lensLabel, lang)}:
            </span>
            <div
              className="inline-flex rounded-xl border border-line-strong bg-elevated p-1"
              role="group"
              aria-label={t(UI_COPY.hero.lensLabel, lang)}
            >
              {(
                [
                  { id: 'fullstack' as const, label: UI_COPY.hero.lensFullstack },
                  { id: 'markets' as const, label: UI_COPY.hero.lensMarkets },
                ] as const
              ).map((option) => {
                const active = lens === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onLensChange(option.id)}
                    aria-pressed={active}
                    className={`relative cursor-pointer rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active ? 'text-accent-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="profile-lens-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-accent"
                      />
                    )}
                    <span className="relative z-10">{t(option.label, lang)}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{t(UI_COPY.hero.ctaProjects, lang)}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-elevated px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileDown className="h-4 w-4" />
              <span>{t(UI_COPY.hero.ctaCv, lang)}</span>
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition-colors hover:border-line-strong hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition-colors hover:border-line-strong hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elevated text-muted transition-colors hover:border-line-strong hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <TelemetryWidget />
        </motion.div>
      </div>
    </section>
  );
}
