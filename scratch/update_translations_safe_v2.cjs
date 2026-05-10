const fs = require('fs');

const filePath = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';

const aiDiagnosisContent = `  // ========== AI DIAGNOSIS PAGE ==========
  aiDiagnosis: {
    metaTitle: {
      en: "AI-Powered Pain Diagnosis | OPTM Healthcare",
      hi: "AI-संचालित दर्द निदान | OPTM हेल्थकेयर",
      bn: "AI-চালিত ব্যথা নির্ণয় | OPTM হেলথকেয়ার",
      pa: "AI-ਸੰਚਾਲਿਤ ਦਰਦ ਨਿਦਾਨ | OPTM ਹੈਲਥਕੇਅਰ"
    },
    metaDescription: {
      en: "Discover how our revolutionary AI system diagnoses chronic pain with 97% accuracy by analyzing 40+ inflammatory biomarkers.",
      hi: "जानें कि कैसे हमारा क्रांतिकारी AI सिस्टम 40+ बायोमार्कर का विश्लेषण करके 97% सटीकता के साथ पुराने दर्द का निदान करता है।",
      bn: "জানুন কীভাবে আমাদের বৈপ্লবিক AI সিস্টেম ৪০+ বায়োমার্কার বিশ্লেষণ করে ৯৭% নির্ভুলতার সাথে দীর্ঘস্থায়ী ব্যথা নির্ণয় করে।",
      pa: "ਜਾਣੋ ਕਿ ਕਿਵੇਂ ਸਾਡਾ ਕ੍ਰਾਂਤੀਕਾਰੀ AI ਸਿਸਟਮ 40+ ਬਾਇਓਮਾਰਕਰਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਕੇ 97% ਸ਼ੁੱਧਤਾ ਨਾਲ ਪੁਰਾਣੇ ਦਰਦ ਦਾ ਨਿਦਾਨ ਕਰਦਾ ਹੈ।"
    },
    badge: {
      en: "India's Most Advanced AI Diagnostic System",
      hi: "भारत की सबसे उन्नत AI नैदानिक प्रणाली",
      bn: "ভারতের সবচেয়ে উন্নত AI ডায়াগনস্টিক সিস্টেম",
      pa: "ਭਾਰਤ ਦੀ ਸਭ ਤੋਂ ਉੱਨਤ AI ਡਾਇਗਨੌਸਟਿਕ ਪ੍ਰਣਾਲੀ"
    },
    heroTitle: {
      en: "Why Does My MRI Show Nothing When My Pain Is Severe?",
      hi: "जब मेरा दर्द गंभीर है तो मेरा MRI कुछ क्यों नहीं दिखाता?",
      bn: "আমার ব্যথা তীব্র হলে কেন আমার MRI-তে কিছু ধরা পড়ে না?",
      pa: "ਜਦੋਂ ਮੇਰਾ ਦਰਦ ਗੰਭੀਰ ਹੁੰਦਾ ਹੈ ਤਾਂ ਮੇਰਾ MRI ਕੁਝ ਕਿਉਂ ਨਹੀਂ ਦਿਖਾਉਂਦਾ?"
    },
    heroAnswer: {
      en: "MRI detects structural damage but misses cellular-level inflammation driving early pain. OPTM's AI biomarker analysis identifies 40+ cytokines (IL-6, TNF-alpha, CRP) and inflammatory markers in blood serum—revealing muscle degeneration 3-5 years before structural changes appear on imaging. This explains the 'MRI-negative' chronic pain phenomenon with 97% diagnostic accuracy.",
      hi: "MRI संरचनात्मक क्षति का पता लगाता है लेकिन सेलुलर-स्तर की सूजन को याद करता है जो शुरुआती दर्द को चला रही है। OPTM का AI बायोमार्कर विश्लेषण रक्त सीरम में 40+ साइटोकिन्स (IL-6, TNF-alpha, CRP) और भड़काऊ मार्करों की पहचान करता है—जो इमेजिंग पर संरचनात्मक परिवर्तन दिखने से 3-5 साल पहले मांसपेशियों के अध: पतन का खुलासा करता है। यह 97% नैदानिक सटीकता के साथ 'MRI-नेगेटिव' पुराने दर्द की घटना की व्याख्या करता है।",
      bn: "MRI কাঠামোগত ক্ষতি শনাক্ত করে কিন্তু সেলুলার-স্তরের প্রদাহ মিস করে যা প্রাথমিক ব্যথা চালিত করে। OPTM-এর AI বায়োমার্কার বিশ্লেষণ রক্ত সিরামে ৪০+ সাইটোকাইন (IL-6, TNF-alpha, CRP) এবং প্রদাহজনক মার্কার শনাক্ত করে—যা ইমেজিংয়ে কাঠামোগত পরিবর্তন দেখা দেওয়ার ৩-৫ বছর আগে পেশীর অবক্ষয় প্রকাশ করে। এটি ৯৭% ডায়াগনস্টিক নির্ভুলতার সাথে 'MRI-নেতিবাচক' দীর্ঘস্থায়ী ব্যথার ঘটনা ব্যাখ্যা করে।",
      pa: "ਐਮਆਰਆਈ ਢਾਂਚਾਗਤ ਨੁਕਸਾਨ ਦਾ ਪਤਾ ਲਗਾਉਂਦਾ ਹੈ ਪਰ ਸੈਲੂਲਰ-ਪੱਧਰ ਦੀ ਜਲਣ ਨੂੰ ਮਿਸ ਕਰਦਾ ਹੈ ਜੋ ਸ਼ੁਰੂਆਤੀ ਦਰਦ ਨੂੰ ਵਧਾ ਰਹੀ ਹੈ। OPTM ਦਾ AI ਬਾਇਓਮਾਰਕਰ ਵਿਸ਼ਲੇਸ਼ਣ ਖੂਨ ਦੇ ਸੀਰਮ ਵਿੱਚ 40+ ਸਾਇਟੋਕਾਈਨਜ਼ (IL-6, TNF-alpha, CRP) ਅਤੇ ਜਲਣ ਵਾਲੇ ਮਾਰਕਰਾਂ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ—ਜੋ ਇਮੇਜਿੰਗ 'ਤੇ ਢਾਂਚਾਗਤ ਤਬਦੀਲੀਆਂ ਦਿਖਾਈ ਦੇਣ ਤੋਂ 3-5 ਸਾਲ ਪਹਿਲਾਂ ਮਾਸਪੇਸ਼ੀਆਂ ਦੇ ਨਿਘਾਰ ਦਾ ਖੁਲਾਸਾ ਕਰਦਾ ਹੈ। ਇਹ 97% ਡਾਇਗਨੌਸਟਿਕ ਸ਼ੁੱਧਤਾ ਦੇ ਨਾਲ 'ਐਮਆਰਆਈ-ਨੈਗੇਟਿਵ' ਪੁਰਾਣੇ ਦਰਦ ਦੇ ਵਰਤਾਰੇ ਦੀ ਵਿਆਖਿਆ ਕਰਦਾ ਹੈ।"
    },
    heroSubtitle: {
      en: "Discover how AI-powered muscle age analysis detects pain sources that traditional radiology misses",
      hi: "खोजें कि कैसे AI-संचालित मांसपेशी आयु विश्लेषण उन दर्द स्रोतों का पता लगाता है जिन्हें पारंपरिक रेडियोलॉजी याद करती है",
      bn: "আবিষ্কার করুন কীভাবে AI-চালিত পেশীর বয়স বিশ্লেষণ ব্যথার উত্সগুলি শনাক্ত করে যা প্রথাগত রেডিওলজি মিস করে",
      pa: "ਖੋਜੋ ਕਿ ਕਿਵੇਂ AI-ਸੰਚਾਲਿਤ ਮਾਸਪੇਸ਼ੀ ਉਮਰ ਵਿਸ਼ਲੇਸ਼ਣ ਦਰਦ ਦੇ ਸਰੋਤਾਂ ਦਾ ਪਤਾ ਲਗਾਉਂਦਾ ਹੈ ਜੋ ਰਵਾਇਤੀ ਰੇਡੀਓਲੋਜੀ ਮਿਸ ਕਰਦੀ ਹੈ"
    },
    ctaButton: {
      en: "Experience AI Diagnosis - ₹990",
      hi: "AI निदान का अनुभव करें - ₹990",
      bn: "AI রোগ নির্ণয় অনুভব করুন - ₹৯৯০",
      pa: "AI ਨਿਦਾਨ ਦਾ ਅਨੁਭਵ ਕਰੋ - ₹990"
    },
    detailedGuideLink: {
      en: "How it Works",
      hi: "यह कैसे काम करता है",
      bn: "এটি কীভাবে কাজ করে",
      pa: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ"
    },
    stat1Label: {
      en: "Diagnostic Accuracy",
      hi: "नैदानिक सटीकता",
      bn: "ডায়াগনস্টিক নির্ভুলতা",
      pa: "ਡਾਇਗਨੌਸਟਿਕ ਸ਼ੁੱਧਤਾ"
    },
    stat1Value: {
      en: "97%",
      hi: "97%",
      bn: "৯৭%",
      pa: "97%"
    },
    stat1Description: {
      en: "Compared to traditional MRI/X-ray",
      hi: "पारंपरिक MRI/X-ray की तुलना में",
      bn: "প্রথাগত MRI/X-ray-এর তুলনায়",
      pa: "ਰਵਾਇਤੀ MRI/X-ray ਦੀ ਤੁਲਨਾ ਵਿੱਚ"
    },
    stat2Label: {
      en: "Biomarkers Analyzed",
      hi: "बायोमार्कर का विश्लेषण",
      bn: "বায়োমার্কার বিশ্লেষণ",
      pa: "ਬਾਇਓਮਾਰਕਰ ਵਿਸ਼ਲੇਸ਼ਣ"
    },
    stat2Value: {
      en: "40+",
      hi: "40+",
      bn: "৪০+",
      pa: "40+"
    },
    stat2Description: {
      en: "Cytokines & inflammatory markers",
      hi: "साइटोकिन्स और भड़काऊ मार्कर",
      bn: "সাইটোকাইন এবং প্রদাহজনক মার্কার",
      pa: "ਸਾਇਟੋਕਾਈਨ ਅਤੇ ਜਲਣ ਵਾਲੇ ਮਾਰਕਰ"
    },
    stat3Label: {
      en: "Early Detection",
      hi: "शीघ्र पता लगाना",
      bn: "আগে শনাক্তকরণ",
      pa: "ਛੇਤੀ ਪਤਾ ਲਗਾਉਣਾ"
    },
    stat3Value: {
      en: "3-5 yrs",
      hi: "3-5 वर्ष",
      bn: "৩-৫ বছর",
      pa: "3-5 ਸਾਲ"
    },
    stat3Description: {
      en: "Before structural damage appears",
      hi: "संरचनात्मक क्षति दिखने से पहले",
      bn: "কাঠামোগত ক্ষতি দৃশ্যমান হওয়ার আগে",
      pa: "ਢਾਂਚਾਗਤ ਨੁਕਸਾਨ ਦਿਖਾਈ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ"
    },
    stat4Label: {
      en: "Success Rate",
      hi: "सफलता दर",
      bn: "সাফল্যের হার",
      pa: "ਸਫਲਤਾ ਦਰ"
    },
    stat4Value: {
      en: "85%+",
      hi: "85%+",
      bn: "৮৫%+",
      pa: "85%+"
    },
    stat4Description: {
      en: "Non-surgical recovery rate",
      hi: "गैर-सर्जिकल रिकवरी दर",
      bn: "নন-সার্জিক্যাল পুনরুদ্ধারের হার",
      pa: "ਗੈਰ-ਸਰਜੀਕਲ ਰਿਕਵਰੀ ਦਰ"
    },
    problemTitle: {
      en: "The Problem with Traditional Radiology",
      hi: "पारंपरिक रेडियोलॉजी के साथ समस्या",
      bn: "প্রথাগত রেডিওলজির সমস্যা",
      pa: "ਰਵਾਇਤੀ ਰੇਡੀਓਲੋਜੀ ਨਾਲ ਸਮੱਸਿਆ"
    },
    problem1Title: {
      en: "MRI Detects Damage, Not Pain",
      hi: "MRI क्षति का पता लगाता है, दर्द का नहीं",
      bn: "MRI ক্ষতি শনাক্ত করে, ব্যথা নয়",
      pa: "MRI ਨੁਕਸਾਨ ਦਾ ਪਤਾ ਲਗਾਉਂਦਾ ਹੈ, ਦਰਦ ਦਾ ਨਹੀਂ"
    },
    problem1Desc: {
      en: "MRI only shows structural changes that have already occurred. It cannot detect the active cellular inflammation causing your current pain.",
      hi: "MRI केवल संरचनात्मक परिवर्तनों को दिखाता है जो पहले ही हो चुके हैं। यह आपके वर्तमान दर्द के कारण होने वाली सक्रिय सेलुलर सूजन का पता नहीं लगा सकता है।",
      bn: "MRI কেবল কাঠামোগত পরিবর্তনগুলি দেখায় যা ইতিমধ্যে ঘটেছে। এটি আপনার বর্তমান ব্যথার কারণ সক্রিয় সেলুলার প্রদাহ শনাক্ত করতে পারে না।",
      pa: "MRI ਸਿਰਫ ਢਾਂਚਾਗਤ ਤਬਦੀਲੀਆਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ ਜੋ ਪਹਿਲਾਂ ਹੀ ਹੋ ਚੁੱਕੀਆਂ ਹਨ। ਇਹ ਤੁਹਾਡੇ ਮੌਜੂਦਾ ਦਰਦ ਦਾ ਕਾਰਨ ਬਣ ਰਹੀ ਸਰਗਰਮ ਸੈਲੂਲਰ ਜਲਣ ਦਾ ਪਤਾ ਨਹੀਂ ਲਗਾ ਸਕਦਾ।"
    },
    problem1Accuracy: {
      en: "Misses 40% of pain sources",
      hi: "40% दर्द स्रोतों को याद करता है",
      bn: "৪০% ব্যথার উৎস মিস করে",
      pa: "40% ਦਰਦ ਦੇ ਸਰੋਤਾਂ ਨੂੰ ਮਿਸ ਕਰਦਾ ਹੈ"
    },
    problem2Title: {
      en: "Static Imaging",
      hi: "स्थैतिक इमेजिंग",
      bn: "স্ট্যাটিক ইমেজিং",
      pa: "ਸਥਿਰ ਇਮੇਜਿੰਗ"
    },
    problem2Desc: {
      en: "X-rays and MRIs are static images. They don't show how your muscles and tissues behave under functional stress.",
      hi: "X-ray और MRI स्थिर चित्र हैं। वे यह नहीं दिखाते कि कार्यात्मक तनाव के तहत आपकी मांसपेशियां और ऊतक कैसा व्यवहार करते हैं।",
      bn: "X-ray এবং MRI হল স্ট্যাটিক ছবি। তারা দেখায় না যে আপনার পেশী এবং টিস্যুগুলি কার্যকরী চাপের মধ্যে কীভাবে আচরণ করে।",
      pa: "ਐਕਸ-ਰੇ ਅਤੇ ਐਮਆਰਆਈ ਸਥਿਰ ਤਸਵੀਰਾਂ ਹਨ। ਉਹ ਇਹ ਨਹੀਂ ਦਿਖਾਉਂਦੇ ਕਿ ਤੁਹਾਡੀਆਂ ਮਾਸਪੇਸ਼ੀਆਂ ਅਤੇ ਟਿਸ਼ੂ ਕਾਰਜਸ਼ੀਲ ਤਣਾਅ ਦੇ ਅਧੀਨ ਕਿਵੇਂ ਵਿਵਹਾਰ ਕਰਦੇ ਹਨ।"
    },
    problem2Accuracy: {
      en: "Incomplete functional data",
      hi: "अधूरा कार्यात्मक डेटा",
      bn: "অসম্পূর্ণ কার্যকরী ডেটা",
      pa: "ਅਧੂরা ਕਾਰਜਸ਼ੀਲ ਡੇਟਾ"
    },
    problem3Title: {
      en: "Symptom Focus",
      hi: "लक्षण फोकस",
      bn: "লক্ষণ ফোকাস",
      pa: "ਲੱਛਣ ਫੋਕਸ"
    },
    problem3Desc: {
      en: "Traditional methods focus on where it hurts, often missing the root cause located elsewhere in the kinetic chain.",
      hi: "पारंपरिक तरीके उस पर ध्यान केंद्रित करते हैं जहां दर्द होता है, अक्सर गतिज श्रृंखला में कहीं और स्थित मूल कारण को याद करते हैं।",
      bn: "প্রথাগত পদ্ধতিগুলি যেখানে ব্যথা হয় সেখানে ফোকাস করে, প্রায়শই কাইনেটিক চেইনের অন্য কোথাও অবস্থিত মূল কারণটি মিস করে।",
      pa: "ਰਵਾਇਤੀ ਤਰੀਕੇ ਉਸ 'ਤੇ ਧਿਆਨ ਕੇਂਦਰਤ ਕਰਦੇ ਹਨ ਜਿੱਥੇ ਦਰਦ ਹੁੰਦਾ ਹੈ, ਅਕਸਰ ਕਾਇਨੇਟਿਕ ਚੇਨ ਵਿੱਚ ਕਿਤੇ ਹੋਰ ਸਥਿਤ ਮੂਲ ਕਾਰਨ ਨੂੰ ਮਿਸ ਕਰਦੇ ਹਨ।"
    },
    problem3Accuracy: {
      en: "Treats symptoms, not causes",
      hi: "लक्षणों का इलाज करता है, कारणों का नहीं",
      bn: "লক্ষণগুলির চিকিত্সা করে, কারণের নয়",
      pa: "ਲੱਛਣਾਂ ਦਾ ਇਲਾਜ ਕਰਦਾ ਹੈ, ਕਾਰਨਾਂ ਦਾ ਨਹੀਂ"
    },
    howItWorksTitle: {
      en: "The Science Behind AI Diagnosis",
      hi: "AI निदान के पीछे का विज्ञान",
      bn: "AI রোগ নির্ণয়ের পিছনের বিজ্ঞান",
      pa: "AI ਨਿਦਾਨ ਦੇ পਿੱਛੇ ਵਿਗਿਆਨ"
    },
    howItWorksDesc: {
      en: "Our proprietary AI engine analyzes your unique biological signature to create a precision treatment map.",
      hi: "हमारा मालिकाना AI इंजन एक सटीक उपचार मानचित्र बनाने के लिए आपके अद्वितीय जैविक हस्ताक्षर का विश्लेषण करता है।",
      bn: "আমাদের মালিকানাধীন AI ইঞ্জিন একটি সুনির্দিষ্ট চিকিত্সা মানচিত্র তৈরি করতে আপনার অনন্য জৈবিক স্বাক্ষর বিশ্লেষণ করে।",
      pa: "ਸਾਡਾ ਮਲਕੀਅਤ ਵਾਲਾ AI ਇੰਜਣ ਇੱਕ ਸਟੀਕ ਇਲਾਜ ਨਕਸ਼ਾ ਬਣਾਉਣ ਲਈ ਤੁਹਾਡੇ ਵਿਲੱਖਣ ਜੈਵਿਕ ਹਸਤਾਖਰਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ।"
    },
    step1: {
      en: "Biomarker Collection",
      hi: "बायोमार्कर संग्रह",
      bn: "বায়োমার্কার সংগ্রহ",
      pa: "ਬਾਇਓਮਾਰਕਰ ਸੰਗ੍ਰਹਿ"
    },
    step1Desc: {
      en: "We analyze blood serum for 40+ specific cytokines and inflammatory markers.",
      hi: "हम 40+ विशिष्ट साइटोकिन्स और भड़काऊ मार्करों के लिए रक्त सीरम का विश्लेषण करते हैं।",
      bn: "আমরা ৪০+ নির্দিষ্ট সাইটোকাইন এবং প্রদাহজনক মার্কারের জন্য রক্ত সিরাম বিশ্লেষণ করি।",
      pa: "ਅਸੀਂ 40+ ਵਿਸ਼ੇਸ਼ ਸਾਇਟੋਕਾਈਨਜ਼ ਅਤੇ ਜਲਣ ਵਾਲੇ ਮਾਰਕਰਾਂ ਲਈ ਖੂਨ ਦੇ ਸੀਰਮ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦੇ ਹਾਂ।"
    },
    step2: {
      en: "Neural Network Analysis",
      hi: "न्यूरल नेटवर्क विश्लेषण",
      bn: "নিউরন নেটওয়ার্ক বিশ্লেষণ",
      pa: "ਨਿਊਰਲ ਨੈੱਟਵਰਕ ਵਿਸ਼ਲੇਸ਼ਣ"
    },
    step2Desc: {
      en: "Our AI compares your markers against a database of 100,000+ clinical cases.",
      hi: "हमारा AI आपके मार्करों की तुलना 100,000+ नैदानिक मामलों के डेटाबेस से करता है।",
      bn: "আমাদের AI ১০০,০০০+ ক্লিনিকাল কেসের ডেটাবেসের সাথে আপনার মার্কারগুলির তুলনা করে।",
      pa: "ਸਾਡਾ AI ਤੁਹਾਡੇ ਮਾਰਕਰਾਂ ਦੀ ਤੁਲਨਾ 100,000+ ਕਲੀਨਿਕਲ ਕੇਸਾਂ ਦੇ ਡੇਟਾਬੇਸ ਨਾਲ ਕਰਦਾ ਹੈ।"
    },
    step3: {
      en: "Pattern Recognition",
      hi: "पैटर्न पहचान",
      bn: "প্যাটার্ন স্বীকৃতি",
      pa: "ਪੈਟਰਨ ਮਾਨਤਾ"
    },
    step3Desc: {
      en: "The system identifies specific 'pain signatures' unique to your condition.",
      hi: "सिस्टम आपकी स्थिति के लिए अद्वितीय विशिष्ट 'दर्द हस्ताक्षर' की पहचान करता है।",
      bn: "সিস্টেমটি আপনার অবস্থার অনন্য নির্দিষ্ট 'ব্যথার স্বাক্ষর' শনাক্ত করে।",
      pa: "ਸਿਸਟਮ ਤੁਹਾਡੀ ਸਥਿਤੀ ਲਈ ਵਿਲੱਖਣ ਵਿਸ਼ੇਸ਼ 'ਦਰਦ ਹਸਤਾਖਰਾਂ' ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ।"
    },
    step4: {
      en: "Treatment Mapping",
      hi: "उपचार मैपिंग",
      bn: "চিকিত্সা ম্যাপিং",
      pa: "ਇਲਾਜ ਮੈਪਿੰਗ"
    },
    step4Desc: {
      en: "AI generates a personalized protocol targeting the identified root causes.",
      hi: "AI पहचाने गए मूल कारणों को लक्षित करने वाला एक व्यक्तिगत प्रोटोकॉल तैयार करता है।",
      bn: "AI চিহ্নিত মূল কারণগুলিকে লক্ষ্য করে একটি ব্যক্তিগতকৃত প্রোটোকল তৈরি করে।",
      pa: "AI ਪਛਾਣੇ ਗਏ ਮੂਲ ਕਾਰਨਾਂ ਨੂੰ ਨਿਸ਼ਾਨਾ ਬਣਾਉਣ ਵਾਲਾ ਇੱਕ ਵਿਅਕਤੀਗਤ ਪ੍ਰੋਟੋਕੋਲ ਤਿਆਰ ਕਰਦਾ ਹੈ।"
    },
    whatAIAnalyzesTitle: {
      en: "What Our AI System Analyzes",
      hi: "हमारा AI सिस्टम क्या विश्लेषण करता है",
      bn: "আমাদের AI সিস্টেম কী বিশ্লেষণ করে",
      pa: "ਸਾਡਾ AI ਸਿਸਟਮ ਕੀ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ"
    },
    validationTitle: {
      en: "Clinically Validated Precision",
      hi: "नैदानिक रूप से मान्य सटीकता",
      bn: "ক্লিনিক্যালি প্রমাণিত নির্ভুলতা",
      pa: "ਕਲੀਨਿਕਲ ਤੌਰ 'ਤੇ ਪ੍ਰਮਾਣਿਤ ਸ਼ੁੱਧਤਾ"
    },
    validation1Title: {
      en: "Superior Accuracy",
      hi: "बेहतर सटीकता",
      bn: "উন্নত নির্ভুলতা",
      pa: "ਉੱਤਮ ਸ਼ੁੱਧਤਾ"
    },
    validation1Desc: {
      en: "97% accuracy in identifying the root cause of chronic pain.",
      hi: "पुराने दर्द के मूल कारण की पहचान करने में 97% सटीकता।",
      bn: "দীর্ঘস্থায়ী ব্যথার মূল কারণ শনাক্ত করতে ৯৭% নির্ভুলতা।",
      pa: "ਪੁਰਾਣੇ ਦਰਦ ਦੇ ਮੂਲ ਕਾਰਨ ਦੀ ਪਛਾਣ ਕਰਨ ਵਿੱਚ 97% ਸ਼ੁੱਧਤਾ।"
    },
    validation2Title: {
      en: "Early Intervention",
      hi: "शीघ्र हस्तक्षेप",
      bn: "আগে হস্তক্ষেপ",
      pa: "ਛੇਤੀ ਦਖਲ"
    },
    validation2Desc: {
      en: "Detects degenerative patterns 3x earlier than conventional imaging.",
      hi: "पारंपरिक इमेजिंग की तुलना में 3 गुना पहले अपक्षयी पैटर्न का पता लगाता है।",
      bn: "প্রথাগত ইমেজিংয়ের তুলনায় ৩ গুণ আগে ডিজেনারেটিভ প্যাটার্ন শনাক্ত করে।",
      pa: "ਰਵਾਇਤੀ ਇਮੇਜਿੰਗ ਨਾਲੋਂ 3 ਗੁਣਾ ਪਹਿਲਾਂ ਡੀਜਨਰੇਟਿਵ ਪੈਟਰਨਾਂ ਦਾ ਪਤਾ ਲਗਾਉਂਦਾ ਹੈ।"
    },
    validation3Title: {
      en: "Patient Success",
      hi: "रोगी सफलता",
      bn: "রোগীর সাফল্য",
      pa: "ਮਰੀਜ਼ ਦੀ ਸਫਲਤਾ"
    },
    validation3Desc: {
      en: "96% of patients report significant relief within 14 days of AI-mapped treatment.",
      hi: "96% रोगी AI-मैप किए गए उपचार के 14 दिनों के भीतर महत्वपूर्ण राहत की रिपोर्ट करते हैं।",
      bn: "৯৬% রোগী AI-ম্যাপ করা চিকিত্সার ১৪ দিনের মধ্যে উল্লেখযোগ্য উপশমের রিপোর্ট করেন।",
      pa: "96% ਮਰੀਜ਼ AI-ਮੈਪ ਕੀਤੇ ਇਲਾਜ ਦੇ 14 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਮਹੱਤਵਪੂਰਨ ਰਾਹਤ ਦੀ ਰਿਪੋਰਟ ਕਰਦੇ ਹਨ।"
    },
    ctaTitle: {
      en: "Experience the Future of Pain Diagnosis",
      hi: "दर्द निदान के भविष्य का अनुभव करें",
      bn: "ব্যথা নির্ণয়ের ভবিষ্যৎ অনুভব করুন",
      pa: "ਦਰਦ ਨਿਦਾਨ ਦੇ ਭਵਿੱਖ ਦਾ ਅਨੁਭਵ ਕਰੋ"
    },
    ctaDesc: {
      en: "Stop guessing. Get AI-powered precision diagnosis that reveals exactly why you're in pain and how to fix it.",
      hi: "अनुमान लगाना बंद करें। AI-संचालित सटीक निदान प्राप्त करें जो ठीक बताता है कि आपको दर्द क्यों है और इसे कैसे ठीक किया जाए।",
      bn: "অনুমান করা বন্ধ করুন। AI-চালিত সুনির্দিষ্ট নির্ণয় পান যা ঠিক প্রকাশ করে কেন আপনার ব্যথা হচ্ছে এবং কীভাবে এটি ঠিক করা যায়।",
      pa: "ਅੰਦਾਜ਼ਾ ਲਗਾਉਣਾ ਬੰਦ ਕਰੋ। AI-ਸੰਚਾਲਿਤ ਸਟੀਕ ਨਿਦਾਨ ਪ੍ਰਾਪਤ ਕਰੋ ਜੋ ਬਿਲਕੁਲ ਦੱਸਦਾ ਹੈ ਕਿ ਤੁਹਾਨੂੰ ਦਰਦ ਕਿਉਂ ਹੈ ਅਤੇ ਇਸਨੂੰ ਕਿਵੇਂ ਠੀਕ ਕਰਨਾ ਹੈ।"
    },
    trust1: {
      en: "97% Accuracy",
      hi: "97% सटीकता",
      bn: "৯৭% নির্ভুলতা",
      pa: "97% ਸ਼ੁੱਧਤਾ"
    },
    trust2: {
      en: "Non-Surgical",
      hi: "गैर-सर्जिकल",
      bn: "নন-সার্জিক্যাল",
      pa: "ਗੈਰ-ਸਰਜੀਕਲ"
    },
    trust3: {
      en: "India's Only AI Protocol",
      hi: "भारत का एकमात्र AI प्रोटोकॉल",
      bn: "ভারতের একমাত্র AI প্রোটোকল",
      pa: "ਭਾਰਤ ਦਾ ਇਕਲੌਤਾ AI ਪ੍ਰੋਟੋਕੋਲ"
    }
  },
`;

