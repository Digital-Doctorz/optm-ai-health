import os
import re
import glob

pages_dir = 'src/pages'
jsx_files = glob.glob(os.path.join(pages_dir, '*.jsx'))

print(f"Processing {len(jsx_files)} JSX files...")

def clean_page_content(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove ₹990 from button labels/CTAs
    text = re.sub(r'Book\s+(?:My\s+)?(?:₹990|₹\s*990)(?:\s+Assessment|Comprehensive\s+Assessment|Back\s+Pain\s+Assessment|Knee\s+Assessment|Assessment)', 'Book Assessment', text)
    text = re.sub(r'Book\s+₹990\s+', 'Book ', text)
    text = re.sub(r'Call\s+(?:to\s+)?Book(?:\s+-?\s*₹990)?', 'Call to Book', text)
    text = re.sub(r'Call\s+Consultation\s+-?\s*₹990', 'Call Consultation', text)
    text = re.sub(r'Call\s+to\s+Book\s+-?\s*₹990', 'Call to Book', text)
    text = re.sub(r'Book\s+(?:Your\s+)?(?:Biomarker\s+)?Test\s+Now\s*-?\s*₹990', 'Book Your Biomarker Test Now', text)
    text = re.sub(r'Check\s+My\s+Fibrosis\s+Safety\s*-?\s*₹990', 'Check My Fibrosis Safety', text)
    text = re.sub(r'Check\s+My\s+Biomarker\s+Test\s*-?\s*₹990', 'Check My Biomarker Test', text)
    text = re.sub(r'Start\s+Natural\s+Treatment\s*-?\s*₹990', 'Start Natural Treatment', text)
    text = re.sub(r'Book\s+Your\s+Assessment\s*-?\s*₹990', 'Book Your Assessment', text)
    text = re.sub(r'Book\s+Your\s+Biomarker\s+Test\s*-?\s*₹990', 'Book Your Biomarker Test', text)
    
    # Remove ₹990/- from price displays
    text = re.sub(r'₹990/-', '', text)
    
    # Remove ₹990 from assessment references
    text = re.sub(r'₹990\s+assessment', 'assessment', text)
    text = re.sub(r'₹990\s+biomarker\s+assessment', 'biomarker assessment', text)
    text = re.sub(r'₹990\s+initial\s+assessment', 'initial assessment', text)
    text = re.sub(r'₹990\s+(?:includes|including)', '', text)
    text = re.sub(r'₹990\s+comprehensive\s+assessment', 'comprehensive assessment', text)
    
    # Remove ₹990 from CTA headers
    text = re.sub(r'Book\s+My\s+₹990\s+Assessment', 'Book My Assessment', text)
    text = re.sub(r'Book\s+₹990\s+Assessment', 'Book Assessment', text)
    text = re.sub(r'Get\s+a\s+₹990\s+AI\s+Knee\s+Assessment', 'Get an AI Knee Assessment', text)
    text = re.sub(r'Check\s+If\s+My\s+Knee\s+Qualifies\s+-?\s*₹990', 'Check If My Knee Qualifies', text)
    text = re.sub(r'Invest\s+in\s+Your\s+Diagnosis\s+Today\s*-?\s*₹990', 'Invest in Your Diagnosis Today', text)
    text = re.sub(r'Book\s+Complete\s+Assessment\s*-?\s*₹990', 'Book Complete Assessment', text)
    text = re.sub(r'Book\s+(?:Your\s+)?(?:Assessment|Biomarker\s+Test)\s*-?\s*₹990', 'Book Assessment', text)
    
    # Remove ₹990 from meta descriptions
    text = re.sub(r'Book\s+₹990\s+assessment', 'Book assessment', text)
    text = re.sub(r'For\s+₹990[,.]?\s*', '', text)
    text = re.sub(r',\s*for\s+₹990', '', text)
    text = re.sub(r'\(₹990\)', '', text)
    
    # Remove ₹990 from FAQ answers
    text = re.sub(r'a\s*₹990\s+assessment', '', text)
    text = re.sub(r'₹990\s+assessment\s+includes', '', text)
    text = re.sub(r'₹990\s+(?:includes|including)', '', text)
    
    # Remove ₹15,000-50,000 and ₹3-8 lakh cost references
    text = re.sub(r'₹\s*15,000\s*[-–]\s*50,000', '', text)
    text = re.sub(r'₹\s*3\s*[-–]\s*8\s*lakh', '', text)
    text = re.sub(r'₹\s*1\.5\s*[-–]\s*3\s*lakhs?', '', text)
    text = re.sub(r'₹\s*2\s*[-–]\s*5\s*lakhs?', '', text)
    text = re.sub(r'₹\s*299', '', text)
    text = re.sub(r'₹\s*500\s*[-–]\s*1,000', '', text)
    
    # Remove ₹990 from comparison tables
    text = re.sub(r'optm:\s*"₹990', 'optm: "', text)
    text = re.sub(r'optm:\s*"₹990\s+includes', 'optm: "', text)
    
    # Remove ₹990 from text nodes
    text = re.sub(r'₹\s*990', '', text)
    text = re.sub(r'\b990\b', '', text)
    
    # Clean up artifacts
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?:])', r'\1', text)
    text = re.sub(r'([.,!?:])\s+', r'\1 ', text)
    text = re.sub(r'^\s+|\s+$', '', text)
    text = re.sub(r'\(\s*,\s*\)', '', text)
    text = re.sub(r'\(\s*\)', '', text)
    text = re.sub(r',\s*,', ',', text)
    text = re.sub(r'\s*\.\s*', '. ', text)
    text = re.sub(r'\s+\.', '.', text)
    text = re.sub(r'\s+,', ',', text)
    
    return text

for i, filepath in enumerate(jsx_files):
    filename = os.path.basename(filepath)
    print(f"Processing {i+1}/{len(jsx_files)}: {filename}")
    
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original = content
        cleaned = clean_page_content(content)
        
        if cleaned != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(cleaned)
            print(f"  -> Updated {filename}")
        else:
            print(f"  -> No changes {filename}")
    except Exception as e:
        print(f"  -> ERROR {filename}: {e}")

print("Done. All page source files processed.")