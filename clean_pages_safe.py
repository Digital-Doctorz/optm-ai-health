import os
import re
import glob

pages_dir = 'src/pages'
jsx_files = glob.glob(os.path.join(pages_dir, '*.jsx'))

print(f"Processing {len(jsx_files)} JSX files with line-preserving approach...")

def clean_line(line):
    if not isinstance(line, str) or not line:
        return line
    
    # Remove ₹990 from button labels/CTAs
    line = re.sub(r'Book\s+(?:My\s+)?(?:₹990|₹\s*990)(?:\s+Assessment|Comprehensive\s+Assessment|Back\s+Pain\s+Assessment|Knee\s+Assessment|Assessment)', 'Book Assessment', line)
    line = re.sub(r'Book\s+₹990\s+', 'Book ', line)
    line = re.sub(r'Call\s+(?:to\s+)?Book(?:\s+-?\s*₹990)?', 'Call to Book', line)
    line = re.sub(r'Call\s+Consultation\s+-?\s*₹990', 'Call Consultation', line)
    line = re.sub(r'Call\s+to\s+Book\s+-?\s*₹990', 'Call to Book', line)
    line = re.sub(r'Book\s+(?:Your\s+)?(?:Biomarker\s+)?Test\s+Now\s*-?\s*₹990', 'Book Your Biomarker Test Now', line)
    line = re.sub(r'Check\s+My\s+Fibrosis\s+Safety\s*-?\s*₹990', 'Check My Fibrosis Safety', line)
    line = re.sub(r'Start\s+Natural\s+Treatment\s*-?\s*₹990', 'Start Natural Treatment', line)
    line = re.sub(r'Book\s+Your\s+Assessment\s*-?\s*₹990', 'Book Your Assessment', line)
    line = re.sub(r'Book\s+Your\s+Biomarker\s+Test\s*-?\s*₹990', 'Book Your Biomarker Test', line)
    
    # Remove ₹990/- from price displays
    line = re.sub(r'₹990/-', '', line)
    
    # Remove ₹990 from assessment references
    line = re.sub(r'₹990\s+assessment', 'assessment', line)
    line = re.sub(r'₹990\s+biomarker\s+assessment', 'biomarker assessment', line)
    line = re.sub(r'₹990\s+initial\s+assessment', 'initial assessment', line)
    line = re.sub(r'₹990\s+(?:includes|including)', '', line)
    line = re.sub(r'₹990\s+comprehensive\s+assessment', 'comprehensive assessment', line)
    
    # Remove ₹990 from CTA headers
    line = re.sub(r'Book\s+My\s+₹990\s+Assessment', 'Book My Assessment', line)
    line = re.sub(r'Book\s+₹990\s+Assessment', 'Book Assessment', line)
    line = re.sub(r'Get\s+a\s+₹990\s+AI\s+Knee\s+Assessment', 'Get an AI Knee Assessment', line)
    line = re.sub(r'Check\s+If\s+My\s+Knee\s+Qualifies\s+-?\s*₹990', 'Check If My Knee Qualifies', line)
    line = re.sub(r'Invest\s+in\s+Your\s+Diagnosis\s+Today\s*-?\s*₹990', 'Invest in Your Diagnosis Today', line)
    line = re.sub(r'Book\s+Complete\s+Assessment\s*-?\s*₹990', 'Book Complete Assessment', line)
    line = re.sub(r'Book\s+(?:Your\s+)?(?:Assessment|Biomarker\s+Test)\s*-?\s*₹990', 'Book Assessment', line)
    
    # Remove ₹990 from meta descriptions
    line = re.sub(r'Book\s+₹990\s+assessment', 'Book assessment', line)
    line = re.sub(r'For\s+₹990[,.]?\s*', '', line)
    line = re.sub(r',\s*for\s+₹990', '', line)
    line = re.sub(r'\(₹990\)', '', line)
    
    # Remove ₹990 from FAQ answers
    line = re.sub(r'a\s*₹990\s+assessment', '', line)
    line = re.sub(r'₹990\s+assessment\s+includes', '', line)
    line = re.sub(r'₹990\s+(?:includes|including)', '', line)
    
    # Remove ₹15,000-50,000 and ₹3-8 lakh cost references
    line = re.sub(r'₹\s*15,000\s*[-–]\s*50,000', '', line)
    line = re.sub(r'₹\s*3\s*[-–]\s*8\s*lakh', '', line)
    line = re.sub(r'₹\s*1\.5\s*[-–]\s*3\s*lakhs?', '', line)
    line = re.sub(r'₹\s*2\s*[-–]\s*5\s*lakhs?', '', line)
    line = re.sub(r'₹\s*299', '', line)
    line = re.sub(r'₹\s*500\s*[-–]\s*1,000', '', line)
    
    # Remove ₹990 from comparison tables
    line = re.sub(r'optm:\s*"₹990', 'optm: "', line)
    line = re.sub(r'optm:\s*"₹990\s+includes', 'optm: "', line)
    
    # Remove ₹990 from text nodes
    line = re.sub(r'₹\s*990', '', line)
    line = re.sub(r'\b990\b', '', line)
    
    # Clean up artifacts
    line = re.sub(r'\s+', ' ', line)
    line = re.sub(r'\s+([.,!?:])', r'\1', line)
    line = re.sub(r'([.,!?:])\s+', r'\1 ', line)
    line = re.sub(r'^\s+|\s+$', '', line)
    line = re.sub(r'\(\s*,\s*\)', '', line)
    line = re.sub(r'\(\s*\)', '', line)
    line = re.sub(r',\s*,', ',', line)
    line = re.sub(r'\s*\.\s*', '. ', line)
    line = re.sub(r'\s+\.', '.', line)
    line = re.sub(r'\s+,', ',', line)
    
    return line

for i, filepath in enumerate(jsx_files):
    filename = os.path.basename(filepath)
    print(f"Processing {i+1}/{len(jsx_files)}: {filename}")
    
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        cleaned_lines = [clean_line(line) for line in lines]
        
        if cleaned_lines != lines:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.writelines(cleaned_lines)
            print(f"  -> Updated {filename}")
        else:
            print(f"  -> No changes {filename}")
    except Exception as e:
        print(f"  -> ERROR {filename}: {e}")

print("Done. All page source files processed with line-preserving approach.")