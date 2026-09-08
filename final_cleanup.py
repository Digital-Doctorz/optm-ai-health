import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for final price cleanup...")

# Targeted cleanup for remaining price patterns
def final_price_cleanup(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove ₹ symbol with any number pattern
    text = re.sub(r'₹\s*\d+[^\s.]*', '', text)
    
    # Remove "lakhs" and "lakh" when they appear in price context
    text = re.sub(r'(?:₹\s*)?\d+(?:–\s*\d+)?\s*(?:lakh|lakhs)', '', text)
    text = re.sub(r'(?:lakhs?|lakh)\s+upfront', '', text)
    text = re.sub(r'(?:lakhs?|lakh)\s+at\s+(?:mid|premium)', '', text)
    text = re.sub(r'from\s+(?:lakhs?|lakh)', '', text)
    text = re.sub(r'to\s+(?:lakhs?|lakh)', '', text)
    text = re.sub(r'(?:lakhs?|lakh)\s+over\s+\d+\s*(?:years|yrs)', '', text)
    
    # Remove price-related context phrases
    text = re.sub(r'(?:Expensive|costly)\s*\(\s*lakhs?\s*\)', '', text)
    text = re.sub(r'several\s+lakhs', '', text)
    text = re.sub(r'total\s+(?:surgical|overall)\s+cost\s+jumps\s+from\s+lakhs\s+to\s+lakhs', '', text)
    text = re.sub(r'cost\s+lakhs', '', text)
    text = re.sub(r'(?:lakhs?|lakh)\s+to\s+lakhs', '', text)
    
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
            post['narrative']['content'] = final_price_cleanup(post['narrative']['content'])
    
    # Process TLDR field
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = final_price_cleanup(post['tldr']['content'])
    
    # Process FAQs
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = final_price_cleanup(faq['answer'])
            if 'question' in faq and faq['question'] and isinstance(faq['question'], str):
                faq['question'] = final_price_cleanup(faq['question'])
    
    # Process authorBio
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = final_price_cleanup(post['authorBio'])

# Save
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Final price cleanup completed.")