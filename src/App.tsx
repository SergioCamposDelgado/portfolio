import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { LanguageProvider } from '@/context/LanguageContext';
import { useLanguage } from '@/context/useLanguage';
import { ThemeProvider } from '@/context/ThemeContext';
import { PROFILE, type ProfileLens } from '@/data/profile';
import { UI_COPY, t } from '@/data/translations';
import { assetUrl } from '@/utils/assetUrl';

function PortfolioContent() {
  const { lang } = useLanguage();
  const [lens, setLens] = useState<ProfileLens>('fullstack');

  const activeCv = lens === 'markets' ? PROFILE.cvs[1] : PROFILE.cvs[0];
  const cvHref = assetUrl(activeCv.paths[lang]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-70 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        {t(UI_COPY.skipToContent, lang)}
      </a>

      <Navbar cvHref={cvHref} />

      <main id="main-content" className="relative z-0">
        <Hero lens={lens} onLensChange={setLens} cvHref={cvHref} />
        <About lens={lens} />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <PortfolioContent />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
