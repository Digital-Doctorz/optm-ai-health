import json
import re
import os

# Pattern to match Indian currency symbols and numbers
# Match ₹, Rs, INR with various formatting
price_pattern = r'''
    (?x)
    (?:
        \₹|\u20b9\s*[0-9,.]+   # ₹ symbol followed by number
        |Rs\.?\s*[0-9,.]+      # Rs. followed by number  
        |INR\s*[0-9,.]+        # INR followed by number
        |Rs\s*[0-9,.]+         # Rs followed by number
        |Price\s*[:\-]*\s*[0-9,.]+  # "Price: 990" or "Price - 990"
        |\$[0-9,.]+             # $ sign (international)
        |EUR\s*[0-9,.]+        # EUR
        |USD\s*[0-9,.]+        # USD
        |\u20a3\s*[0-9,.]+     # £ symbol
        |\u20ac\s*[0-9,.]+     # € symbol
        |\u00a3\s*[0-9,.]+     # £ (alt)
        |Price\s*\u20b9\s*[0-9,.]+ # Price + currency
        |Price\s*Rs\.?\s*[0-9,.]+ # Price + currency
    )
'''

# Pattern for price ranges (including lakh)
lakh_pattern = r'''
    \u20b9\s*[0-9,.]+(?:–[0-9,.]+)?\s*(?:lakh|lakhs?)
    |\u20b9\s*[0-9.]+\s*-\s*[0-9.]+\s*lakhs? 
    |\u20b9\s*[0-9,]+\s*-\s*[0-9,]+\s*lakhs?
'''

# Pattern for "₹990 only" and similar phrases
price_only_pattern = r'''
    \u20b9\s*[0-9]+[\s-]*only
    |\u20b9\s*[0-9]+\s*[\s-]*Only
    |only\s*[\s-]*\u20b9\s*[0-9]+
'''

# Pattern for "assessment costs ₹990"
cost_pattern = r'''
    (?:assessment|consultation|diagnostic|biomarker|diagnostic)\s*costs?\s*[:\-]*\s*[\u20b9$RS\.\s]*[0-9,.]+
    |\u20b9\s*[0-9,]+\s*(?:is\s*)?(?:the\s*)?(?:cost|price|fee|charge|assessment|diagnostic|biomarker)\s*charge
'''

# More specific patterns for medical pricing contexts
medical_price_patterns = [
    r'₹\s*[0-9,\.]+\s*\-\s*₹\s*[0-9,\.]+',
    r'₹\s*[0-9]+\s*only',
    r'Price\s*[:\-]*\s*₹\s*[0-9]+',
    r'₹\s*[0-9]+\s*assessment',
    r'₹\s*[0-9]+\s*diagnostic',
    r'₹\s*[0-9]+\s*biomarker',
    r'₹\s*[0-9]+\s*fee',
    r'₹\s*[0-9]+\s*charge',
    r'Cost[:\s]*₹\s*[0-9,\.]+',
    r'Total\s*cost[:\s]*₹\s*[0-9,\.]+',
    r'Estimated\s*cost[:\s]*₹\s*[0-9,\.]+',
    r'Price\s*[:\s]*\$?\s*[0-9,\.]+',
    r'Amount[:\s]*\$?\s*[0-9,\.]+',
    r'₹\s*[0-9,\.]+\s*for',
    r'₹\s*[0-9,\.]+\s*includes',
    r'₹\s*[0-9,\.]+\s*plus',
    r'₹\s*[0-9,\.]+\s*plus\s*[\s\-]*₹\s*[0-9,\.]+',
    r'Rs\s*\.?\s*[0-9,\.]+',
    r'INR\s*[0-9,\.]+',
    r'Price\s*[:\s]*[0-9,\.]+\s*(?:USD|EUR|INR|Rs)\b',
    r'Price\s*[:\s]*[0-9,\.]+\s*(?:bucks|lakh|crore)?\b',
    r'\$?\s*[0-9,\.]+\s*lakh\b',
    r'\$?\s*[0-9,\.]+\s*crore\b',
    r'[0-9]+\s*[0-9,\.]+\s*%\s*disk?\s*o\s*n\s*\u20b9\s*[0-9,\.]+',
    r'₹\s*[0-9,\.]+\s*\u20b9\s*[0-9,\.]+',  # Multiple currency symbols
]

# Compile all patterns
all_patterns = [
    price_pattern,
    lakh_pattern,
    price_only_pattern,
    cost_pattern,
    r'\u20b9\s*[0-9,\.]+\s*(?:\u20b9|\$)',
    r'\u20b9\s*[0-9,\.]+\s*USD',
    r'\u20b9\s*[0-9,\.]+\s*EUR',
    r'\u20b9\s*[0-9,\.]+\s*INR',
    r'\u20b9\s*[0-9,\.]+\s*Rs\.\s*[0-9,\.]+',
    r'\u20b9\s*[0-9,\.]+\s*Rs\s*[0-9,\.]+',
    r'\u20b9\s*[0-9,\.]+\s*[\s\-]*,[\s\-]*\u20b9\s*[0-9,\.]+',
    r'Price\s*[\s\-]*\u20b9\s*[0-9,\.]+',
    r'Price\s*[\s\-]*Rs\.?\s*[0-9,\.]+',
    r'Price\s*[\s\-]*INR\s*[0-9,\.]+',
    r'₹\s*[0-9,\.]+\s*[0-9,\.]+',  # Multiple numbers
    r'Rs\.?\s*[0-9,\.]+\s*[a-zA-Z]+',  # Rs with text
    r'\u20b9\s*[0-9]+\s*[a-zA-Z]+',  # ₹ with text
]

