import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ExternalLink, MapPin } from 'lucide-react';
import { SocialIconButtons } from '@/components/common/SocialIconButtons';
import { TechCarousel } from '@/components/sections/TechCarousel';
import { useLanguage } from '@/context/LanguageContext';
import { PROFILE, type ProfileLens } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';
import { scrollToSection } from '@/utils/scrollToSection';

interface HeroProps {
  lens: ProfileLens;
  onLensChange: (lens: ProfileLens) => void;
  cvHref: string;
}

export function Hero({ lens, onLensChange, cvHref }: HeroProps) {
  const { lang } = useLanguage();
  const lensCopy = PROFILE.lenses[lens];

  return (
    <section
      id="top"
      className="bg-signal-grid relative overflow-hidden border-b border-line pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.12fr_0.96fr] lg:gap-12 lg:px-8">
        <div className="min-w-0">
          {/* Identity line */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-3 font-mono text-xs font-medium tracking-[0.16em] text-accent uppercase sm:text-sm"
          >
            {PROFILE.fullName}
          </motion.p>

          {/* Dual-profile interactive headline — fixed height keeps Hero steady across ES/EN */}
          <div className="min-h-[260px] sm:min-h-[280px] lg:min-h-[320px]">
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
                  { id: 'fullstack', label: UI_COPY.hero.lensFullstack },
                  { id: 'markets', label: UI_COPY.hero.lensMarkets },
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
              onClick={(e) => scrollToSection(e, 'projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{t(UI_COPY.hero.ctaProjects, lang)}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-elevated px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t(UI_COPY.hero.ctaCv, lang)}</span>
            </a>

            <SocialIconButtons className="sm:pl-1" />
          </motion.div>
        </div>

        {/* Profile Spotlight Card with interactive Tech Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div className="card-surface relative overflow-hidden rounded-2xl p-4 sm:p-6">
            <div className="flex items-center gap-3 border-b border-line pb-5 sm:gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-subtle ring-1 ring-line-strong sm:h-20 sm:w-20">
                <img
                  src={assetUrl(PROFILE.portraitPath)}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-base leading-tight font-bold tracking-tight text-ink sm:text-xl">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {t(UI_COPY.hero.cardRole, lang)}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber" />
                  <span>{t(PROFILE.location, lang)}</span>
                </p>
              </div>
            </div>

            {/* Interactive tech icon carousel with hover arrows */}
            <div className="mt-5">
              <TechCarousel />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                {t(UI_COPY.hero.cardBadge, lang)}
              </span>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="font-mono text-xs font-semibold text-accent transition-opacity hover:opacity-80"
              >
                {t(UI_COPY.hero.ctaContact, lang)} →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
