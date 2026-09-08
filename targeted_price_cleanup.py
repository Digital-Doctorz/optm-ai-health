import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for targeted price cleanup...")

# Targeted cleanup for remaining price patterns
def targeted_price_cleanup(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove ₹990 references in any form
    text = re.sub(r'₹\s*990', '', text)
    text = re.sub(r'990', '', text)  # Remove standalone 990 remnants
    
    # Remove surgery cost ranges and lakh references in price contexts
    text = re.sub(r'₹\s*[\d.]+(?:–\s*[\d.]+)?\s*lakhs?', '', text)
    text = re.sub(r'₹\s*[\d,]+(?:–\s*[\d,]+)?', '', text)
    text = re.sub(r'\bRupees\s*[\d.]+(?:–\s*[\d.]+)?\s*lakhs?', '', text, flags=re.IGNORECASE)
    text = re.sub(r'\bRupees\s*[\d.]+(?:–\s*[\d.]+)?', '', text, flags=re.IGNORECASE)
    
    # Remove "lakhs" in cost contexts
    text = re.sub(r'\bseveral\s+lakhs', '', text)
    text = re.sub(r'\blakhs\s+at\s+(?:mid|premium)', '', text)
    text = re.sub(r'\bfrom\s+lakhs', '', text)
    text = re.sub(r'\bto\s+lakhs', '', text)
    text = re.sub(r'\blakhs\s+over\s+\d+\s*(?:years|yrs)', '', text)
    text = re.sub(r'\blakhs\s+to\s+lakhs', '', text)
    text = re.sub(r'\btotal\s+cost\s+lakhs', '', text)
    text = re.sub(r'\bcomplication\s+adds\s+lakhs', '', text)
    text = re.sub(r'\bgrand\s+total\s+over\s+\d+\s+years\s*:\s*\(\s*lakhs\)', '', text)
    text = re.sub(r'\bExpensive\s*\(\s*lakhs\)', '', text)
    
    # Clean up double spaces and punctuation artifacts
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?])', r'\1', text)
    text = re.sub(r'([.,!?])\s+', r'\1 ', text)
    text = re.sub(r'^\s+|\s+$', '', text)
    text = re.sub(r'\(\s*,\s*\)', '', text)
    text = re.sub(r'\(\s*\)', '', text)
    
    return text

# Process each blog post
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process narrative field
    if 'narrative' in post and post['narrative'] and isinstance(post['narrative'], dict):
        if 'content' in post['narrative'] and post['narrative']['content']:
            post['narrative']['content'] = targeted_price_cleanup(post['narrative']['content'])
    
    # Process TLDR field
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = targeted_price_cleanup(post['tldr']['content'])
    
    # Process FAQs
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = targeted_price_cleanup(faq['answer'])
            if 'question' in faq and faq['question'] and isinstance(faq['question'], str):
                faq['question'] = targeted_price_cleanup(faq['question'])
    
    # Process relatedLinks labels
    if 'relatedLinks' in post and post['relatedLinks']:
        for link in post['relatedLinks']:
            if 'label' in link and link['label'] and isinstance(link['label'], str):
                link['label'] = targeted_price_cleanup(link['label'])
    
    # Process authorBio
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = targeted_price_cleanup(post['authorBio'])

# Save
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Targeted price cleanup completed.")