# Compile all patterns with re.VERBOSE flag
compiled_patterns = []
for pattern in all_patterns:
    try:
        compiled_patterns.append(re.compile(pattern, re.IGNORECASE | re.VERBOSE))
    except:
        compiled_patterns.append(re.compile(pattern, re.IGNORECASE))


def remove_prices_from_text(text):
    """Remove price information from text while preserving meaning"""
    if not text or not isinstance(text, str):
        return text
    
    # Apply all patterns
    for pattern in compiled_patterns:
        text = pattern.sub('', text)
    
    # Additional cleanup
    text = re.sub(r'\s*\-\s*\-', '', text)  # Remove double dashes
    text = re.sub(r'\s+,\s+', ', ', text)  # Clean up commas
    text = re.sub(r'\s+\.', '.', text)  # Clean up dots
    text = re.sub(r'\s+', ' ', text)  # Normalize whitespace
    text = re.sub(r'\s*\.\s*', '. ', text)  # Clean up dots
    text = re.sub(r'\s*,\s*', ', ', text)  # Clean up commas
    
    # Remove leading/trailing punctuation
    text = text.strip()
    text = re.sub(r'^\s*[,\-\.]+\s*', '', text)
    text = re.sub(r'\s*[,\-\.]+\s*$', '', text)
    
    return text


def process_jsx_file(filepath):
    """Process a JSX file and remove prices"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original_content = content
    
    # Process the entire file content
    content = remove_prices_from_text(content)
    
    # Also process JSX attributes that might contain prices
    # This is a more targeted approach for JSX
    
    # Pattern for price in attribute values (e.g., "Book Your Biomarker Test Now - ₹990")
    content = re.sub(
        r'[\w\s\-\:]*₹\s*[0-9,\.]+\s*[\w\s\-\:]*',
        lambda m: m.group(0).replace('₹', '').replace(' ', ''),
        content
    )
    
    # Pattern for price in text nodes (e.g., "Book Your Biomarker Test Now - ₹990")
    content = re.sub(
        r'[\w\s]*₹\s*[0-9,\.]+\s*[\w\s]*',
        lambda m: m.group(0).replace('₹', '').replace(' ', ''),
        content
    )
    
    # Pattern for price ranges
    content = re.sub(
        r'[\w\s]*[0-9,\.]+\s*[\-–][\s]*[0-9,\.]+\s*(?:lakh|lakhs|thousand)\b',
        lambda m: m.group(0).replace('lakh', '').replace('lakhs', '').replace('thousand', '').strip(),
        content
    )
    
    # Pattern for specific price phrases
    price_phrases = [
        r'₹\s*[0-9]+\s*only',
        r'Only\s*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*assessment',
        r'Assessment\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*diagnostic',
        r'Diagnostic\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*fee',
        r'Fee\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*charge',
        r'Charge\s*[\s\-]*₹\s*[0-9]+',
        r'Cost\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*includes',
        r'Includes\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*plus\s*[\s\-]*₹\s*[0-9]+',
        r'₹\s*[0-9]+\s*[\s\-]*Rs\.?\s*[0-9]+',
        r'₹\s*[0-9]+\s*[\s\-]*INR\s*[0-9]+',
        r'₹\s*[0-9]+\s*[\s\-]*USD\s*[0-9]+',
        r'₹\s*[0-9]+\s*[\s\-]*EUR\s*[0-9]+',
    ]
    
    for phrase in price_phrases:
        content = re.sub(phrase, '', content, flags=re.IGNORECASE)
    
    # Clean up extra spaces and punctuation
    content = re.sub(r'\s+([\.,\!\?\:\;])', r'\1', content)
    content = re.sub(r'([\.,\!\?\:\;])\s+', r'\1', content)
    content = re.sub(r'\s+', ' ', content)
    content = re.sub(r'\s*\-\s*\-', '', content)
    
    # Return if content changed
    if content != original_content:
        print(f"Updated {filepath}")
        return content
    return None


def main():
    print("Starting price stripping in JSX files...")
    
    # List of JSX files to process
    jsx_files = [
        'src/pages/ai-pain-diagnosis-test.jsx',
        'src/pages/avoid-knee-replacement.jsx',
        'src/pages/AIPoweredDiagnosis.jsx',
    ]
    
    updated_files = []
    
    for filepath in jsx_files:
        if os.path.exists(filepath):
            updated_content = process_jsx_file(filepath)
            if updated_content is not None:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(updated_content)
                updated_files.append(filepath)
        else:
            print(f"File not found: {filepath}")
    
    print(f"\nProcessed {len(updated_files)} JSX files with price updates.")
    print("Done!")


if __name__ == '__main__':
    main()
