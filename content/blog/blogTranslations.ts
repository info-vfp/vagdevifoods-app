import type { LangCode } from '../../context/LanguageContext';

/**
 * The blog's own labels. The posts themselves are written in English and marked lang="en",
 * so a reader who has switched the site to Telugu still gets Telugu navigation around them.
 *
 * The non-English copy is machine-assisted and has not been read by a native speaker yet.
 */
export interface BlogTranslation {
  indexTitle: string;
  indexSub: string;
  all: string;
  filterLabel: string;
  minRead: (n: number) => string;
  readPost: string;
  quickAnswer: string;
  contents: string;
  published: string;
  updated: string;
  by: string;
  related: string;
  back: string;
  askTitle: string;
  askSub: string;
  askCta: string;
  homeTitle: string;
  homeSub: string;
  homeAll: string;
  categories: Record<string, string>;
}

export const BLOG_TRANSLATIONS: Record<LangCode, BlogTranslation> = {
  en: {
    indexTitle: 'Rice notes from the mill',
    indexSub: 'Straight answers about rice varieties, cooking, storage, buying in bulk and export, from the people who mill it every day in Miryalaguda.',
    all: 'All',
    filterLabel: 'Show posts about',
    minRead: (n) => `${n} min read`,
    readPost: 'Read',
    quickAnswer: 'The short answer',
    contents: 'In this post',
    published: 'Published',
    updated: 'Updated',
    by: 'By the Vagdevi Foods mill team',
    related: 'Read next',
    back: 'All posts',
    askTitle: 'Still have a question?',
    askSub: 'Our sales desk answers on WhatsApp, every day. Tell us the rice, the quantity and your city.',
    askCta: 'Ask on WhatsApp',
    homeTitle: 'Rice notes from the mill',
    homeSub: 'Which rice for which dish, how much to buy, and how to keep it. Answers from the people who mill it.',
    homeAll: 'All posts',
    categories: { 'Rice varieties': 'Rice varieties', 'Cooking & storage': 'Cooking & storage', 'Buying & business': 'Buying & business', 'Inside the mill': 'Inside the mill', Export: 'Export' },
  },
  hi: {
    indexTitle: 'मिल से चावल की बातें',
    indexSub: 'चावल की किस्में, पकाना, रखना, थोक में खरीदना और निर्यात: मिर्यालगुडा में रोज़ चावल मिल करने वालों से सीधे जवाब।',
    all: 'सभी',
    filterLabel: 'इस बारे में पोस्ट',
    minRead: (n) => `${n} मिनट`,
    readPost: 'पढ़ें',
    quickAnswer: 'संक्षेप में',
    contents: 'इस पोस्ट में',
    published: 'प्रकाशित',
    updated: 'अपडेट',
    by: 'वाग्देवी फ़ूड्स मिल टीम',
    related: 'आगे पढ़ें',
    back: 'सभी पोस्ट',
    askTitle: 'अब भी कोई सवाल है?',
    askSub: 'हमारी सेल्स डेस्क हर दिन WhatsApp पर जवाब देती है। चावल, मात्रा और अपना शहर बताइए।',
    askCta: 'WhatsApp पर पूछें',
    homeTitle: 'मिल से चावल की बातें',
    homeSub: 'कौन सा चावल किस पकवान के लिए, कितना खरीदें और कैसे रखें। मिल वालों के जवाब।',
    homeAll: 'सभी पोस्ट',
    categories: { 'Rice varieties': 'चावल की किस्में', 'Cooking & storage': 'पकाना और रखना', 'Buying & business': 'खरीद और व्यापार', 'Inside the mill': 'मिल के अंदर', Export: 'निर्यात' },
  },
  te: {
    indexTitle: 'మిల్లు నుండి బియ్యం ముచ్చట్లు',
    indexSub: 'బియ్యం రకాలు, వండటం, నిల్వ, బల్క్ కొనుగోలు, ఎగుమతి: మిర్యాలగూడలో రోజూ బియ్యం మిల్లింగ్ చేసేవారి నుండి సూటి సమాధానాలు.',
    all: 'అన్నీ',
    filterLabel: 'ఈ విషయంపై పోస్టులు',
    minRead: (n) => `${n} నిమిషాలు`,
    readPost: 'చదవండి',
    quickAnswer: 'క్లుప్తంగా',
    contents: 'ఈ పోస్టులో',
    published: 'ప్రచురణ',
    updated: 'నవీకరణ',
    by: 'వాగ్దేవి ఫుడ్స్ మిల్లు బృందం',
    related: 'తర్వాత చదవండి',
    back: 'అన్ని పోస్టులు',
    askTitle: 'ఇంకా ప్రశ్న ఉందా?',
    askSub: 'మా సేల్స్ డెస్క్ ప్రతిరోజూ WhatsAppలో సమాధానం ఇస్తుంది. బియ్యం, పరిమాణం, మీ ఊరు చెప్పండి.',
    askCta: 'WhatsAppలో అడగండి',
    homeTitle: 'మిల్లు నుండి బియ్యం ముచ్చట్లు',
    homeSub: 'ఏ వంటకు ఏ బియ్యం, ఎంత కొనాలి, ఎలా నిల్వ చేయాలి. మిల్లు వారి సమాధానాలు.',
    homeAll: 'అన్ని పోస్టులు',
    categories: { 'Rice varieties': 'బియ్యం రకాలు', 'Cooking & storage': 'వంట, నిల్వ', 'Buying & business': 'కొనుగోలు, వ్యాపారం', 'Inside the mill': 'మిల్లు లోపల', Export: 'ఎగుమతి' },
  },
  ta: {
    indexTitle: 'ஆலையிலிருந்து அரிசி குறிப்புகள்',
    indexSub: 'அரிசி வகைகள், சமையல், சேமிப்பு, மொத்த கொள்முதல், ஏற்றுமதி: மிரியாலகுடாவில் தினமும் அரிசி அரைப்பவர்களிடமிருந்து நேரடி பதில்கள்.',
    all: 'அனைத்தும்',
    filterLabel: 'இது பற்றிய பதிவுகள்',
    minRead: (n) => `${n} நிமிடம்`,
    readPost: 'படிக்க',
    quickAnswer: 'சுருக்கமாக',
    contents: 'இந்தப் பதிவில்',
    published: 'வெளியீடு',
    updated: 'புதுப்பிப்பு',
    by: 'வாக்தேவி ஃபுட்ஸ் ஆலைக் குழு',
    related: 'அடுத்து படிக்க',
    back: 'அனைத்து பதிவுகள்',
    askTitle: 'இன்னும் கேள்வி உள்ளதா?',
    askSub: 'எங்கள் விற்பனை மேசை தினமும் WhatsApp-இல் பதிலளிக்கும். அரிசி, அளவு, உங்கள் ஊர் சொல்லுங்கள்.',
    askCta: 'WhatsApp-இல் கேளுங்கள்',
    homeTitle: 'ஆலையிலிருந்து அரிசி குறிப்புகள்',
    homeSub: 'எந்த உணவுக்கு எந்த அரிசி, எவ்வளவு வாங்குவது, எப்படி சேமிப்பது. ஆலையினரின் பதில்கள்.',
    homeAll: 'அனைத்து பதிவுகள்',
    categories: { 'Rice varieties': 'அரிசி வகைகள்', 'Cooking & storage': 'சமையல் & சேமிப்பு', 'Buying & business': 'கொள்முதல் & வணிகம்', 'Inside the mill': 'ஆலையின் உள்ளே', Export: 'ஏற்றுமதி' },
  },
  kn: {
    indexTitle: 'ಗಿರಣಿಯಿಂದ ಅಕ್ಕಿ ಟಿಪ್ಪಣಿಗಳು',
    indexSub: 'ಅಕ್ಕಿ ತಳಿಗಳು, ಅಡುಗೆ, ಸಂಗ್ರಹಣೆ, ಸಗಟು ಖರೀದಿ, ರಫ್ತು: ಮಿರ್ಯಾಲಗುಡದಲ್ಲಿ ಪ್ರತಿದಿನ ಅಕ್ಕಿ ಗಿರಣಿ ಮಾಡುವವರಿಂದ ನೇರ ಉತ್ತರಗಳು.',
    all: 'ಎಲ್ಲಾ',
    filterLabel: 'ಈ ವಿಷಯದ ಪೋಸ್ಟ್‌ಗಳು',
    minRead: (n) => `${n} ನಿಮಿಷ`,
    readPost: 'ಓದಿ',
    quickAnswer: 'ಸಂಕ್ಷಿಪ್ತವಾಗಿ',
    contents: 'ಈ ಪೋಸ್ಟ್‌ನಲ್ಲಿ',
    published: 'ಪ್ರಕಟಣೆ',
    updated: 'ನವೀಕರಣ',
    by: 'ವಾಗ್ದೇವಿ ಫುಡ್ಸ್ ಗಿರಣಿ ತಂಡ',
    related: 'ಮುಂದೆ ಓದಿ',
    back: 'ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳು',
    askTitle: 'ಇನ್ನೂ ಪ್ರಶ್ನೆ ಇದೆಯೇ?',
    askSub: 'ನಮ್ಮ ಮಾರಾಟ ವಿಭಾಗ ಪ್ರತಿದಿನ WhatsApp‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತದೆ. ಅಕ್ಕಿ, ಪ್ರಮಾಣ ಮತ್ತು ನಿಮ್ಮ ಊರು ತಿಳಿಸಿ.',
    askCta: 'WhatsApp‌ನಲ್ಲಿ ಕೇಳಿ',
    homeTitle: 'ಗಿರಣಿಯಿಂದ ಅಕ್ಕಿ ಟಿಪ್ಪಣಿಗಳು',
    homeSub: 'ಯಾವ ಅಡುಗೆಗೆ ಯಾವ ಅಕ್ಕಿ, ಎಷ್ಟು ಕೊಳ್ಳಬೇಕು, ಹೇಗೆ ಇಡಬೇಕು. ಗಿರಣಿಯವರ ಉತ್ತರಗಳು.',
    homeAll: 'ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳು',
    categories: { 'Rice varieties': 'ಅಕ್ಕಿ ತಳಿಗಳು', 'Cooking & storage': 'ಅಡುಗೆ ಮತ್ತು ಸಂಗ್ರಹಣೆ', 'Buying & business': 'ಖರೀದಿ ಮತ್ತು ವ್ಯಾಪಾರ', 'Inside the mill': 'ಗಿರಣಿಯ ಒಳಗೆ', Export: 'ರಫ್ತು' },
  },
  ur: {
    indexTitle: 'مل سے چاول کی باتیں',
    indexSub: 'چاول کی اقسام، پکانا، رکھنا، تھوک خریداری اور برآمد: میریال گوڑہ میں روز چاول مل کرنے والوں سے سیدھے جواب۔',
    all: 'سب',
    filterLabel: 'اس بارے میں پوسٹ',
    minRead: (n) => `${n} منٹ`,
    readPost: 'پڑھیں',
    quickAnswer: 'مختصر جواب',
    contents: 'اس پوسٹ میں',
    published: 'شائع',
    updated: 'تازہ کاری',
    by: 'واگ دیوی فوڈز مل ٹیم',
    related: 'آگے پڑھیں',
    back: 'تمام پوسٹ',
    askTitle: 'ابھی بھی کوئی سوال ہے؟',
    askSub: 'ہماری سیلز ڈیسک ہر روز WhatsApp پر جواب دیتی ہے۔ چاول، مقدار اور اپنا شہر بتائیں۔',
    askCta: 'WhatsApp پر پوچھیں',
    homeTitle: 'مل سے چاول کی باتیں',
    homeSub: 'کون سا چاول کس کھانے کے لیے، کتنا خریدیں اور کیسے رکھیں۔ مل والوں کے جواب۔',
    homeAll: 'تمام پوسٹ',
    categories: { 'Rice varieties': 'چاول کی اقسام', 'Cooking & storage': 'پکانا اور رکھنا', 'Buying & business': 'خریداری اور کاروبار', 'Inside the mill': 'مل کے اندر', Export: 'برآمد' },
  },
};
