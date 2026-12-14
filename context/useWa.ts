import { useCallback } from 'react';
import { useLanguage } from './LanguageContext';
import { localizeWa } from '../content/whatsapp';

/** `wa(href)`: a WhatsApp link with its pre-typed message in the visitor's chosen language. */
export const useWa = () => {
  const { lang } = useLanguage();
  return useCallback((href: string) => localizeWa(href, lang), [lang]);
};
