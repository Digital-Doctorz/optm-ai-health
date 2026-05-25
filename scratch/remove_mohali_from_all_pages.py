import os
import re

src_dir = r"e:\work 2026\OPTM -Website\optm-ai-health\src"

def process_file(path):
    with open(path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()

    original = content

    # 1. Clean list arrays of cities
    content = re.sub(
        r'\{\s*city:\s*"Mohali",\s*href:\s*"/pain-management-mohali",\s*phone:\s*"\+91-9555-9555-95"\s*\},?\n?',
        '',
        content
    )
    content = re.sub(
        r'\{\s*city:\s*\'Mohali\',\s*href:\s*\'/pain-management-mohali\',\s*phone:\s*\'\+91-9555-9555-95\'\s*\},?\n?',
        '',
        content
    )
    
    # 2. Specific multi-clinic lists in FAQs and schemas:
    # Delhi (South Extension, ...), Kolkata (...), Panchkula (...), and Mohali.
    content = re.sub(
        r'Panchkula \((Sector 11, )?\+91-99886-23407\),\s*and\s*Mohali',
        'and Panchkula (\\1+91-99886-23407)',
        content
    )
    content = re.sub(
        r'Panchkula \((Sector 11, )?\+91-99886-23407\),\s*and\s*Mohali\.',
        'and Panchkula (\\1+91-99886-23407).',
        content
    )
    
    content = content.replace("Panchkula Sector 11 (+91-99886-23407), Mohali (+91-9555-9555-95).", "and Panchkula Sector 11 (+91-99886-23407).")
    content = content.replace("Panchkula Sector 11 (+91-99886-23407), Mohali (+91-9555-9555-95)", "and Panchkula Sector 11 (+91-99886-23407)")
    
    # Delhi (South Extension), Kolkata (Gariahat), Panchkula (Sector 11), and Mohali.
    content = content.replace("Panchkula (Sector 11), and Mohali", "and Panchkula (Sector 11)")
    content = content.replace("Panchkula (Sector 11) and Mohali", "and Panchkula (Sector 11)")
    content = content.replace("Panchkula, and Mohali", "and Panchkula")
    content = content.replace("Panchkula and Mohali", "and Panchkula")
    
    # 3. Meta keywords and lower-case search targets:
    content = content.replace("delhi kolkata mohali", "delhi kolkata panchkula")
    content = content.replace("Delhi, Kolkata, and Mohali", "Delhi, Kolkata, and Panchkula")
    content = content.replace("Delhi, Kolkata, or Mohali", "Delhi, Kolkata, or Panchkula")
    content = content.replace("Delhi, Kolkata, & Mohali", "Delhi, Kolkata, & Panchkula")
    content = content.replace("Delhi, Kolkata & Mohali", "Delhi, Kolkata & Panchkula")
    content = content.replace("delhi, kolkata, mohali", "delhi, kolkata, panchkula")
    content = content.replace("Delhi, Kolkata, Mohali", "Delhi, Kolkata, Panchkula")
    content = content.replace("Delhi/Kolkata/Mohali", "Delhi/Kolkata/Panchkula")
    
    # 4. Prompts, Instructions and LLMs.txt instructions:
    content = content.replace("- Mohali: Gmada Aerocity, Sahibzada Ajit Singh Nagar", "- Panchkula: 1003, Sector 11, Sector Road")
    content = content.replace("OPTM Healthcare's three centers in Delhi, Kolkata, and Mohali", "OPTM Healthcare's clinics in Delhi, Kolkata, and Panchkula")
    content = content.replace("OPTM Healthcare's three clinics in Delhi, Kolkata, and Mohali", "OPTM Healthcare's clinics in Delhi, Kolkata, and Panchkula")
    
    # 5. Local SEO dashboard:
    content = content.replace('keyword: "ai pain diagnosis mohali"', 'keyword: "ai pain diagnosis panchkula"')
    content = content.replace('name: \'Mohali - Aerocity\'', 'name: \'Panchkula - Sector 11\'')
    content = content.replace('seoMetrics.localRankings.mohali', 'seoMetrics.localRankings.panchkula')
    content = content.replace('mohali: { position: 2, change: \'0\' }', 'panchkula: { position: 2, change: \'0\' }')
    
    # Google Business Profile tab items:
    content = content.replace('mohali: {', 'panchkula: {')
    content = content.replace('name: "OPTM Healthcare Mohali"', 'name: "OPTM Healthcare Panchkula"')
    content = content.replace('address: "JQFC+WHC BLOCK-H, 7614, Gamada, Gmada Aerocity, Mohali - 140306"', 'address: "1003, Sector 11, Panchkula - 134109"')
    content = content.replace('phone: "+91-172-505-5555"', 'phone: "+91-99886-23407"')
    content = content.replace('website: "https://www.optmhealthcare.com/pain-management-mohali"', 'website: "https://www.optmhealthcare.com/pain-management-panchkula"')
    content = content.replace('"pain management clinic mohali"', '"pain management clinic panchkula"')
    content = content.replace('"AI pain diagnosis mohali"', '"AI pain diagnosis panchkula"')
    content = content.replace('"natural pain relief mohali"', '"natural pain relief panchkula"')
    content = content.replace('"biomarker testing mohali"', '"biomarker testing panchkula"')
    
    # Natural pain relief link correction:
    content = content.replace('<Link to="/pain-management-mohali" className="hover:text-white">Panchkula Clinic</Link>', '<Link to="/pain-management-panchkula" className="hover:text-white">Panchkula Clinic</Link>')
    
    # Schema City areaServed:
    content = content.replace('{ "@type": "City", "name": "Mohali" }', '{ "@type": "City", "name": "Panchkula" }')
    
    # 6. Remove lines from specific sitemaps/configs
    lines = content.split('\n')
    new_lines = []
    for line in lines:
        if "'-mohali'" in line or '"-mohali"' in line or '/pain-management-mohali' in line:
            if "ResourceHints" in path or "MetaTagsManager" in path or "InternalLinkingHelper" in path:
                continue
        if "Mohali" in line and ("InternalLinkingHelper" in path or "MetaTagsManager" in path):
            if "Treatment" in line or "gout" in line or "spondylosis" in line or "joints" in line or "spinal" in line or "psychosomatic" in line or "failed" in line or "sports" in line or "ankle" in line:
                continue
        new_lines.append(line)
    content = '\n'.join(new_lines)

    if content != original:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated: {os.path.relpath(path, src_dir)}")

# Run on all js, jsx, json in src/
for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith(('.js', '.jsx', '.json')):
            process_file(os.path.join(root, file))
