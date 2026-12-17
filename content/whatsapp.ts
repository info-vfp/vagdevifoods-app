import type { LangCode } from '../context/LanguageContext';

/**
 * WhatsApp messages in the visitor's language.
 *
 * Every "Ask on WhatsApp" button opens a chat with a message already typed, so the visitor
 * only has to fill in the blanks and press send. Many of them read Telugu, Hindi, Tamil,
 * Kannada or Urdu before English, so the message follows the language they chose on the
 * site.
 *
 * The links themselves are still built in English (constants.ts and the pages); `localizeWa`
 * recognises a known message and swaps in the chosen language. A message it does not know
 * (a new one, or one the visitor has partly filled in some other way) is left in English
 * rather than mangled. `{name}` marks a value that is carried over unchanged, such as a rice
 * variety or a number of bags.
 *
 * The non-English text is machine-assisted and has not been read by a native speaker yet.
 */
type Template = Record<LangCode, string>;

const TEMPLATES: Template[] = [
  {
    en: "Hello Vagdevi Food Products, I'd like a bulk rice quote for:\n• Variety: \n• Quantity: \n• Delivery city: ",
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मुझे थोक चावल का भाव चाहिए:\n• किस्म: \n• मात्रा: \n• डिलीवरी शहर: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, నాకు బల్క్ బియ్యం ధర కావాలి:\n• రకం: \n• పరిమాణం: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், எனக்கு மொத்த அரிசி விலை வேண்டும்:\n• வகை: \n• அளவு: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ನನಗೆ ಸಗಟು ಅಕ್ಕಿ ದರ ಬೇಕು:\n• ತಳಿ: \n• ಪ್ರಮಾಣ: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، مجھے تھوک چاول کا ریٹ چاہیے:\n• قسم: \n• مقدار: \n• ڈیلیوری شہر: ',
  },
  {
    en: 'Hello Vagdevi Foods!',
    hi: 'नमस्ते वाग्देवी फ़ूड्स!',
    te: 'నమస్తే వాగ్దేవి ఫుడ్స్!',
    ta: 'வணக்கம் வாக்தேவி ஃபுட்ஸ்!',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ಸ್!',
    ur: 'السلام علیکم واگ دیوی فوڈز!',
  },
  {
    en: 'Hello, where can I buy Vagdevi rice near me?\n• My city / area: \n• Which rice (if you know): ',
    hi: 'नमस्ते, मेरे पास वाग्देवी चावल कहाँ मिलेगा?\n• मेरा शहर / इलाका: \n• कौन सा चावल (अगर पता हो): ',
    te: 'నమస్తే, నా దగ్గర వాగ్దేవి బియ్యం ఎక్కడ దొరుకుతుంది?\n• నా ఊరు / ప్రాంతం: \n• ఏ బియ్యం (తెలిస్తే): ',
    ta: 'வணக்கம், எனக்கு அருகில் வாக்தேவி அரிசி எங்கே கிடைக்கும்?\n• என் ஊர் / பகுதி: \n• எந்த அரிசி (தெரிந்தால்): ',
    kn: 'ನಮಸ್ಕಾರ, ನನ್ನ ಹತ್ತಿರ ವಾಗ್ದೇವಿ ಅಕ್ಕಿ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?\n• ನನ್ನ ಊರು / ಪ್ರದೇಶ: \n• ಯಾವ ಅಕ್ಕಿ (ಗೊತ್ತಿದ್ದರೆ): ',
    ur: 'السلام علیکم، میرے قریب واگ دیوی چاول کہاں ملے گا؟\n• میرا شہر / علاقہ: \n• کون سا چاول (اگر معلوم ہو): ',
  },
  {
    en: 'Hello, I run a shop and would like to stock Vagdevi rice.\n• City: \n• Shop name: \n• Monthly volume: ',
    hi: 'नमस्ते, मेरी दुकान है और मैं वाग्देवी चावल रखना चाहता हूँ।\n• शहर: \n• दुकान का नाम: \n• महीने की मात्रा: ',
    te: 'నమస్తే, నాకు దుకాణం ఉంది, వాగ్దేవి బియ్యం అమ్మాలనుకుంటున్నాను.\n• ఊరు: \n• దుకాణం పేరు: \n• నెలకు ఎంత: ',
    ta: 'வணக்கம், எனக்கு கடை உள்ளது, வாக்தேவி அரிசி விற்க விரும்புகிறேன்.\n• ஊர்: \n• கடை பெயர்: \n• மாத அளவு: ',
    kn: 'ನಮಸ್ಕಾರ, ನನಗೆ ಅಂಗಡಿ ಇದೆ, ವಾಗ್ದೇವಿ ಅಕ್ಕಿ ಮಾರಾಟ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.\n• ಊರು: \n• ಅಂಗಡಿ ಹೆಸರು: \n• ತಿಂಗಳ ಪ್ರಮಾಣ: ',
    ur: 'السلام علیکم، میری دکان ہے اور میں واگ دیوی چاول رکھنا چاہتا ہوں۔\n• شہر: \n• دکان کا نام: \n• ماہانہ مقدار: ',
  },
  {
    en: 'Hello Vagdevi Food Products, I would like to visit the mill at Yadgarpally.\n• Company: \n• Preferred date: \n• What I want to see: ',
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मैं यादगारपल्ली में मिल देखने आना चाहता हूँ।\n• कंपनी: \n• पसंदीदा तारीख: \n• क्या देखना है: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, యాదగారపల్లిలోని మిల్లును చూడాలనుకుంటున్నాను.\n• కంపెనీ: \n• అనుకూలమైన తేదీ: \n• ఏమి చూడాలి: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், யாதகார்பள்ளியில் உள்ள ஆலையைப் பார்க்க விரும்புகிறேன்.\n• நிறுவனம்: \n• விரும்பும் தேதி: \n• என்ன பார்க்க வேண்டும்: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ಯಾದಗಾರಪಲ್ಲಿಯ ಗಿರಣಿ ನೋಡಲು ಬಯಸುತ್ತೇನೆ.\n• ಕಂಪನಿ: \n• ಅನುಕೂಲದ ದಿನಾಂಕ: \n• ಏನು ನೋಡಬೇಕು: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، میں یادگارپلی میں مل دیکھنے آنا چاہتا ہوں۔\n• کمپنی: \n• پسندیدہ تاریخ: \n• کیا دیکھنا ہے: ',
  },
  {
    en: 'Hello Vagdevi Food Products, I would like a quote for {variety}.\n• Steam / Double boiled: \n• Quantity: \n• Delivery city: ',
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मुझे {variety} का भाव चाहिए।\n• स्टीम / डबल बॉयल्ड: \n• मात्रा: \n• डिलीवरी शहर: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, నాకు {variety} ధర కావాలి.\n• స్టీమ్ / డబుల్ బాయిల్డ్: \n• పరిమాణం: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், எனக்கு {variety} விலை வேண்டும்.\n• ஸ்டீம் / டபுள் பாய்ல்டு: \n• அளவு: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ನನಗೆ {variety} ದರ ಬೇಕು.\n• ಸ್ಟೀಮ್ / ಡಬಲ್ ಬಾಯಿಲ್ಡ್: \n• ಪ್ರಮಾಣ: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، مجھے {variety} کا ریٹ چاہیے۔\n• اسٹیم / ڈبل بوائلڈ: \n• مقدار: \n• ڈیلیوری شہر: ',
  },
  {
    en: "Hello Vagdevi Food Products, I'd like to ask about Festival rice.\n• JSR Lachkari Kolam or HMT: \n• Number of 26 kg bags: \n• Delivery city: ",
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मुझे फ़ेस्टिवल चावल के बारे में पूछना है।\n• JSR लचकारी कोलम या HMT: \n• 26 किलो की कितनी बोरियाँ: \n• डिलीवरी शहर: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, ఫెస్టివల్ బియ్యం గురించి అడగాలనుకుంటున్నాను.\n• JSR లచ్కారి కోలం లేదా HMT: \n• 26 కిలోల బస్తాలు ఎన్ని: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், ஃபெஸ்டிவல் அரிசி பற்றி கேட்க விரும்புகிறேன்.\n• JSR லச்காரி கோலம் அல்லது HMT: \n• 26 கிலோ மூட்டைகள் எத்தனை: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ಫೆಸ್ಟಿವಲ್ ಅಕ್ಕಿ ಬಗ್ಗೆ ಕೇಳಬೇಕು.\n• JSR ಲಚ್ಕಾರಿ ಕೋಲಂ ಅಥವಾ HMT: \n• 26 ಕೆಜಿ ಚೀಲಗಳು ಎಷ್ಟು: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، مجھے فیسٹیول چاول کے بارے میں پوچھنا ہے۔\n• JSR لچکاری کولم یا HMT: \n• 26 کلو کی کتنی بوریاں: \n• ڈیلیوری شہر: ',
  },
  {
    en: "Hello, I'd like to order {name} ({variety}, 26 kg).\n• Number of bags: \n• Delivery town: ",
    hi: 'नमस्ते, मुझे {name} ({variety}, 26 किलो) ऑर्डर करना है।\n• कितनी बोरियाँ: \n• डिलीवरी शहर: ',
    te: 'నమస్తే, నేను {name} ({variety}, 26 కిలోలు) ఆర్డర్ చేయాలనుకుంటున్నాను.\n• ఎన్ని బస్తాలు: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம், {name} ({variety}, 26 கிலோ) ஆர்டர் செய்ய விரும்புகிறேன்.\n• எத்தனை மூட்டைகள்: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ, ನಾನು {name} ({variety}, 26 ಕೆಜಿ) ಆರ್ಡರ್ ಮಾಡಬೇಕು.\n• ಎಷ್ಟು ಚೀಲಗಳು: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم، مجھے {name} ({variety}، 26 کلو) آرڈر کرنا ہے۔\n• کتنی بوریاں: \n• ڈیلیوری شہر: ',
  },
  {
    en: "Hello, I'd like to order Tamil Express {variety} rice.\n• Number of {kg} kg bags: {bags}\n• Delivery city: {city}",
    hi: 'नमस्ते, मुझे तमिल एक्सप्रेस {variety} चावल ऑर्डर करना है।\n• {kg} किलो की बोरियाँ: {bags}\n• डिलीवरी शहर: {city}',
    te: 'నమస్తే, నేను తమిళ్ ఎక్స్‌ప్రెస్ {variety} బియ్యం ఆర్డర్ చేయాలనుకుంటున్నాను.\n• {kg} కిలోల బస్తాలు: {bags}\n• డెలివరీ ఊరు: {city}',
    ta: 'வணக்கம், தமிழ் எக்ஸ்பிரஸ் {variety} அரிசி ஆர்டர் செய்ய விரும்புகிறேன்.\n• {kg} கிலோ மூட்டைகள்: {bags}\n• டெலிவரி ஊர்: {city}',
    kn: 'ನಮಸ್ಕಾರ, ನಾನು ತಮಿಳ್ ಎಕ್ಸ್‌ಪ್ರೆಸ್ {variety} ಅಕ್ಕಿ ಆರ್ಡರ್ ಮಾಡಬೇಕು.\n• {kg} ಕೆಜಿ ಚೀಲಗಳು: {bags}\n• ಡೆಲಿವರಿ ಊರು: {city}',
    ur: 'السلام علیکم، مجھے تمل ایکسپریس {variety} چاول آرڈر کرنا ہے۔\n• {kg} کلو کی بوریاں: {bags}\n• ڈیلیوری شہر: {city}',
  },
  {
    en: "Hello Vagdevi Food Products, I'd like to order Tamil Express Akshaya Ponni rice.\n• Number of 26 kg bags: \n• Delivery city: ",
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मुझे तमिल एक्सप्रेस अक्षया पोन्नी चावल ऑर्डर करना है।\n• 26 किलो की कितनी बोरियाँ: \n• डिलीवरी शहर: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, తమిళ్ ఎక్స్‌ప్రెస్ అక్షయ పొన్ని బియ్యం ఆర్డర్ చేయాలనుకుంటున్నాను.\n• 26 కిలోల బస్తాలు ఎన్ని: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், தமிழ் எக்ஸ்பிரஸ் அக்ஷயா பொன்னி அரிசி ஆர்டர் செய்ய விரும்புகிறேன்.\n• 26 கிலோ மூட்டைகள் எத்தனை: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ತಮಿಳ್ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಅಕ್ಷಯ ಪೊನ್ನಿ ಅಕ್ಕಿ ಆರ್ಡರ್ ಮಾಡಬೇಕು.\n• 26 ಕೆಜಿ ಚೀಲಗಳು ಎಷ್ಟು: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، مجھے تمل ایکسپریس اکشیا پونی چاول آرڈر کرنا ہے۔\n• 26 کلو کی کتنی بوریاں: \n• ڈیلیوری شہر: ',
  },
  {
    en: "Hello Vagdevi Food Products, I'm a trader and would like to enquire about Dwaarka premium JSR raw rice.\n• City: \n• Firm name: \n• Monthly volume: ",
    hi: 'नमस्ते वाग्देवी फ़ूड प्रोडक्ट्स, मैं व्यापारी हूँ और द्वारका प्रीमियम JSR कच्चे चावल के बारे में पूछना चाहता हूँ।\n• शहर: \n• फ़र्म का नाम: \n• महीने की मात्रा: ',
    te: 'నమస్తే వాగ్దేవి ఫుడ్ ప్రొడక్ట్స్, నేను వ్యాపారిని, ద్వారక ప్రీమియం JSR ముడి బియ్యం గురించి అడగాలనుకుంటున్నాను.\n• ఊరు: \n• సంస్థ పేరు: \n• నెలకు ఎంత: ',
    ta: 'வணக்கம் வாக்தேவி ஃபுட் புராடக்ட்ஸ், நான் வியாபாரி, த்வாரகா பிரீமியம் JSR பச்சரிசி பற்றி கேட்க விரும்புகிறேன்.\n• ஊர்: \n• நிறுவனப் பெயர்: \n• மாத அளவு: ',
    kn: 'ನಮಸ್ಕಾರ ವಾಗ್ದೇವಿ ಫುಡ್ ಪ್ರಾಡಕ್ಟ್ಸ್, ನಾನು ವ್ಯಾಪಾರಿ, ದ್ವಾರಕ ಪ್ರೀಮಿಯಂ JSR ಕಚ್ಚಾ ಅಕ್ಕಿ ಬಗ್ಗೆ ಕೇಳಬೇಕು.\n• ಊರು: \n• ಸಂಸ್ಥೆಯ ಹೆಸರು: \n• ತಿಂಗಳ ಪ್ರಮಾಣ: ',
    ur: 'السلام علیکم واگ دیوی فوڈ پروڈکٹس، میں تاجر ہوں اور دوارکا پریمیم JSR کچے چاول کے بارے میں پوچھنا چاہتا ہوں۔\n• شہر: \n• فرم کا نام: \n• ماہانہ مقدار: ',
  },
  {
    en: "Hello, I'd like to order Vagdevi's Surya rice.\n• Pink JSR or Black HMT: \n• Pack size (10 / 26 / 30 kg): \n• Delivery city: ",
    hi: 'नमस्ते, मुझे वाग्देवी का सूर्या चावल ऑर्डर करना है।\n• गुलाबी JSR या काला HMT: \n• पैक साइज़ (10 / 26 / 30 किलो): \n• डिलीवरी शहर: ',
    te: 'నమస్తే, నేను వాగ్దేవి సూర్య బియ్యం ఆర్డర్ చేయాలనుకుంటున్నాను.\n• పింక్ JSR లేదా బ్లాక్ HMT: \n• ప్యాక్ సైజు (10 / 26 / 30 కిలోలు): \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம், வாக்தேவியின் சூர்யா அரிசி ஆர்டர் செய்ய விரும்புகிறேன்.\n• பிங்க் JSR அல்லது பிளாக் HMT: \n• பேக் அளவு (10 / 26 / 30 கிலோ): \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ, ನಾನು ವಾಗ್ದೇವಿಯ ಸೂರ್ಯ ಅಕ್ಕಿ ಆರ್ಡರ್ ಮಾಡಬೇಕು.\n• ಪಿಂಕ್ JSR ಅಥವಾ ಬ್ಲಾಕ್ HMT: \n• ಪ್ಯಾಕ್ ಗಾತ್ರ (10 / 26 / 30 ಕೆಜಿ): \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم، مجھے واگ دیوی کا سوریا چاول آرڈر کرنا ہے۔\n• گلابی JSR یا کالا HMT: \n• پیک سائز (10 / 26 / 30 کلو): \n• ڈیلیوری شہر: ',
  },
  {
    en: "Hello, I'd like to stock Vagdevi's Surya rice.\n• City: \n• Shop / business name: \n• Monthly volume: ",
    hi: 'नमस्ते, मैं वाग्देवी का सूर्या चावल अपनी दुकान में रखना चाहता हूँ।\n• शहर: \n• दुकान / व्यापार का नाम: \n• महीने की मात्रा: ',
    te: 'నమస్తే, నేను వాగ్దేవి సూర్య బియ్యం అమ్మాలనుకుంటున్నాను.\n• ఊరు: \n• దుకాణం / వ్యాపారం పేరు: \n• నెలకు ఎంత: ',
    ta: 'வணக்கம், வாக்தேவியின் சூர்யா அரிசியை விற்க விரும்புகிறேன்.\n• ஊர்: \n• கடை / வணிகப் பெயர்: \n• மாத அளவு: ',
    kn: 'ನಮಸ್ಕಾರ, ನಾನು ವಾಗ್ದೇವಿಯ ಸೂರ್ಯ ಅಕ್ಕಿ ಮಾರಾಟ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.\n• ಊರು: \n• ಅಂಗಡಿ / ವ್ಯಾಪಾರದ ಹೆಸರು: \n• ತಿಂಗಳ ಪ್ರಮಾಣ: ',
    ur: 'السلام علیکم، میں واگ دیوی کا سوریا چاول اپنی دکان پر رکھنا چاہتا ہوں۔\n• شہر: \n• دکان / کاروبار کا نام: \n• ماہانہ مقدار: ',
  },
  {
    en: "Hello, I'd like to order Surya {short} ({variety}).\n• Pack size (10 / 26 / 30 kg): \n• Quantity: \n• Delivery city: ",
    hi: 'नमस्ते, मुझे सूर्या {short} ({variety}) ऑर्डर करना है।\n• पैक साइज़ (10 / 26 / 30 किलो): \n• मात्रा: \n• डिलीवरी शहर: ',
    te: 'నమస్తే, నేను సూర్య {short} ({variety}) ఆర్డర్ చేయాలనుకుంటున్నాను.\n• ప్యాక్ సైజు (10 / 26 / 30 కిలోలు): \n• పరిమాణం: \n• డెలివరీ ఊరు: ',
    ta: 'வணக்கம், சூர்யா {short} ({variety}) ஆர்டர் செய்ய விரும்புகிறேன்.\n• பேக் அளவு (10 / 26 / 30 கிலோ): \n• அளவு: \n• டெலிவரி ஊர்: ',
    kn: 'ನಮಸ್ಕಾರ, ನಾನು ಸೂರ್ಯ {short} ({variety}) ಆರ್ಡರ್ ಮಾಡಬೇಕು.\n• ಪ್ಯಾಕ್ ಗಾತ್ರ (10 / 26 / 30 ಕೆಜಿ): \n• ಪ್ರಮಾಣ: \n• ಡೆಲಿವರಿ ಊರು: ',
    ur: 'السلام علیکم، مجھے سوریا {short} ({variety}) آرڈر کرنا ہے۔\n• پیک سائز (10 / 26 / 30 کلو): \n• مقدار: \n• ڈیلیوری شہر: ',
  },
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Each template's English text as a pattern, with its `{name}` slots as named groups. */
const PATTERNS = TEMPLATES.map((t) => ({
  t,
  re: new RegExp(`^${escape(t.en).replace(/\\\{(\w+)\\\}/g, '(?<$1>[\\s\\S]*?)')}$`),
}));

/** The message in `lang`, if it is one of the known messages; otherwise null. */
export function translateMessage(message: string, lang: LangCode): string | null {
  if (lang === 'en') return message;
  for (const { t, re } of PATTERNS) {
    const m = message.match(re);
    if (m) return t[lang].replace(/\{(\w+)\}/g, (_, name: string) => m.groups?.[name] ?? '');
  }
  return null;
}

/** A wa.me link with its message in `lang` where the message is a known one. */
export function localizeWa(href: string, lang: LangCode): string {
  if (lang === 'en' || !href.startsWith('https://wa.me/')) return href;
  const url = new URL(href);
  const text = url.searchParams.get('text');
  if (!text) return href;
  const translated = translateMessage(text, lang);
  if (!translated) return href;
  return `${url.origin}${url.pathname}?text=${encodeURIComponent(translated)}`;
}
