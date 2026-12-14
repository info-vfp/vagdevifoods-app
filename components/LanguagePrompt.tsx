import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { LANGUAGE_OPTIONS, useLanguage, type LangCode } from '../context/LanguageContext';

/** Each language's name in its own script, as a reader of that language recognises it. */
const NAMES: Record<LangCode, string> = {
  en: 'English',
  hi: 'हिंदी',
  te: 'తెలుగు',
  ta: 'தமிழ்',
  kn: 'ಕನ್ನಡ',
  ur: 'اردو',
};

/**
 * "Which language?", asked once, on a first visit.
 *
 * Many visitors read Telugu, Hindi, Tamil, Kannada or Urdu before English, and the language
 * strip under the header is easy to miss. So on a first visit this panel offers all six, the
 * phone's own language first. It sits at the bottom of the screen above the WhatsApp/Call
 * bar and does not cover or block the page: scrolling, reading and tapping still work, and
 * search engines do not treat it as an intrusive pop-up. Choosing a language or closing the
 * panel ends it for good (see LanguageContext); the strip and menu still switch any time.
 *
 * The question itself is written in every script at once, since we do not yet know which one
 * the visitor reads.
 */
const LanguagePrompt: React.FC = () => {
  const { askLanguage, suggestedLang, setLang, dismissLanguageQuestion } = useLanguage();
  if (!askLanguage) return null;

  const order = [
    ...(suggestedLang ? [suggestedLang] : []),
    ...LANGUAGE_OPTIONS.map((o) => o.value).filter((v) => v !== suggestedLang),
  ];

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="language-question"
      className="vf-rise fixed z-[96] inset-x-3 bottom-[84px] lg:bottom-6 lg:start-6 lg:end-auto lg:w-[440px] bg-white rounded-[24px] shadow-[0_24px_60px_-20px_rgba(58,27,18,0.55)] border border-brand-line p-5"
    >
      <div className="flex items-start gap-3 mb-4">
        <h2 id="language-question" className="flex-1 font-head font-semibold text-[19px] leading-snug text-brand-dark">
          <span lang="en" className="block">Choose your language</span>
          <span className="block text-[16px] font-medium text-text-body mt-0.5">
            <span lang="te">భాష</span> · <span lang="hi">भाषा</span> · <span lang="ta">மொழி</span> · <span lang="kn">ಭಾಷೆ</span> · <span lang="ur">زبان</span>
          </span>
        </h2>
        <button
          type="button"
          onClick={dismissLanguageQuestion}
          aria-label="Close"
          className="-mt-1 -me-1 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-brand-dark hover:bg-haldi-soft"
        >
          <XMarkIcon className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {order.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLang(code)}
            className={`min-h-[52px] rounded-2xl text-[18px] font-semibold transition-colors ${
              code === suggestedLang ? 'bg-brand-dark text-white' : 'bg-haldi-soft text-brand-dark hover:bg-haldi'
            }`}
          >
            {NAMES[code]}
          </button>
        ))}
      </div>
    </section>
  );
};

export default LanguagePrompt;
