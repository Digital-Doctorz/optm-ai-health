import re

path = r"E:\work 2026\Antigravity builds\optmhealthcare\src\components\lib\translations.jsx"
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

lines = content.split('\n')

# 1. Remove the FIRST duplicate aiDiagnosis section (lines 424-744, 0-indexed 423-743)
# The first aiDiagnosis starts at line 425 "  aiDiagnosis: {" and ends at line 744 "  },"
# Lines 424 is the comment "  // ========== AI DIAGNOSIS PAGE =========="
# Remove lines 423 to 743 (0-indexed)
del lines[423:744]

content = '\n'.join(lines)

# 2. Add common.weeks and common.initialImprovement after common.languageOptions line
# Find the line: "    languageOptions: { en: \"Language options\", ..."
old_common_close = '''    languageOptions: { en: "Language options", hi: "भाषा विकल्प", bn: "ভাষা বিকল্প", pa: "ਭਾਸ਼ਾ ਵਿਕਲਪ" }
  },'''

new_common_close = '''    languageOptions: { en: "Language options", hi: "भाषा विकल्प", bn: "ভাষা বিকল্প", pa: "ਭਾਸ਼ਾ ਵਿਕਲਪ" },
    weeks: { en: "weeks", hi: "सप्ताह", bn: "সপ্তাহ", pa: "ਹਫ਼ਤੇ" },
    initialImprovement: { en: "for initial improvement", hi: "प्रारंभिक सुधार के लिए", bn: "প্রাথমিক উন্নতির জন্য", pa: "ਸ਼ੁਰੂਆਤੀ ਸੁਧਾਰ ਲਈ" }
  },'''

content = content.replace(old_common_close, new_common_close, 1)

# 3. Add header section between bookingButton and hero sections
# Find "  // ========== HERO SECTION ==========" and insert header before it
old_hero_intro = "  // ========== HERO SECTION =========="
header_section = '''  // ========== HEADER ==========
  header: {
    mainNavigation: { en: "Main Navigation", hi: "मुख्य नेविगेशन", bn: "প্রধান নেভিগেশন", pa: "ਮੁੱਖ ਨੈਵੀਗੇਸ਼ਨ" },
    homeLinkAltText: { en: "Go to home page", hi: "होम पेज पर जाएं", bn: "হোম পেজে যান", pa: "ਹੋਮ ਪੇਜ 'ਤੇ ਜਾਓ" },
    logoAltText: { en: "OPTM Healthcare Logo", hi: "OPTM हेल्थकेयर लोगो", bn: "OPTM হেলথকেয়ার লোগো", pa: "OPTM ਹੈਲਥਕੇਅਰ ਲੋਗੋ" },
    callPhoneNumber: { en: "Call: +91 9811644466", hi: "कॉल करें: +91 9811644466", bn: "কল করুন: +91 9811644466", pa: "ਕਾਲ ਕਰੋ: +91 9811644466" }
  },

  // ========== NAV ==========
  nav: {
    aboutUs: { en: "About Us", hi: "हमारे बारे में", bn: "আমাদের সম্পর্কে", pa: "ਸਾਡੇ ਬਾਰੇ" },
    process: { en: "Our Process", hi: "हमारी प्रक्रिया", bn: "আমাদের প্রক্রিয়া", pa: "ਸਾਡੀ ਪ੍ਰਕਿਰਿਆ" },
    successStories: { en: "Success Stories", hi: "सफलता की कहानियाँ", bn: "সাফল্যের গল্প", pa: "ਸਫਲਤਾ ਦੀਆਂ ਕਹਾਣੀਆਂ" },
    blog: { en: "Blog", hi: "ब्लॉग", bn: "ব্লগ", pa: "ਬਲਾਗ" },
    ourExpertise: { en: "Our Expertise", hi: "हमारी विशेषज्ञता", bn: "আমাদের দক্ষতা", pa: "ਸਾਡੀ ਮੁਹਾਰਤ" },
    delhiClinic: { en: "Delhi Clinic", hi: "दिल्ली क्लिनिक", bn: "দিল্লি ক্লিনিক", pa: "ਦਿੱਲੀ ਕਲੀਨਿਕ" },
    kolkataClinic: { en: "Kolkata Clinic", hi: "कोलकाता क्लिनिक", bn: "কলকাতা ক্লিনিক", pa: "ਕੋਲਕਾਤਾ ਕਲੀਨਿਕ" },
    panchkulaClinic: { en: "Panchkula Clinic", hi: "पंचकूला क्लिनिक", bn: "পাঞ্চকুলা ক্লিনিক", pa: "ਪੰਚਕੂਲਾ ਕਲੀਨਿਕ" }
  },

  '''

content = content.replace(old_hero_intro, header_section + old_hero_intro, 1)

# 4. Add pageContent.painManagement and pageContent.keywordsList
old_pagecontent_close = '''    learnMore: { en: "Learn More", hi: "और जानें", bn: "আরও জানুন", pa: "হੋਰ ਜਾਣੋ" }
  },'''

new_pagecontent_close = '''    learnMore: { en: "Learn More", hi: "और जानें", bn: "আরও জানুন", pa: "ਹੋਰ ਜਾਣੋ" },
    painManagement: { en: "Pain Management", hi: "दर्द प्रबंधन", bn: "ব্যথা ব্যবস্থাপনা", pa: "ਦਰਦ ਪ੍ਰਬੰਧਨ" },
    keywordsList: { en: "Our {location} pain management clinic offers specialized treatments for knee pain, back pain, neck pain, and more using AI-powered natural therapies.", hi: "हमारा {location} दर्द प्रबंधन क्लिनिक AI-संचालित प्राकृतिक उपचारों का उपयोग करके घुटने के दर्द, पीठ दर्द, गर्दन के दर्द और अधिक के लिए विशेष उपचार प्रदान करता है।", bn: "আমাদের {location} ব্যথা ব্যবস্থাপনা ক্লিনিক AI-চালিত প্রাকৃতিক থেরাপি ব্যবহার করে হাঁটুর ব্যথা, পিঠের ব্যথা, ঘাড়ের ব্যথা এবং আরও অনেক কিছুর জন্য বিশেষায়িত চিকিৎসা প্রদান করে।", pa: "ਸਾਡਾ {location} ਦਰਦ ਪ੍ਰਬੰਧਨ ਕਲੀਨਿਕ AI-ਸੰਚਾਲਿਤ ਕੁਦਰਤੀ ਥੈਰੇਪੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਗੋਡੇ ਦੇ ਦਰਦ, ਪਿੱਠ ਦਰਦ, ਗਰਦਨ ਦੇ ਦਰਦ ਅਤੇ ਹੋਰ ਲਈ ਵਿਸ਼ੇਸ਼ ਇਲਾਜ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।" }
  },'''

content = content.replace(old_pagecontent_close, new_pagecontent_close, 1)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done! Verifying with Node.js syntax check...")
