import type { LangCode } from '../context/LanguageContext';

/**
 * The plain, practical words on the home page and Our rice: what we sell, in what bags, and
 * how to order. Written for shopkeepers, caterers and households reading on a phone, often
 * in their own language, so every line is short and concrete.
 *
 * Prices are not listed: rates change every few days. Every rice offers "Ask today's rate",
 * which opens WhatsApp with the question already typed.
 *
 * The non-English copy is machine-assisted and has not been read by a native speaker yet.
 */
export interface OrderTranslation {
  kicker: string;
  title: string;
  sub: string;
  rateCta: string;
  facts: string[];
  riceTitle: string;
  riceSub: string;
  bestFor: string;
  comesAs: string;
  bags: string;
  dishes: Record<'JSR' | 'HMT' | 'RNR', string>;
  needTitle: string;
  paths: Record<'shop' | 'cater' | 'bulk' | 'home' | 'farm', { t: string; d: string }>;
  brandsTitle: string;
  brandLines: Record<string, string>;
  trustTitle: string;
  trust: string[];
  seeMill: string;
}

export const ORDER_TRANSLATIONS: Record<LangCode, OrderTranslation> = {
  en: {
    kicker: 'Rice mill · Miryalaguda, Telangana · since 2017',
    title: 'JSR, HMT and RNR rice, straight from our mill',
    sub: 'For shops, caterers and homes. Steam or double boiled, in 10, 26, 30 and 50 kg bags, delivered across seven states.',
    rateCta: 'Ask today’s rate',
    facts: ['Open 24 hours', 'Lab report with every lot', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'Our rice',
    riceSub: 'Three rices, each as steam or double boiled. Rates change every few days, so ask for today’s.',
    bestFor: 'Best for',
    comesAs: 'Steam or double boiled',
    bags: 'Bags: 10 · 26 · 30 · 50 kg',
    dishes: { JSR: 'Biryani, pulao, bagara annam', HMT: 'Sambar, rasam, curd rice, daily meals', RNR: 'Light daily meals' },
    needTitle: 'What do you need?',
    paths: {
      shop: { t: 'I run a shop', d: 'Stock Surya and Festival rice' },
      cater: { t: 'I cater events', d: 'Work out the bags for your guests' },
      bulk: { t: 'I buy in bulk', d: 'By the truckload, with a lab report' },
      home: { t: 'For my home', d: 'Find a shop near you' },
      farm: { t: 'I grow paddy', d: 'Weighed, tested and paid on one visit' },
    },
    brandsTitle: 'Our brands',
    brandLines: { Surya: 'Everyday rice, pink and black bags', Dwaarka: 'Premium raw rice for traders', Festival: 'For weddings and festivals', 'Tamil Express': 'Aged Akshaya Ponni rice' },
    trustTitle: 'Why buy from us',
    trust: ['Our own mill since 2017', 'ISO 22000 certified, FSSAI licensed, APEDA registered', 'Every lot tested, with a lab report', 'Delivered across seven states'],
    seeMill: 'See inside the mill',
  },
  hi: {
    kicker: 'चावल मिल · मिर्यालगुडा, तेलंगाना · 2017 से',
    title: 'JSR, HMT और RNR चावल, सीधे हमारी मिल से',
    sub: 'दुकानों, कैटरर्स और घरों के लिए। स्टीम या डबल बॉयल्ड, 10, 26, 30 और 50 किलो की बोरियों में, सात राज्यों में डिलीवरी।',
    rateCta: 'आज का रेट पूछें',
    facts: ['24 घंटे खुला', 'हर लॉट के साथ लैब रिपोर्ट', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'हमारा चावल',
    riceSub: 'तीन तरह का चावल, हर एक स्टीम या डबल बॉयल्ड। रेट हर कुछ दिनों में बदलता है, इसलिए आज का रेट पूछें।',
    bestFor: 'किसके लिए',
    comesAs: 'स्टीम या डबल बॉयल्ड',
    bags: 'बोरियाँ: 10 · 26 · 30 · 50 किलो',
    dishes: { JSR: 'बिरयानी, पुलाव, बगारा अन्नम', HMT: 'सांभर, रसम, दही चावल, रोज़ का खाना', RNR: 'हल्का रोज़ का खाना' },
    needTitle: 'आपको क्या चाहिए?',
    paths: {
      shop: { t: 'मेरी दुकान है', d: 'सूर्या और फ़ेस्टिवल चावल रखें' },
      cater: { t: 'मैं कैटरिंग करता हूँ', d: 'मेहमानों के हिसाब से बोरियाँ जानें' },
      bulk: { t: 'मैं थोक में खरीदता हूँ', d: 'ट्रक भर, लैब रिपोर्ट के साथ' },
      home: { t: 'घर के लिए', d: 'अपने पास की दुकान खोजें' },
      farm: { t: 'मैं धान उगाता हूँ', d: 'एक ही बार में तौल, जाँच और भुगतान' },
    },
    brandsTitle: 'हमारे ब्रांड',
    brandLines: { Surya: 'रोज़ का चावल, गुलाबी और काली बोरी', Dwaarka: 'व्यापारियों के लिए प्रीमियम कच्चा चावल', Festival: 'शादियों और त्योहारों के लिए', 'Tamil Express': 'पुराना अक्षया पोन्नी चावल' },
    trustTitle: 'हमसे क्यों खरीदें',
    trust: ['2017 से हमारी अपनी मिल', 'ISO 22000 प्रमाणित, FSSAI लाइसेंस, APEDA पंजीकृत', 'हर लॉट की जाँच, लैब रिपोर्ट के साथ', 'सात राज्यों में डिलीवरी'],
    seeMill: 'मिल के अंदर देखें',
  },
  te: {
    kicker: 'రైస్ మిల్లు · మిర్యాలగూడ, తెలంగాణ · 2017 నుండి',
    title: 'JSR, HMT, RNR బియ్యం, నేరుగా మా మిల్లు నుండి',
    sub: 'దుకాణాలు, క్యాటరర్లు, ఇళ్ల కోసం. స్టీమ్ లేదా డబుల్ బాయిల్డ్, 10, 26, 30, 50 కిలోల బస్తాల్లో, ఏడు రాష్ట్రాలకు డెలివరీ.',
    rateCta: 'ఈరోజు ధర అడగండి',
    facts: ['24 గంటలు తెరిచి ఉంటుంది', 'ప్రతి లాట్‌కు ల్యాబ్ రిపోర్ట్', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'మా బియ్యం',
    riceSub: 'మూడు రకాల బియ్యం, ఒక్కొక్కటి స్టీమ్ లేదా డబుల్ బాయిల్డ్. ధర కొన్ని రోజులకే మారుతుంది, అందుకే ఈరోజు ధర అడగండి.',
    bestFor: 'దేనికి బాగుంటుంది',
    comesAs: 'స్టీమ్ లేదా డబుల్ బాయిల్డ్',
    bags: 'బస్తాలు: 10 · 26 · 30 · 50 కిలోలు',
    dishes: { JSR: 'బిర్యానీ, పులావ్, బగారా అన్నం', HMT: 'సాంబార్, రసం, పెరుగన్నం, రోజువారీ భోజనం', RNR: 'తేలికైన రోజువారీ భోజనం' },
    needTitle: 'మీకు ఏం కావాలి?',
    paths: {
      shop: { t: 'నాకు దుకాణం ఉంది', d: 'సూర్య, ఫెస్టివల్ బియ్యం అమ్మండి' },
      cater: { t: 'నేను క్యాటరింగ్ చేస్తాను', d: 'అతిథులకు ఎన్ని బస్తాలు కావాలో తెలుసుకోండి' },
      bulk: { t: 'నేను బల్క్‌గా కొంటాను', d: 'లారీ లెక్కన, ల్యాబ్ రిపోర్ట్‌తో' },
      home: { t: 'ఇంటి కోసం', d: 'మీ దగ్గర దుకాణం కనుగొనండి' },
      farm: { t: 'నేను వడ్లు పండిస్తాను', d: 'ఒకే సారి తూకం, పరీక్ష, చెల్లింపు' },
    },
    brandsTitle: 'మా బ్రాండ్లు',
    brandLines: { Surya: 'రోజువారీ బియ్యం, పింక్ మరియు బ్లాక్ బస్తాలు', Dwaarka: 'వ్యాపారుల కోసం ప్రీమియం ముడి బియ్యం', Festival: 'పెళ్లిళ్లు, పండుగల కోసం', 'Tamil Express': 'పాత అక్షయ పొన్ని బియ్యం' },
    trustTitle: 'మా దగ్గర ఎందుకు కొనాలి',
    trust: ['2017 నుండి మా సొంత మిల్లు', 'ISO 22000 సర్టిఫైడ్, FSSAI లైసెన్స్, APEDA నమోదు', 'ప్రతి లాట్ పరీక్ష, ల్యాబ్ రిపోర్ట్‌తో', 'ఏడు రాష్ట్రాలకు డెలివరీ'],
    seeMill: 'మిల్లు లోపల చూడండి',
  },
  ta: {
    kicker: 'அரிசி ஆலை · மிரியாலகுடா, தெலங்கானா · 2017 முதல்',
    title: 'JSR, HMT, RNR அரிசி, நேரடியாக எங்கள் ஆலையிலிருந்து',
    sub: 'கடைகள், கேட்டரர்கள், வீடுகளுக்கு. ஸ்டீம் அல்லது டபுள் பாய்ல்டு, 10, 26, 30, 50 கிலோ மூட்டைகளில், ஏழு மாநிலங்களுக்கு டெலிவரி.',
    rateCta: 'இன்றைய விலை கேளுங்கள்',
    facts: ['24 மணி நேரமும் திறந்திருக்கும்', 'ஒவ்வொரு லாட்டுக்கும் லேப் ரிப்போர்ட்', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'எங்கள் அரிசி',
    riceSub: 'மூன்று வகை அரிசி, ஒவ்வொன்றும் ஸ்டீம் அல்லது டபுள் பாய்ல்டு. விலை சில நாட்களுக்கு ஒருமுறை மாறும், எனவே இன்றைய விலையைக் கேளுங்கள்.',
    bestFor: 'எதற்கு சிறந்தது',
    comesAs: 'ஸ்டீம் அல்லது டபுள் பாய்ல்டு',
    bags: 'மூட்டைகள்: 10 · 26 · 30 · 50 கிலோ',
    dishes: { JSR: 'பிரியாணி, புலாவ், பகாரா அன்னம்', HMT: 'சாம்பார், ரசம், தயிர் சாதம், தினசரி உணவு', RNR: 'லேசான தினசரி உணவு' },
    needTitle: 'உங்களுக்கு என்ன வேண்டும்?',
    paths: {
      shop: { t: 'எனக்கு கடை உள்ளது', d: 'சூர்யா, ஃபெஸ்டிவல் அரிசி விற்கலாம்' },
      cater: { t: 'நான் கேட்டரிங் செய்கிறேன்', d: 'விருந்தினருக்கு எத்தனை மூட்டை என்று அறியுங்கள்' },
      bulk: { t: 'நான் மொத்தமாக வாங்குகிறேன்', d: 'லாரி அளவில், லேப் ரிப்போர்ட்டுடன்' },
      home: { t: 'வீட்டுக்கு', d: 'அருகில் உள்ள கடையைக் கண்டறியுங்கள்' },
      farm: { t: 'நான் நெல் விளைவிக்கிறேன்', d: 'ஒரே முறையில் எடை, சோதனை, பணம்' },
    },
    brandsTitle: 'எங்கள் பிராண்டுகள்',
    brandLines: { Surya: 'தினசரி அரிசி, பிங்க் மற்றும் பிளாக் மூட்டைகள்', Dwaarka: 'வியாபாரிகளுக்கு பிரீமியம் பச்சரிசி', Festival: 'திருமணங்கள், திருவிழாக்களுக்கு', 'Tamil Express': 'பழைய அக்ஷயா பொன்னி அரிசி' },
    trustTitle: 'எங்களிடம் ஏன் வாங்க வேண்டும்',
    trust: ['2017 முதல் எங்கள் சொந்த ஆலை', 'ISO 22000 சான்று, FSSAI உரிமம், APEDA பதிவு', 'ஒவ்வொரு லாட்டும் சோதனை, லேப் ரிப்போர்ட்டுடன்', 'ஏழு மாநிலங்களுக்கு டெலிவரி'],
    seeMill: 'ஆலையின் உள்ளே பாருங்கள்',
  },
  kn: {
    kicker: 'ಅಕ್ಕಿ ಗಿರಣಿ · ಮಿರ್ಯಾಲಗುಡ, ತೆಲಂಗಾಣ · 2017 ರಿಂದ',
    title: 'JSR, HMT ಮತ್ತು RNR ಅಕ್ಕಿ, ನೇರವಾಗಿ ನಮ್ಮ ಗಿರಣಿಯಿಂದ',
    sub: 'ಅಂಗಡಿಗಳು, ಕ್ಯಾಟರರ್‌ಗಳು ಮತ್ತು ಮನೆಗಳಿಗೆ. ಸ್ಟೀಮ್ ಅಥವಾ ಡಬಲ್ ಬಾಯಿಲ್ಡ್, 10, 26, 30 ಮತ್ತು 50 ಕೆಜಿ ಚೀಲಗಳಲ್ಲಿ, ಏಳು ರಾಜ್ಯಗಳಿಗೆ ಡೆಲಿವರಿ.',
    rateCta: 'ಇಂದಿನ ದರ ಕೇಳಿ',
    facts: ['24 ಗಂಟೆ ತೆರೆದಿರುತ್ತದೆ', 'ಪ್ರತಿ ಲಾಟ್‌ಗೆ ಲ್ಯಾಬ್ ವರದಿ', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'ನಮ್ಮ ಅಕ್ಕಿ',
    riceSub: 'ಮೂರು ಬಗೆಯ ಅಕ್ಕಿ, ಪ್ರತಿಯೊಂದೂ ಸ್ಟೀಮ್ ಅಥವಾ ಡಬಲ್ ಬಾಯಿಲ್ಡ್. ದರ ಕೆಲವು ದಿನಗಳಿಗೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಂದಿನ ದರ ಕೇಳಿ.',
    bestFor: 'ಯಾವುದಕ್ಕೆ ಉತ್ತಮ',
    comesAs: 'ಸ್ಟೀಮ್ ಅಥವಾ ಡಬಲ್ ಬಾಯಿಲ್ಡ್',
    bags: 'ಚೀಲಗಳು: 10 · 26 · 30 · 50 ಕೆಜಿ',
    dishes: { JSR: 'ಬಿರಿಯಾನಿ, ಪುಲಾವ್, ಬಗಾರಾ ಅನ್ನ', HMT: 'ಸಾಂಬಾರ್, ರಸಂ, ಮೊಸರನ್ನ, ದಿನನಿತ್ಯದ ಊಟ', RNR: 'ಹಗುರವಾದ ದಿನನಿತ್ಯದ ಊಟ' },
    needTitle: 'ನಿಮಗೆ ಏನು ಬೇಕು?',
    paths: {
      shop: { t: 'ನನಗೆ ಅಂಗಡಿ ಇದೆ', d: 'ಸೂರ್ಯ ಮತ್ತು ಫೆಸ್ಟಿವಲ್ ಅಕ್ಕಿ ಇಡಿ' },
      cater: { t: 'ನಾನು ಕ್ಯಾಟರಿಂಗ್ ಮಾಡುತ್ತೇನೆ', d: 'ಅತಿಥಿಗಳಿಗೆ ಎಷ್ಟು ಚೀಲ ಎಂದು ತಿಳಿಯಿರಿ' },
      bulk: { t: 'ನಾನು ಸಗಟು ಖರೀದಿಸುತ್ತೇನೆ', d: 'ಲಾರಿ ಲೆಕ್ಕದಲ್ಲಿ, ಲ್ಯಾಬ್ ವರದಿಯೊಂದಿಗೆ' },
      home: { t: 'ಮನೆಗಾಗಿ', d: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಅಂಗಡಿ ಹುಡುಕಿ' },
      farm: { t: 'ನಾನು ಭತ್ತ ಬೆಳೆಯುತ್ತೇನೆ', d: 'ಒಂದೇ ಬಾರಿಗೆ ತೂಕ, ಪರೀಕ್ಷೆ, ಹಣ' },
    },
    brandsTitle: 'ನಮ್ಮ ಬ್ರಾಂಡ್‌ಗಳು',
    brandLines: { Surya: 'ದಿನನಿತ್ಯದ ಅಕ್ಕಿ, ಪಿಂಕ್ ಮತ್ತು ಬ್ಲಾಕ್ ಚೀಲಗಳು', Dwaarka: 'ವ್ಯಾಪಾರಿಗಳಿಗೆ ಪ್ರೀಮಿಯಂ ಕಚ್ಚಾ ಅಕ್ಕಿ', Festival: 'ಮದುವೆ ಮತ್ತು ಹಬ್ಬಗಳಿಗೆ', 'Tamil Express': 'ಹಳೆಯ ಅಕ್ಷಯ ಪೊನ್ನಿ ಅಕ್ಕಿ' },
    trustTitle: 'ನಮ್ಮಿಂದ ಏಕೆ ಖರೀದಿಸಬೇಕು',
    trust: ['2017 ರಿಂದ ನಮ್ಮದೇ ಗಿರಣಿ', 'ISO 22000 ಪ್ರಮಾಣಿತ, FSSAI ಪರವಾನಗಿ, APEDA ನೋಂದಣಿ', 'ಪ್ರತಿ ಲಾಟ್ ಪರೀಕ್ಷೆ, ಲ್ಯಾಬ್ ವರದಿಯೊಂದಿಗೆ', 'ಏಳು ರಾಜ್ಯಗಳಿಗೆ ಡೆಲಿವರಿ'],
    seeMill: 'ಗಿರಣಿಯ ಒಳಗೆ ನೋಡಿ',
  },
  ur: {
    kicker: 'چاول مل · میریال گوڑہ، تلنگانہ · 2017 سے',
    title: 'JSR، HMT اور RNR چاول، سیدھے ہماری مل سے',
    sub: 'دکانوں، کیٹررز اور گھروں کے لیے۔ اسٹیم یا ڈبل بوائلڈ، 10، 26، 30 اور 50 کلو کی بوریوں میں، سات ریاستوں میں ڈیلیوری۔',
    rateCta: 'آج کا ریٹ پوچھیں',
    facts: ['24 گھنٹے کھلا', 'ہر لاٹ کے ساتھ لیب رپورٹ', 'ISO 22000 · FSSAI · APEDA'],
    riceTitle: 'ہمارا چاول',
    riceSub: 'تین قسم کے چاول، ہر ایک اسٹیم یا ڈبل بوائلڈ۔ ریٹ ہر چند دن میں بدلتا ہے، اس لیے آج کا ریٹ پوچھیں۔',
    bestFor: 'کس کے لیے',
    comesAs: 'اسٹیم یا ڈبل بوائلڈ',
    bags: 'بوریاں: 10 · 26 · 30 · 50 کلو',
    dishes: { JSR: 'بریانی، پلاؤ، بگھارا کھانا', HMT: 'سامبار، رسم، دہی چاول، روز کا کھانا', RNR: 'ہلکا روز کا کھانا' },
    needTitle: 'آپ کو کیا چاہیے؟',
    paths: {
      shop: { t: 'میری دکان ہے', d: 'سوریا اور فیسٹیول چاول رکھیں' },
      cater: { t: 'میں کیٹرنگ کرتا ہوں', d: 'مہمانوں کے حساب سے بوریاں جانیں' },
      bulk: { t: 'میں تھوک میں خریدتا ہوں', d: 'ٹرک بھر، لیب رپورٹ کے ساتھ' },
      home: { t: 'گھر کے لیے', d: 'اپنے قریب کی دکان تلاش کریں' },
      farm: { t: 'میں دھان اگاتا ہوں', d: 'ایک ہی بار میں تول، جانچ اور ادائیگی' },
    },
    brandsTitle: 'ہمارے برانڈ',
    brandLines: { Surya: 'روز کا چاول، گلابی اور کالی بوری', Dwaarka: 'تاجروں کے لیے پریمیم کچا چاول', Festival: 'شادیوں اور تہواروں کے لیے', 'Tamil Express': 'پرانا اکشیا پونی چاول' },
    trustTitle: 'ہم سے کیوں خریدیں',
    trust: ['2017 سے ہماری اپنی مل', 'ISO 22000 سند یافتہ، FSSAI لائسنس، APEDA رجسٹرڈ', 'ہر لاٹ کی جانچ، لیب رپورٹ کے ساتھ', 'سات ریاستوں میں ڈیلیوری'],
    seeMill: 'مل کے اندر دیکھیں',
  },
};
