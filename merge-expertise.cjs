const fs = require('fs');
let c = fs.readFileSync('src/components/lib/translations.jsx', 'utf8');

c = c.replace(/  expertise: \{[\s\S]*?\},\n\n/g, '');
c = c.replace(/  expertise: \{[\s\S]*?\},\n/g, '');

const expertiseBlock = `  expertise: {
    achievement1Label: { en: "Published Research", hi: "प्रकाशित शोध", bn: "প্রকাশিত গবেষণা", pa: "ਪ੍ਰਕਾਸ਼ਿਤ ਖੋਜ" },
    achievement1Description: { en: "Medical papers in international journals.", hi: "अंतरराष्ट्रीय पत्रिकाओं में चिकित्सा पत्र।", bn: "আন্তর্জাতিক জার্নালে চিকিৎসা গবেষণাপত্র।", pa: "ਅੰਤਰਰਾਸ਼ਟਰੀ ਰਸਾਲਿਆਂ ਵਿੱਚ ਮੈਡੀਕਲ ਪੇਪਰ।" },
    achievement2Label: { en: "Global Patents", hi: "वैश्विक पेटेंट", bn: "গ্লোবাল পেটেন্ট", pa: "ਗਲੋਬਲ ਪੇਟੈਂਟ" },
    achievement2Description: { en: "Innovative treatments protected globally.", hi: "अभिनव उपचार विश्व स्तर पर सुरक्षित।", bn: "উদ্ভাবনী চিকিৎসা বিশ্বব্যাপী সুরক্ষিত।", pa: "ਨਵੀਨਤਾਕਾਰੀ ਇਲਾਜ ਵਿਸ਼ਵ ਪੱਧਰ 'ਤੇ ਸੁਰੱਖਿਅਤ।" },
    achievement3Label: { en: "Years Experience", hi: "वर्षों का अनुभव", bn: "বছরের অভিজ্ঞতা", pa: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ" },
    achievement3Description: { en: "Pioneering pain management and research.", hi: "दर्द प्रबंधन और अनुसंधान में अग्रणी।", bn: "ব্যথা ব্যবস্থাপনা এবং গবেষণায় অগ্রণী।", pa: "ਦਰਦ ਪ੍ਰਬੰਧਨ ਅਤੇ ਖੋਜ ਵਿੱਚ ਮੋਹਰੀ।" },
    achievement4Label: { en: "Patients Treated", hi: "रोगियों का इलाज", bn: "চিকিৎসিত রোগী", pa: "ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ" },
    achievement4Description: { en: "Successful recoveries without surgery.", hi: "सर्जरी के बिना सफल रिकवरी।", bn: "অস্ত্রোপচার ছাড়া সফল সুস্থতা।", pa: "ਸਰਜਰੀ ਤੋਂ ਬਿਨਾਂ ਸਫਲ ਰਿਕਵਰੀ।" },
    credential1: { en: "Inventor of Phytotherapy Protocols", hi: "फाइटोथेरेपी प्रोटोकॉल के आविष्कारक", bn: "ফাইটোথেরাপি প্রোটোকল আবিষ্কারক", pa: "ਫਾਈਟੋਥੈਰੇਪੀ ਪ੍ਰੋਟੋਕੋਲ ਦੇ ਖੋਜੀ" },
    credential2: { en: "Pioneer in AI Diagnostics for Pain", hi: "दर्द के लिए एआई डायग्नोस्टिक्स में अग्रणी", bn: "ব্যথার জন্য এআই ডায়াগনস্টিকসের অগ্রগামী", pa: "ਦਰਦ ਲਈ ਏਆਈ ਡਾਇਗਨੌਸਟਿਕਸ ਵਿੱਚ ਮੋਹਰੀ" },
    credential3: { en: "Former Head of Orthopedic Research", hi: "पूर्व आर्थोपेडिक अनुसंधान प्रमुख", bn: "সাবেক অর্থোপেডিক গবেষণা প্রধান", pa: "ਸਾਬਕਾ ਆਰਥੋਪੈਡਿਕ ਖੋਜ ਮੁਖੀ" },
    credential4: { en: "Awarded 'Healthcare Excellence'", hi: "'हेल्थकेयर एक्सीलेंस' से सम्मानित", bn: "'হেলথকেয়ার এক্সিলেন্স' পুরস্কারপ্রাপ্ত", pa: "'ਹੈਲਥਕੇਅਰ ਐਕਸੀਲੈਂਸ' ਨਾਲ सम्मानित" },
    pioneerBadge: { en: "🏆 Pioneer in AI-Driven Pain Management", hi: "🏆 AI-संचालित दर्द प्रबंधन में अग्रणी", bn: "🏆 AI-চালিত ব্যথা ব্যবস্থাপনায় অগ্রদূত", pa: "🏆 AI-ਸੰਚਾਲਿਤ ਦਰਦ ਪ੍ਰਬੰਧਨ ਵਿੱਚ ਪਾਇਨੀਅਰ" },
    meetDrGanguly: { en: "Meet Dr. Apurba Ganguly", hi: "डॉ. अपूर्ब गांगुली से मिलें", bn: "ড. অপূর্বা গাঙ্গুলির সাথে পরিচিত হন", pa: "ਡਾ. ਅਪੂਰਬਾ ਗਾਂਗੁਲੀ ਨੂੰ ਮਿਲੋ" },
    visionaryTitle: { en: "The visionary behind India's first AI-powered, drug-free pain management system", hi: "भारत के पहले AI-संचालित, दवा-मुक्त दर्द प्रबंधन प्रणाली के पीछे का दूरदर्शी", bn: "ভারতের প্রথম AI-চালিত, ওষুধমুক্ত ব্যথা ব্যবস্থাপনা সিস্টেমের পেছনের দূরদর্শী", pa: "ਭਾਰਤ ਦੀ ਪਹਿਲੀ AI-ਸੰਚਾਲਿਤ, ਦਵਾਈ-ਮੁਕਤ ਦਰਦ ਪ੍ਰਬੰਧਨ ਪ੍ਰਣਾਲੀ ਦੇ ਪਿੱਛੇ ਦੇ ਦੂਰਦਰਸ਼ੀ" },
    yearsExcellence: { en: "35+ Years of Medical Excellence", hi: "35+ वर्षों की चिकित्सा उत्कृष्टता", bn: "35+ বছরের চিকিৎসা শ্রেষ্ঠত্ব", pa: "35+ ਸਾਲਾਂ ਦੀ ਮੈਡੀਕਲ ਉੱਤਮਤਾ" },
    pioneeringTreatment: { en: "Pioneering the future of non-surgical pain treatment through phytotherapy and artificial intelligence.", hi: "फाइटोथेरेपी और कृत्रिम बुद्धिमत्ता के माध्यम से गैर-सर्जिकल दर्द उपचार के भविष्य का नेतृत्व करना।", bn: "ফাইটোথেরাপি এবং কৃত্রিম বুদ্ধিমত্তার মাধ্যমে অ-সার্জিক্যাল ব্যথা চিকিত্সার ভবিষ্যতের পথপ্রদর্শক।", pa: "ਫਾਈਟੋਥੈਰੇਪੀ ਅਤੇ ਨਕਲੀ ਬੁੱਧੀ ਦੁਆਰਾ ਗੈਰ-ਸਰਜੀਕਲ ਦਰਦ ਦੇ ਇਲਾਜ ਦੇ ਭਵਿੱਖ ਦੀ ਅਗਵਾਈ ਕਰਨਾ।" },
    leadingExpertTitle: { en: "India's Leading Pain Management Expert", hi: "भारत के अग्रणी दर्द प्रबंधन विशेषज्ञ", bn: "ভারতের শীর্ষস্থানীয় ব্যথা ব্যবস্থাপনা বিশেষজ্ঞ", pa: "ਭਾਰਤ ਦੇ ਪ੍ਰਮੁੱਖ ਦਰਦ ਪ੍ਰਬੰਧਨ ਮਾਹਰ" },
    journeyInnovationTitle: { en: "Journey of Innovation", hi: "नवाचार की यात्रा", bn: "উদ্ভাবনের যাত্রা", pa: "ਨਵੀਨਤਾ ਦੀ ਯਾਤਰਾ" },
    experienceRevolutionary: { en: "Experience Revolutionary Pain Relief", hi: "क्रांतिकारी दर्द राहत का अनुभव करें", bn: "বিপ্লবী ব্যথা উপশম অনুভব করুন", pa: "ਕ੍ਰਾਂਤੀਕਾਰੀ ਦਰਦ ਰਾਹਤ ਦਾ అనుభਵ ਕਰੋ" },
    revolutionaryDesc: { en: "Join over 100,000 patients who have found lasting relief through Dr. Ganguly's AI-driven, drug-free protocols — without surgery, steroids, or addictive painkillers.", hi: "100,000 से अधिक रोगियों में शामिल हों जिन्होंने डॉ. गांगुली के AI-संचालित, दवा-मुक्त प्रोटोकॉल के माध्यम से स्थायी राहत पाई है।", bn: "১,০০,০০০ এরও বেশি রোগীদের সাথে যোগ দিন যারা ডা. গাঙ্গুলির AI-চালিত, ওষুধমুক্ত প্রোটোকলের মাধ্যমে স্থায়ী উপশম পেয়েছেন।", pa: "100,000 ਤੋਂ ਵੱਧ ਮਰੀਜ਼ਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ ਜਿਨ੍ਹਾਂ ਨੇ ਡਾ. ਗਾਂਗੁਲੀ ਦੇ AI-ਸੰਚਾਲਿਤ, ਦਵਾਈ-ਮੁਕਤ ਪ੍ਰੋਟੋਕੋਲ ਰਾਹੀਂ ਸਥਾਈ ਰਾਹਤ ਲੱਭੀ ਹੈ।" },
    joinIndiaLeaders: { en: "Join India's Leaders in Choosing OPTM", hi: "OPTM चुनने में भारत के नेताओं के साथ शामिल हों", bn: "OPTM বেছে নেওয়ায় ভারতের নেতাদের সাথে যোগ দিন", pa: "OPTM ਚੁਣਨ ਵਿੱਚ ਭਾਰਤ ਦੇ ਨੇਤਾਵਾਂ ਨਾਲ ਸ਼ਾਮਲ ਹੋਵੋ" },
    yearsOfExcellence: { en: "Years of Excellence", hi: "उत्कृष्टता के वर्ष", bn: "উৎকর্ষতার বছর", pa: "ਉੱਤਮਤਾ ਦੇ ਸਾਲ" }
  },

  nav: {`;

c = c.replace('  nav: {', expertiseBlock);

fs.writeFileSync('src/components/lib/translations.jsx', c);
console.log('Done merging expertise blocks.');
