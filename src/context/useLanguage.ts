import { createContext, useContext } from 'react';

export type Language = 'es' | 'en';

export interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Returns the active bilingual state (`es` / `en`) and language setter.
 */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
