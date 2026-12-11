import React, { useState, useRef } from 'react';
import SEO from '../components/SEO';
import Img from '../components/Img';
import { BTN_CHAT, BTN_MAIN, BTN_QUIET, H1, H2, LEAD, WRAP } from '../components/Warm';
import WhatsAppIcon from '../components/WhatsAppIcon';
import {
  COMPANY_CONTACT_EMAIL, COMPANY_CONTACT_PHONE, COMPANY_TEL_HREF, WHATSAPP_HELLO_LINK, WHATSAPP_BULK_QUOTE_LINK,
  FARMER_PAYMENTS_PHONE_FORMATTED, FARMER_PAYMENTS_WHATSAPP_NUMBER, MILL_ADDRESS_LINES,
  REGISTERED_OFFICE_LINES, GOOGLE_MAPS_EMBED_URL, GOOGLE_MAPS_SHARE_URL,
} from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { useLanguage } from '../context/LanguageContext';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';

// Field names double as the EmailJS template's variables — renaming one silently drops it
// from the email the sales desk receives.
interface FormFields {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormFields = { name: '', email: '', phone: '', company: '', subject: '', message: '' };

/** Order the fields appear in, so validation can focus the first one that needs fixing. */
const FIELD_ORDER: (keyof FormFields)[] = ['name', 'email', 'phone', 'company', 'subject', 'message'];

/** The enquiries the sales desk actually gets, as one-tap starting points for the subject. */
const ENQUIRY_TOPICS = ['Buying rice', 'Stocking your rice', 'Bulk or export', 'My own brand', 'Visiting the mill', 'Samples'];

const ContactPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];


  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormFields>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Partial<Record<keyof FormFields, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter an email address so we can reply.';
    } else if (!/\S+@\S+\.\S/.test(formData.email)) {
      newErrors.email = 'That email doesn’t look quite right. Is there a typo?';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Pick a topic above, or write one in.';
    if (!formData.message.trim()) newErrors.message = 'A line or two is plenty: which rice, how much, which city.';

    setErrors(newErrors);
    // Send keyboard and screen-reader users straight to the first thing that needs fixing,
    // rather than leaving them on a submit button that silently did nothing.
    const first = FIELD_ORDER.find((f) => newErrors[f]);
    if (first) document.getElementById(first)?.focus();
    return !first;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof FormFields;
    setFormData({ ...formData, [name]: e.target.value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
    if (submitError) setSubmitError(null);
  };

  // Topic chips fill the subject field rather than replacing it with a <select>, so the
  // EmailJS template — which reads `subject` — keeps working unchanged, and anyone whose
  // enquiry fits none of them can still type their own.
  const pickTopic = (topic: string) => {
    setFormData({ ...formData, subject: topic });
    if (errors.subject) setErrors({ ...errors, subject: '' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // A visitor cannot act on "check your .env file", and this is a public marketing site.
    // Whatever is wrong with the configuration, what they need is another way to reach us.
    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS is not configured — VITE_EMAILJS_* missing from this build.');
      setSubmitError("We couldn't send that just now.");
      setIsSubmitting(false);
      return;
    }

    try {
      // Loaded on submit rather than with the page: most visitors use WhatsApp and never
      // send the form, so they should not download the mail client either.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(
        serviceId,
        templateId,
        form.current!,
        publicKey
      );

      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData(EMPTY_FORM);
    } catch (error) {
      // "Try again later" was actively misleading: a 404 from EmailJS means the account or
      // template is misconfigured, and no amount of retrying will fix it — the enquiry just
      // gets lost. Say something honest and put the mill's real channels next to it.
      console.error('EmailJS Error:', error);
      setSubmitError("We couldn't send that just now.");
      setIsSubmitting(false);
    }
  };

  const inputClasses = (fieldName: keyof FormFields) => `
    block w-full px-5 py-3.5 rounded-2xl bg-white border-2 text-[18px] text-brand-dark placeholder:text-text-muted
    transition-colors duration-200 focus:outline-none
    ${errors[fieldName] ? 'border-red-700' : 'border-brand-line focus:border-jaju'}
  `;

  // Wires a field to its error message: announced on focus, and flagged as invalid.
  const fieldA11y = (fieldName: keyof FormFields) => ({
    'aria-invalid': errors[fieldName] ? true : undefined,
    'aria-describedby': errors[fieldName] ? `${fieldName}-error` : undefined,
  });

  const fieldError = (fieldName: keyof FormFields) =>
    errors[fieldName] ? (
      <p id={`${fieldName}-error`} className="mt-2 text-[16px] text-red-700">{errors[fieldName]}</p>
    ) : null;

  const labelClasses = "block text-[18px] font-semibold text-brand-dark mb-2";
  const optional = <span className="text-text-muted font-normal">(optional)</span>;
  const required = <span className="text-jaju" aria-hidden="true">*</span>;

  return (
    <div className="overflow-x-clip">
      <SEO />

      <section className={`${WRAP} pt-10 sm:pt-16 pb-14 sm:pb-20 grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-center`}>
        <div>
          <h1 className={`${H1} mb-5`}>{t.contactTitle}</h1>
          <p className={`${LEAD} max-w-[40ch] mb-8`}>WhatsApp is the quickest way to reach us. We’re around Monday to Saturday, nine in the morning to six in the evening.</p>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP_HELLO_LINK} target="_blank" rel="noopener noreferrer" className={BTN_CHAT}><WhatsAppIcon className="w-5 h-5" />{t.ctaWhatsapp}</a>
            <a href={COMPANY_TEL_HREF} className={BTN_QUIET}><span dir="ltr">{COMPANY_CONTACT_PHONE}</span></a>
          </div>
        </div>
        <div className="rounded-[36px] overflow-hidden aspect-[4/3]">
          <Img src="images/shoot/guard.webp" loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 560px, 95vw" alt="The security guard smiling beside the Vagdevi signboard at the mill gate" className="vf-settle w-full h-full object-cover object-[70%_center]" />
        </div>
      </section>

      <section className="bg-haldi-soft py-14 sm:py-20">
        <div className={`${WRAP} grid md:grid-cols-3 gap-9 lg:gap-14`}>
          <div>
            <h2 className="font-head font-semibold text-[27px] leading-tight text-brand-dark mb-2">Come to the mill</h2>
            <p className="text-[18px] leading-relaxed text-text-body">{MILL_ADDRESS_LINES.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}</p>
          </div>
          <div>
            <h2 className="font-head font-semibold text-[27px] leading-tight text-brand-dark mb-2">Selling us paddy?</h2>
            <p className="text-[18px] leading-relaxed text-text-body">Bring your pattadar passbook, bank passbook and a copy of your Aadhaar. For anything about payments, message</p>
            <a href={`https://wa.me/${FARMER_PAYMENTS_WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] text-[20px] font-semibold text-jaju hover:text-jaju-dark">{FARMER_PAYMENTS_PHONE_FORMATTED}</a>
          </div>
          <div>
            <h2 className="font-head font-semibold text-[27px] leading-tight text-brand-dark mb-2">Our Hyderabad office</h2>
            <p className="text-[18px] leading-relaxed text-text-body">{REGISTERED_OFFICE_LINES.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}</p>
            <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="inline-flex items-center min-h-[44px] text-[18px] font-semibold text-jaju hover:text-jaju-dark">{COMPANY_CONTACT_EMAIL}</a>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={`${WRAP} grid lg:grid-cols-[.85fr_1.15fr] gap-12 lg:gap-16`}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mb-5">
              <h2 className={H2}>How to find us</h2>
              <a href={GOOGLE_MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className={BTN_MAIN}>Get directions</a>
            </div>
            <div className="rounded-[28px] overflow-hidden bg-brand-line h-[320px] lg:h-[540px]">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vagdevi Food Products location"
                className="w-full h-full block"
              ></iframe>
            </div>
            <a href={GOOGLE_MAPS_SHARE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[44px] mt-3 text-[18px] font-semibold text-jaju underline underline-offset-[6px] decoration-2 decoration-haldi hover:decoration-jaju">Read what visitors say about us on Google</a>
          </div>

          <div>
              <h2 className={`${H2} mb-3`}>Or write to us</h2>
              <p className="text-[18px] leading-relaxed text-text-body mb-8">We’ll write back within one working day.</p>

              {isSubmitted ? (
                <div role="status" className="bg-haldi-soft rounded-[28px] p-8 sm:p-12 text-center animate-[vf-fade-in_0.4s_ease-out]">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-jaju mb-6">
                    <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-head font-semibold text-[32px] text-brand-dark mb-2">Got it, thank you!</h3>
                  <p className="text-[18px] text-text-body mb-7 max-w-md mx-auto">We’ll write back within one working day, usually sooner.</p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className={BTN_QUIET}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  ref={form}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7 animate-[vf-fade-in_0.4s_ease-out]"
                >
                  {/* A failed send used to be a dead end — the visitor was told to try again
                      later, which does not help when the mail provider is misconfigured, and
                      the enquiry was simply lost. Offer the channels the mill actually runs on
                      instead; most visitors here are on a phone with WhatsApp open anyway. */}
                  {submitError && (
                    <div role="alert" className="bg-red-50 rounded-2xl text-red-900 px-6 py-5 text-[17px]">
                      <p className="font-semibold">{submitError}</p>
                      <p className="mt-1">Reach us directly and we will reply the same working day.</p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={WHATSAPP_BULK_QUOTE_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={BTN_CHAT}
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          WhatsApp us
                        </a>
                        <a
                          href={COMPANY_TEL_HREF}
                          className={BTN_QUIET}
                        >
                          {COMPANY_CONTACT_PHONE}
                        </a>
                        <a
                          href={`mailto:${COMPANY_CONTACT_EMAIL}`}
                          className={BTN_QUIET}
                        >
                          Email
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label htmlFor="name" className={labelClasses}>Your name {required}</label>
                      <input
                        type="text" name="name" id="name" autoComplete="name" value={formData.name} onChange={handleChange}
                        className={inputClasses('name')} placeholder="e.g. Ramesh Reddy" {...fieldA11y('name')}
                      />
                      {fieldError('name')}
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClasses}>Email {required}</label>
                      <input
                        type="email" name="email" id="email" autoComplete="email" inputMode="email" value={formData.email} onChange={handleChange}
                        className={inputClasses('email')} placeholder="you@company.com" {...fieldA11y('email')}
                      />
                      {fieldError('email')}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div>
                      <label htmlFor="phone" className={labelClasses}>Phone / WhatsApp {optional}</label>
                      <input
                        type="tel" name="phone" id="phone" autoComplete="tel" value={formData.phone} onChange={handleChange}
                        className={inputClasses('phone')} placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className={labelClasses}>Company {optional}</label>
                      <input
                        type="text" name="company" id="company" autoComplete="organization" value={formData.company} onChange={handleChange}
                        className={inputClasses('company')} placeholder="e.g. Sri Lakshmi Traders"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClasses}>What’s it about? {required}</label>
                    <div role="group" aria-label="Common topics" className="flex flex-wrap gap-2 mb-3">
                      {ENQUIRY_TOPICS.map((topic) => {
                        const active = formData.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            aria-pressed={active}
                            onClick={() => pickTopic(topic)}
                            className={`min-h-[46px] px-5 rounded-full border-2 text-[17px] font-medium transition-colors duration-200 ${active
                              ? 'bg-jaju text-white border-jaju'
                              : 'bg-white text-brand-dark border-brand-line hover:border-jaju'
                              }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange}
                      className={inputClasses('subject')} placeholder="Or something else" {...fieldA11y('subject')}
                    />
                    {fieldError('subject')}
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClasses}>Tell us more {required}</label>
                    <textarea
                      name="message" id="message" rows={5} value={formData.message} onChange={handleChange}
                      className={`${inputClasses('message')} resize-y`}
                      placeholder="Which rice, how much and where to. Whatever you know so far."
                      {...fieldA11y('message')}
                    ></textarea>
                    {fieldError('message')}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`${BTN_MAIN} min-w-[200px] disabled:opacity-70 disabled:cursor-not-allowed`}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <PaperAirplaneIcon className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="text-[16px] text-text-muted"><span className="text-jaju" aria-hidden="true">*</span> We need these to reply</p>
                  </div>
                </form>
              )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
