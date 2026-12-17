import React from 'react';
import Arrow from '../components/Arrow';
import SEO from '../components/SEO';
import Img from '../components/Img';
import BrandDoors, { doorPackSizes } from '../components/BrandDoors';
import { H1, H2, LEAD, LINK, WRAP } from '../components/Warm';
import { RICE_VARIETIES_DATA, PACK_SIZES, BYPRODUCTS_DATA, FESTIVAL_PACK_PINK_URL, buildVarietyQuoteLink } from '../constants';
import { MAIN_TRANSLATIONS } from '../content/mainTranslations';
import { productSchemas } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';
import { useWa } from '../context/useWa';

/** What each variety is for, as the answer to "what are you cooking?". */
const DISHES: Record<string, string> = {
  JSR: 'Pulao, jeera rice, dal-chawal',
  HMT: 'Sambar, rasam, curd rice',
  RNR: 'Something lighter',
};

const ProductsPage: React.FC = () => {
  const wa = useWa();
  const { lang } = useLanguage();
  const t = MAIN_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO schema={productSchemas()} />

      <section className="pt-10 sm:pt-16 pb-16 sm:pb-28">
        <div className={WRAP}>
          <h1 className={`${H1} mb-4`}>{t.productsTitle}</h1>
          <p className={`${LEAD} mb-10 sm:mb-14`}>{t.productsSub}</p>

          <div className="grid md:grid-cols-3 gap-5">
            {RICE_VARIETIES_DATA.map((v, i) => (
              <div key={v.name} className="bg-white rounded-[32px] overflow-hidden flex flex-col">
                {/* The rice in a round plate, half over the edge of the card. */}
                <div className="bg-haldi-soft pt-6 pb-5 sm:pt-9 sm:pb-7 grid place-items-center">
                  <div className="w-[150px] h-[150px] sm:w-[210px] sm:h-[210px] rounded-full overflow-hidden border-[8px] sm:border-[10px] border-white shadow-[0_14px_26px_-10px_rgba(58,27,18,0.35)]">
                    <Img src={v.imageUrl} alt={`${v.name} rice, close up`} sizes="(min-width: 640px) 190px, 134px" loading={i === 0 ? 'eager' : undefined} fetchPriority={i === 0 ? 'high' : undefined} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="p-5 sm:p-7 flex flex-col flex-1">
                  <h2 className="font-head font-semibold text-[28px] leading-tight text-jaju mb-3">{DISHES[v.name]}</h2>
                  <h3 className="text-[19px] font-semibold text-brand-dark mb-2">{v.name}, also called {v.altName.split(' · ').join(' or ')}</h3>
                  <p className="text-[18px] leading-relaxed text-text-body mb-4">{v.description}</p>
                  <p className="text-[17px] text-text-muted mb-4">Comes as {v.types.map((x) => x.toLowerCase()).join(' or ')}.</p>
                  <a href={wa(buildVarietyQuoteLink(`${v.name} / ${v.altName} rice`))} target="_blank" rel="noopener noreferrer" className={`${LINK} mt-auto self-start`}>{t.enquire} <Arrow /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="scroll-mt-20 bg-haldi-soft py-16 sm:py-28">
        <div className={WRAP}>
          <h2 className={`${H2} text-center mb-8`}>{t.brandsTitle}</h2>
          <BrandDoors />
        </div>
      </section>

      <section className="py-16 sm:py-28">
        <div className={`${WRAP} grid lg:grid-cols-[.9fr_1.1fr] gap-10 lg:gap-20 items-center`}>
          <div>
            <h2 className={`${H2} mb-5`}>How big a bag?</h2>
            <p className="text-[19px] leading-relaxed text-text-body max-w-[46ch]">
              However many you’re feeding, there’s a size for it. For bulk orders we pack 50 kg too, and we can print your own name on any of them.
            </p>
          </div>
          <div className="flex items-end justify-center gap-5 sm:gap-10">
            {PACK_SIZES.map((pk, i) => (
              <div key={pk.kg} className="text-center w-[30%] max-w-[180px]">
                <Img src={FESTIVAL_PACK_PINK_URL} alt="" sizes={doorPackSizes(FESTIVAL_PACK_PINK_URL)} className="mx-auto h-auto drop-shadow-[0_14px_16px_rgba(58,27,18,0.28)]" style={{ width: `${[62, 88, 98][i]}%` }} />
                <div className="font-head font-semibold text-[28px] sm:text-[34px] leading-none text-brand-dark mt-5 mb-1.5">{pk.kg}</div>
                <div className="text-[16px] sm:text-[17px] leading-snug text-text-body">{pk.use}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-28">
        <div className={WRAP}>
          <div className="rounded-[36px] overflow-hidden bg-brand-dark text-white grid lg:grid-cols-2">
            <div className="min-h-[180px] sm:min-h-[260px] overflow-hidden">
              <Img src="images/shoot/grain_fall.webp" alt="Golden grain falling in the sunlight" sizes="(min-width: 1024px) 600px, 95vw" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 sm:p-12">
              <h2 className="font-head font-semibold text-[32px] sm:text-[42px] leading-tight text-haldi mb-6">Nothing goes to waste</h2>
              <dl className="flex flex-col gap-5">
                {BYPRODUCTS_DATA.map((b) => (
                  <div key={b.n}>
                    <dt className="font-head font-semibold text-[23px] leading-tight">{b.n}</dt>
                    <dd className="text-[18px] leading-relaxed text-white/85">{b.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