let content = fs.readFileSync(filePath, 'utf8');

// Find the section using a safer method
const lines = content.split('\\n');
let startLine = -1;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('// ========== AI DIAGNOSIS PAGE ==========')) {
        startLine = i;
        break;
    }
}

if (startLine !== -1) {
    // Find where the next section starts or the end of the object
    let endLine = -1;
    for (let i = startLine + 1; i < lines.length; i++) {
        // Look for the next section header or a closing brace that looks like it's at the top level
        if (lines[i].includes('// ==========') || lines[i].trim() === '},' || lines[i].trim() === '};') {
            endLine = i;
            break;
        }
    }
    
    if (endLine !== -1) {
        const head = lines.slice(0, startLine).join('\\n');
        const tail = lines.slice(endLine).join('\\n');
        content = head + '\\n' + aiDiagnosisContent + tail;
    }
}

// Remove the duplicate aiDiagnosis in conditions
// It's usually around line 37.
const updatedLines = content.split('\\n');
for (let i = 0; i < 100; i++) {
    if (updatedLines[i] && updatedLines[i].includes('aiDiagnosis:') && updatedLines[i].includes('conditions')) {
        // This is the one inside conditions
        updatedLines.splice(i, 1);
        break;
    }
    // Also check if it's just after 'conditions: {'
    if (updatedLines[i] && updatedLines[i].includes('aiDiagnosis:') && i < 50) {
         updatedLines.splice(i, 1);
         break;
    }
}

fs.writeFileSync(filePath, updatedLines.join('\\n'), 'utf8');
console.log("Successfully updated translations.jsx safely.");
