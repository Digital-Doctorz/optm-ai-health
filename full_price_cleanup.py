import json
import re

with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for ALL price fields...")

def full_price_cleanup(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove all ₹990 and similar price references
    text = re.sub(r'₹\s*990', '', text)
    text = re.sub(r'\b990\b', '', text)
    
    # Remove surgery cost ranges: ₹X–Y lakhs, ₹X lakhs
    text = re.sub(r'₹\s*[\d.]+(?:–\s*[\d.]+)?\s*lakhs?', '', text)
    text = re.sub(r'₹\s*[\d,]+(?:–\s*[\d,]+)?', '', text)
    
    # Remove "lakhs" in cost/surgery contexts but NOT "1.2 lakh patients"
    text = re.sub(r'\bseveral\s+lakhs', '', text)
    text = re.sub(r'\blakhs\s+at\s+(?:mid|premium)', '', text)
    text = re.sub(r'\bfrom\s+lakhs', '', text)
    text = re.sub(r'\bto\s+lakhs', '', text)
    text = re.sub(r'\blakhs\s+over\s+\d+\s*(?:years|yrs)', '', text)
    text = re.sub(r'\blakhs\s+to\s+lakhs', '', text)
    text = re.sub(r'\btotal\s+cost\s+lakhs', '', text)
    text = re.sub(r'\bcomplication\s+adds\s+lakhs', '', text)
    text = re.sub(r'\bGrand\s+total\s+over\s+\d+\s+years\s*:\s*\(\s*lakhs\)', '', text)
    text = re.sub(r'\bExpensive\s*\(\s*lakhs\)', '', text)
    text = re.sub(r'\bBeyond\s+the\s+lakh\s+surgery\s+cost', '', text)
    text = re.sub(r'\bTypically\s+reaches\s+lakhs', '', text)
    text = re.sub(r'\b(?:lakhs?|lakh)\s+surgery\s+cost', '', text)
    text = re.sub(r'\(\s*lakhs\s+in\s+Kolkata\)', '', text)
    text = re.sub(r'\bat\s+a\s+mid-tier\s+hospital;\s*lakhs\s+at\s+a\s+premium\s+corporate\s+hospital', '', text)
    text = re.sub(r'\(\s*lakhs\)', '', text)
    
    # Clean up artifacts
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?])', r'\1', text)
    text = re.sub(r'([.,!?])\s+', r'\1 ', text)
    text = re.sub(r'^\s+|\s+$', '', text)
    text = re.sub(r'\(\s*,\s*\)', '', text)
    text = re.sub(r'\(\s*\)', '', text)
    text = re.sub(r'\b\s+\b', ' ', text)
    text = re.sub(r'\s+\.', '.', text)
    text = re.sub(r'\s+,', ',', text)
    
    return text

for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process ALL string fields in the post
    for key in list(post.keys()):
        val = post[key]
        if isinstance(val, str):
            post[key] = full_price_cleanup(val)
        elif isinstance(val, list):
            for j, item in enumerate(val):
                if isinstance(item, str):
                    post[key][j] = full_price_cleanup(item)
        elif isinstance(val, dict):
            for sub_key in list(val.keys()):
                sub_val = val[sub_key]
                if isinstance(sub_val, str):
                    val[sub_key] = full_price_cleanup(sub_val)
                elif isinstance(sub_val, list):
                    for j, item in enumerate(sub_val):
                        if isinstance(item, str):
                            sub_val[j] = full_price_cleanup(item)

with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Full price cleanup completed.")