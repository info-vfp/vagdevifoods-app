import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

// Odia ('or') was offered for a while and has been withdrawn. A visitor who had picked it still
// has 'or' in localStorage; isLangCode rejects it, so they fall back to English cleanly.
export type LangCode = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'ur';

/**
 * Every language, labelled in its own script.
 *
 * Lives here rather than in a component because two controls render it: the compact
 * <select> the desktop nav uses, and the always-visible LanguageStrip on phones.
 * The label is deliberately the endonym — a reader who cannot read Latin script
 * recognises "తెలుగు" but gets nothing from "TE".
 */
export const LANGUAGE_OPTIONS: { value: LangCode; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'hi', label: 'हिंदी' },
  { value: 'te', label: 'తెలుగు' },
  { value: 'ta', label: 'தமிழ்' },
  { value: 'kn', label: 'ಕನ್ನಡ' },
  { value: 'ur', label: 'اردو' },
];

/** Languages written right-to-left. Drives the `dir` attribute and Tailwind's rtl: variant. */
export const RTL_LANGUAGES: ReadonlySet<LangCode> = new Set<LangCode>(['ur']);

const STORAGE_KEY = 'vf_lang';
/** Set once the visitor has answered (or closed) the first-visit language question. */
const ASKED_KEY = 'vf_lang_asked';

interface LanguageContextValue {
  lang: LangCode;
  /** Switch language. Called by the visitor, so it is remembered and ends the first-visit question. */
  setLang: (lang: LangCode) => void;
  /** True on a first visit until the visitor picks a language or closes the question. */
  askLanguage: boolean;
  /** The phone's own language, if it is one of ours: offered first in the question. */
  suggestedLang: LangCode | null;
  /** Close the first-visit question without choosing; it is not asked again. */
  dismissLanguageQuestion: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const isLangCode = (value: unknown): value is LangCode =>
  value === 'en' || value === 'hi' || value === 'te' ||
  value === 'ta' || value === 'kn' || value === 'ur';

/**
 * Google Fonts family names for the non-Latin scripts, keyed by language.
 *
 * These are deliberately kept out of index.html. Requesting all of them up front made the
 * font stylesheet render-blocking for ~2s on mobile, on behalf of scripts that the large
 * majority of visitors never switch to. They are fetched on demand instead.
 */
const SCRIPT_FONTS: Partial<Record<LangCode, string>> = {
  hi: 'Noto+Sans+Devanagari:wght@400;600;700',
  te: 'Noto+Sans+Telugu:wght@400;600;700&family=Baloo+Tammudu+2:wght@500;600;700&family=Hind+Guntur:wght@400;500;600',
  ta: 'Noto+Sans+Tamil:wght@400;600;700&family=Baloo+Thambi+2:wght@500;600;700&family=Hind+Madurai:wght@400;500;600',
  kn: 'Noto+Sans+Kannada:wght@400;600;700&family=Baloo+Tamma+2:wght@500;600;700&family=Hind+Mysuru:wght@400;500;600',
  // Nastaliq is the script Urdu readers expect; Noto Sans Arabic would look wrong to them.
  ur: 'Noto+Nastaliq+Urdu:wght@400;600;700',
};

const loadedScripts = new Set<LangCode>();

/** The first of the phone's preferred languages that the site speaks, other than English. */
const phoneLanguage = (): LangCode | null => {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const code = tag.toLowerCase().split('-')[0];
    if (code !== 'en' && isLangCode(code)) return code;
  }
  return null;
};

const remember = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Private mode or storage full: the choice lasts for this visit only. */
  }
};

/** Appends the script's font stylesheet once, the first time that language is selected. */
const ensureScriptFont = (lang: LangCode) => {
  const family = SCRIPT_FONTS[lang];
  if (!family || loadedScripts.has(lang) || typeof document === 'undefined') return;
  loadedScripts.add(lang);

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
  document.head.appendChild(link);
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Reading localStorage during initialisation would produce a hydration mismatch for
  // anyone who had previously chosen another language.
  const [lang, setLangState] = useState<LangCode>('en');
  const [askLanguage, setAskLanguage] = useState(false);
  const [suggestedLang, setSuggestedLang] = useState<LangCode | null>(null);

  // Restore the saved choice after mount, once hydration is safely done. On a first visit
  // (nothing chosen, never asked) offer the languages instead of assuming English.
  useEffect(() => {
    let stored: string | null = null;
    let asked: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
      asked = window.localStorage.getItem(ASKED_KEY);
    } catch {
      /* Storage blocked: treat as a first visit. */
    }
    // Deliberate: localStorage only exists in the browser, and reading it during the first
    // render would make hydration disagree with the pre-rendered page.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (isLangCode(stored)) setLangState(stored);
    else if (!asked) {
      setSuggestedLang(phoneLanguage());
      setAskLanguage(true);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    ensureScriptFont(lang);
    document.documentElement.lang = lang === 'en' ? 'en-IN' : lang;
    document.documentElement.dir = RTL_LANGUAGES.has(lang) ? 'rtl' : 'ltr';
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next);
        setAskLanguage(false);
        remember(STORAGE_KEY, next);
        remember(ASKED_KEY, '1');
      },
      askLanguage,
      suggestedLang,
      dismissLanguageQuestion: () => {
        setAskLanguage(false);
        remember(ASKED_KEY, '1');
      },
    }),
    [lang, askLanguage, suggestedLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
};
