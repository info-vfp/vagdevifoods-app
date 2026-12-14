import React from 'react';
import SEO from '../components/SEO';
import Img from '../components/Img';
import { BrandTiles, RiceCards } from '../components/OrderBlocks';
import { H2, LEAD, WRAP } from '../components/Warm';
import { PACK_SIZES, BYPRODUCTS_DATA, FESTIVAL_PACK_PINK_URL } from '../constants';
import { ORDER_TRANSLATIONS } from '../content/orderTranslations';
import { productSchemas } from '../content/structuredData';
import { useLanguage } from '../context/LanguageContext';


const ProductsPage: React.FC = () => {
  const { lang } = useLanguage();
  const o = ORDER_TRANSLATIONS[lang];

  return (
    <div className="overflow-x-clip">
      <SEO schema={productSchemas()} />

      {/* The rices and how to order them, first; rates change every few days, so each card
          asks for today's rate rather than showing a price. */}
      <section className="pt-8 sm:pt-14 pb-12 sm:pb-20">
        <div className={WRAP}>
          <h1 className="font-head font-semibold text-[42px] sm:text-[64px] leading-[1.04] text-brand-dark mb-3">{o.riceTitle}</h1>
          <p className={`${LEAD} mb-7 max-w-[60ch]`}>{o.riceSub}</p>
          <RiceCards eager headingLevel="h2" />
        </div>
      </section>

      <section id="brands" className="scroll-mt-20 bg-haldi-soft py-12 sm:py-20">
        <div className={WRAP}>
          <h2 className={`${H2} mb-7`}>{o.brandsTitle}</h2>
          <BrandTiles />
        </div>
      </section>

      <section className="py-12 sm:py-20">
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
                <Img src={FESTIVAL_PACK_PINK_URL} alt="" sizes="(min-width: 640px) 180px, 30vw" className="mx-auto h-auto drop-shadow-[0_14px_16px_rgba(58,27,18,0.28)]" style={{ width: `${[62, 88, 98][i]}%` }} />
                <div className="font-head font-semibold text-[28px] sm:text-[34px] leading-none text-brand-dark mt-5 mb-1.5">{pk.kg}</div>
                <div className="text-[16px] sm:text-[17px] leading-snug text-text-body">{pk.use}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-24">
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
