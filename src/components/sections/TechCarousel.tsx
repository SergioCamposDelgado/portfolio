import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { TechIcon } from '@/components/common/TechIcon';
import { useLanguage } from '@/context/LanguageContext';
import { TECH_STACK_SLIDES, type TechSlide } from '@/data/techIcons';
import { t } from '@/data/translations';

const AUTO_INTERVAL_MS = 4600;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -28 : 28,
    opacity: 0,
  }),
};

interface TechCarouselProps {
  variant?: 'compact' | 'large';
  slides?: readonly TechSlide[];
}

export function TechCarousel({
  variant = 'compact',
  slides = TECH_STACK_SLIDES,
}: TechCarouselProps) {
  const { lang } = useLanguage();
  const isLarge = variant === 'large';

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const total = slides.length;
  const activeSlide = slides[index];

  const advance = useCallback(
    (delta: number) => {
      setDirection(delta);
      setIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  // Manual navigation pauses auto-advance so the visitor can read calmly
  const goStepManual = (delta: number) => {
    setUserPaused(true);
    advance(delta);
  };

  const goToManual = (nextIdx: number) => {
    setUserPaused(true);
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(nextIdx);
  };

  useEffect(() => {
    if (hovered || userPaused) return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      advance(1);
    }, AUTO_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [hovered, userPaused, advance]);

  const layoutPillId = isLarge ? 'stack-cat-pill' : 'tech-cat-pill';

  return (
    <div
      className="group/carousel relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Single-row segmented tabs: compact spacing down to 320px, symmetric grid on sm+ */}
      <div
        className={`flex flex-wrap items-center justify-center gap-0.5 rounded-xl bg-subtle/75 p-1 sm:grid sm:grid-cols-5 sm:gap-1 ${
          isLarge ? 'mx-auto mb-6 max-w-2xl' : 'mb-3'
        }`}
        role="tablist"
        aria-label={
          isLarge
            ? lang === 'es'
              ? 'Categorías del stack'
              : 'Stack categories'
            : lang === 'es'
              ? 'Categorías tecnológicas'
              : 'Technology categories'
        }
      >
        {slides.map((slide, idx) => {
          const active = idx === index;
          const shortText = slide.compactLabel ? t(slide.compactLabel, lang) : t(slide.label, lang);
          const fullText = t(slide.label, lang);
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => goToManual(idx)}
              className={`relative cursor-pointer rounded-lg text-center font-mono font-medium whitespace-nowrap transition-colors ${
                isLarge
                  ? 'px-1 py-2 text-[9.5px] min-[360px]:px-1.5 min-[360px]:text-[10.5px] sm:px-2 sm:text-xs lg:px-3 lg:text-sm'
                  : 'px-1 py-1.5 text-[9.5px] min-[360px]:text-[10px] sm:px-1.5 sm:text-[11px]'
              } ${active ? 'text-accent-ink' : 'text-muted hover:text-ink'}`}
            >
              {active && (
                <motion.span
                  layoutId={layoutPillId}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-accent shadow-xs"
                />
              )}
              {isLarge && slide.compactLabel ? (
                <>
                  <span className="relative z-10 lg:hidden">{shortText}</span>
                  <span className="relative z-10 hidden lg:inline">{fullText}</span>
                </>
              ) : (
                <span className="relative z-10">{isLarge ? fullText : shortText}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Borderless viewport with vertical padding so hovered tiles never clip */}
      <div
        className={`relative ${isLarge ? 'min-h-[348px] sm:min-h-[360px]' : 'min-h-[304px] sm:min-h-[214px]'}`}
      >
        <button
          type="button"
          onClick={() => goStepManual(-1)}
          aria-label={
            isLarge
              ? lang === 'es'
                ? 'Bloque anterior del stack'
                : 'Previous stack category'
              : lang === 'es'
                ? 'Tecnologías anteriores'
                : 'Previous technologies'
          }
          className={`absolute top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-elevated text-ink shadow-md transition-all duration-200 hover:border-accent hover:text-accent focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            isLarge
              ? 'left-1 h-9 w-9 opacity-0 group-hover/carousel:opacity-100 sm:-left-5 sm:h-10 sm:w-10'
              : 'left-1 h-8 w-8 opacity-0 group-hover/carousel:opacity-100 sm:-left-2'
          }`}
        >
          <ChevronLeft className={isLarge ? 'h-5 w-5' : 'h-4 w-4'} />
        </button>

        <div className="overflow-hidden px-1 py-2">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={
                isLarge
                  ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4'
                  : 'grid grid-cols-2 gap-2.5 sm:grid-cols-3'
              }
            >
              {activeSlide.items.map((item) => {
                const displayName = !isLarge && item.compactName ? item.compactName : item.name;
                return (
                  <div
                    key={item.name}
                    className={`flex h-full flex-col items-center justify-center rounded-xl border border-line text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 ${
                      isLarge
                        ? 'min-h-[154px] gap-2.5 bg-elevated px-3 py-4 hover:bg-subtle/50 sm:min-h-[172px] sm:gap-3 sm:px-4 sm:py-5'
                        : 'min-h-[92px] gap-2 bg-bg/70 px-2 py-3.5 hover:bg-subtle/60'
                    }`}
                  >
                    <TechIcon
                      name={item.key}
                      className={isLarge ? 'h-10 w-10 sm:h-12 sm:w-12' : 'h-8 w-8'}
                    />
                    <div className="w-full min-w-0">
                      <p
                        className={`font-mono font-semibold text-ink ${
                          isLarge
                            ? 'text-xs sm:text-sm'
                            : 'text-[10.5px] text-ink/90 sm:text-[11px]'
                        }`}
                      >
                        {displayName}
                      </p>
                      {isLarge && item.note && (
                        <p className="mt-1 flex min-h-[2rem] items-center justify-center text-[11px] leading-snug text-muted sm:text-xs">
                          {t(item.note, lang)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => goStepManual(1)}
          aria-label={
            isLarge
              ? lang === 'es'
                ? 'Siguiente bloque del stack'
                : 'Next stack category'
              : lang === 'es'
                ? 'Siguientes tecnologías'
                : 'Next technologies'
          }
          className={`absolute top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-elevated text-ink shadow-md transition-all duration-200 hover:border-accent hover:text-accent focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            isLarge
              ? 'right-1 h-9 w-9 opacity-0 group-hover/carousel:opacity-100 sm:-right-5 sm:h-10 sm:w-10'
              : 'right-1 h-8 w-8 opacity-0 group-hover/carousel:opacity-100 sm:-right-2'
          }`}
        >
          <ChevronRight className={isLarge ? 'h-5 w-5' : 'h-4 w-4'} />
        </button>
      </div>

      {/* Fixed-height indicator row: dots stay centered, Play button fades in without shifting layout */}
      <div
        className={`relative flex h-6 items-center justify-center ${isLarge ? 'mt-4' : 'mt-2.5'}`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {slides.map((slide, idx) => (
            <span
              key={slide.id}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === index ? 'w-7 bg-accent' : 'w-1.5 bg-line-strong'
              }`}
            />
          ))}
        </div>

        <AnimatePresence>
          {userPaused && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.18 }}
              onClick={() => setUserPaused(false)}
              aria-label={lang === 'es' ? 'Reanudar carrusel' : 'Resume carousel'}
              className="absolute right-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-line bg-subtle text-muted transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Play className="h-2.5 w-2.5 fill-current" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
