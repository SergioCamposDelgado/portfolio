import { useEffect, useState, type ReactNode } from 'react';
import { LanguageContext, type Language } from '@/context/useLanguage';

const STORAGE_KEY = 'scd-lang';

function resolveInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      return saved;
    }
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith('es') ? 'es' : 'en';
  } catch {
    return 'es';
  }
}

/**
 * Provides persisted ES/EN language state and synchronizes `<html lang>`.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(resolveInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors (private mode / restricted environments)
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}
