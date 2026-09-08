import json
import re

with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts...")

def precise_price_cleanup(text):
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
    text = re.sub(r'\b40–70%\s+more\s+than\s+the\s+original\s+surgery\s*</strong>\s*\(\s*lakhs\s+in\s+Kolkata\)', '', text)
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
    
    if 'narrative' in post and post['narrative'] and isinstance(post['narrative'], dict):
        if 'content' in post['narrative'] and post['narrative']['content']:
            post['narrative']['content'] = precise_price_cleanup(post['narrative']['content'])
    
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = precise_price_cleanup(post['tldr']['content'])
    
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = precise_price_cleanup(faq['answer'])
            if 'question' in faq and faq['question'] and isinstance(faq['question'], str):
                faq['question'] = precise_price_cleanup(faq['question'])
    
    if 'relatedLinks' in post and post['relatedLinks']:
        for link in post['relatedLinks']:
            if 'label' in link and link['label'] and isinstance(link['label'], str):
                link['label'] = precise_price_cleanup(link['label'])
    
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = precise_price_cleanup(post['authorBio'])

with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Precise price cleanup completed.")