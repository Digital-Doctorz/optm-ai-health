
import sys
import re

filepath = 'src/components/lib/translations.jsx'

# New dashboard keys
dashboard_extra = {
    'allAppointmentsTitle': { 'en': "All Appointments ({count})", 'hi': "सभी अपॉइंटमेंट ({count})", 'bn': "সমস্ত অ্যাপয়েন্টমেন্ট ({count})", 'pa': "ਸਾਰੀਆਂ ਅਪੌਇੰਟਮੈਂਟਾਂ ({count})" }
}

# New symptomChecker keys
symptom_extra = {
    'diagnosticApproaches': { 'en': "Recommended Diagnostic Approaches", 'hi': "अनुशंसित नैदानिक ​​दृष्टिकोण", 'bn': "প্রস্তাবিত ডায়াগনস্টিক পদ্ধতি", 'pa': "ਸਿਫਾਰਸ਼ੀ ਡਾਇਗਨੌਸਟਿਕ ਪਹੁੰਚ" },
    'whyItHelps': { 'en': "Why it helps", 'hi': "यह कैसे मदद करता है", 'bn': "এটি কেন সাহায্য করে", 'pa': "ਇਹ ਕਿਉਂ ਮਦਦ ਕਰਦਾ ਹੈ" },
    'advancedBiomarkers': { 'en': "OPTM's Advanced AI Biomarker Testing", 'hi': "OPTM का उन्नत AI बायोमार्कर परीक्षण", 'bn': "OPTM-এর উন্নত AI বায়োমার্কার টেস্টিং", 'pa': "OPTM ਦੀ ਐਡਵਾਂਸਡ AI ਬਾਇਓਮਾਰਕਰ ਟੈਸਟਿੰਗ" },
    'biomarkerDesc': { 'en': "Our AI analyzes 40+ biomarkers from a simple blood test to identify pain sources that traditional MRI often misses.", 'hi': "हमारा AI पारंपरिक एमआरआई द्वारा छूटे हुए दर्द के स्रोतों की पहचान करने के लिए एक साधारण रक्त परीक्षण से 40+ बायोमार्कर का विश्लेषण करता है।", 'bn': "আমাদের AI একটি সাধারণ রক্ত ​​​​পরীক্ষা থেকে ৪০+ বায়োমার্কার বিশ্লেষণ করে যা ঐতিহ্যগত এমআরআই প্রায়শই মিস করে ব্যথার উত্স সনাক্ত করতে।", 'pa': "ਸਾਡਾ AI ਰਵਾਇਤੀ MRI ਅਕਸਰ ਖੁੰਝ ਜਾਣ ਵਾਲੇ ਦਰਦ ਦੇ ਸਰੋਤਾਂ ਦੀ ਪਛਾਣ ਕਰਨ ਲਈ ਇੱਕ ਸਧਾਰਨ ਖੂਨ ਦੀ ਜਾਂਚ ਤੋਂ 40+ ਬਾਇਓਮਾਰਕਰਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ।" },
    'learnDiagnostics': { 'en': "Learn About Our AI Diagnostics", 'hi': "हमारे AI डायग्नोस्टिक्स के बारे में जानें", 'bn': "আমাদের AI ডায়াগনস্টিকস সম্পর্কে জানুন", 'pa': "ਸਾਡੇ AI ਡਾਇਗਨੌਸਟਿਕਸ ਬਾਰੇ ਜਾਣੋ" },
    'readyEvaluation': { 'en': "Ready for Professional Evaluation?", 'hi': "पेशेवर मूल्यांकन के लिए तैयार हैं?", 'bn': "পেশাদার মূল্যায়নের জন্য প্রস্তুত?", 'pa': "ਪੇਸ਼ੇਵਰ ਮੁਲਾਂਕਣ ਲਈ ਤਿਆਰ ਹੋ?" },
    'bookAssessmentDesc': { 'en': "Book your ₹990 comprehensive assessment at any OPTM clinic. Includes AI biomarker testing, consultation with pain specialists, and personalized treatment plan.", 'hi': "किसी भी OPTM क्लिनिक में अपना ₹990 का व्यापक मूल्यांकन बुक करें। इसमें AI बायोमार्कर परीक्षण, दर्द विशेषज्ञों के साथ परामर्श और व्यक्तिगत उपचार योजना शामिल है।", 'bn': "যেকোনো OPTM ক্লিনিকে আপনার ₹৯৯০ এর ব্যাপক মূল্যায়ন বুক করুন। এতে AI বায়োমার্কার টেস্টিং, ব্যথা বিশেষজ্ঞদের সাথে পরামর্শ এবং ব্যক্তিগতকৃত চিকিত্সা পরিকল্পনা অন্তর্ভুক্ত রয়েছে।", 'pa': "ਕਿਸੇ ਵੀ OPTM ਕਲੀਨਿਕ ਵਿੱਚ ਆਪਣਾ ₹990 ਦਾ ਵਿਆਪਕ ਮੁਲਾਂਕਣ ਬੁੱਕ ਕਰੋ। ਇਸ ਵਿੱਚ AI ਬਾਇਓਮਾਰਕਰ ਟੈਸਟਿੰਗ, ਦਰਦ ਦੇ ਮਾਹਿਰਾਂ ਨਾਲ ਸਲਾਹ-ਮਸ਼ਵਰਾ, ਅਤੇ ਵਿਅਕਤੀਗਤ ਇਲਾਜ ਯੋਜਨਾ ਸ਼ਾਮਲ ਹੈ।" },
    'bookButton': { 'en': "Book Your Assessment", 'hi': "अपना मूल्यांकन बुक करें", 'bn': "আপনার মূল্যায়ন বুক করুন", 'pa': "ਆਪਣਾ ਮੁਲਾਂਕਣ ਬੁੱਕ ਕਰੋ" }
}

try:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Insert dashboard_extra before the closing brace of dashboard
    # Find the dashboard block
    dashboard_match = re.search(r'dashboard: \{(.*?)\s*\},', content, re.DOTALL)
    if dashboard_match:
        inner = dashboard_match.group(1)
        # Append extra keys
        for key, val in dashboard_extra.items():
            line = f"\n    {key}: {str(val)},"
            inner += line
        content = content.replace(dashboard_match.group(1), inner)

    # Insert symptom_extra before the closing brace of symptomChecker
    symptom_match = re.search(r'symptomChecker: \{(.*?)\s*\},', content, re.DOTALL)
    if symptom_match:
        inner = symptom_match.group(1)
        for key, val in symptom_extra.items():
            line = f"\n    {key}: {str(val)},"
            inner += line
        content = content.replace(symptom_match.group(1), inner)
    elif 'symptomChecker: {' in content:
        # Maybe it's at the end of the file
        symptom_match = re.search(r'symptomChecker: \{(.*?)\s*\}', content, re.DOTALL)
        if symptom_match:
            inner = symptom_match.group(1)
            for key, val in symptom_extra.items():
                line = f"\n    {key}: {str(val)},"
                inner += line
            content = content.replace(symptom_match.group(1), inner)

    # Convert Python dict strings back to JS objects (single quotes to double quotes, but wait)
    # Actually Python's str(dict) is close enough to JS if we handle quotes
    # But wait, it's safer to just use json.dumps
    import json
    
    # Let's do it properly
    def dict_to_js(d):
        return json.dumps(d, ensure_ascii=False).replace('"', "'") # Not perfect but okay for this registry

    # Reset and do it again with proper formatting
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    for key, val in dashboard_extra.items():
        js_val = json.dumps(val, ensure_ascii=False)
        content = content.replace('dashboard: {', f"dashboard: {{\n    {key}: {js_val},")

    for key, val in symptom_extra.items():
        js_val = json.dumps(val, ensure_ascii=False)
        content = content.replace('symptomChecker: {', f"symptomChecker: {{\n    {key}: {js_val},")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Successfully updated translations.jsx with extra keys")
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
