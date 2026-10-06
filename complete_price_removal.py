import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for complete price removal...")

# More aggressive cleanup - remove all price references
def complete_price_removal(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove ₹ symbol with any following number pattern
    text = re.sub(r'₹\s*\d+[^\s.]*', '', text)  # ₹990, ₹990 only, ₹990 assessment
    text = re.sub(r'₹\s*\d+(?:–\s*\d+)?', '', text)  # ₹2.5–4.5, ₹8–15
    text = re.sub(r'\b₹\s*\d+\b', '', text)  # ₹990 with word boundary
    
    # Remove price ranges with lakhs where numbers already removed (just the word "lakhs")
    # But only when they appear in price context - tricky, so let's be selective
    text = re.sub(r'(?:cost|price|fee|charge)\s*[\:–-]?\s*lakhs?', '', text, flags=re.IGNORECASE)
    text = re.sub(r'₹?\s*[\d.]+\s*–\s*₹?\s*[\d.]+\s*lakhs?', '', text, flags=re.IGNORECASE)
    
    # Remove standalone ₹ that might remain
    text = re.sub(r'(?<!\w)₹(?!\d)', '', text)
    
    # Remove price-related context words that are now alone
    text = re.sub(r'\bprice\b', '', text, flags=re.IGNORECASE)
    text = re.sub(r'\bonly\b', '', text, flags=re.IGNORECASE)
    
    # Clean up double spaces and trailing punctuation
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?])', r'\1', text)
    text = re.sub(r'([.,!?])\s+', r'\1 ', text)
    text = re.sub(r'^\s+|\s+$', '', text)
    
    return text

# Process each blog post
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process narrative field
    if 'narrative' in post and post['narrative'] and isinstance(post['narrative'], dict):
        if 'content' in post['narrative'] and post['narrative']['content']:
            post['narrative']['content'] = complete_price_removal(post['narrative']['content'])
    
    # Process TLDR field
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = complete_price_removal(post['tldr']['content'])
    
    # Process FAQs
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = complete_price_removal(faq['answer'])
            if 'question' in faq and faq['question'] and isinstance(faq['question'], str):
                faq['question'] = complete_price_removal(faq['question'])
    
    # Process authorBio
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = complete_price_removal(post['authorBio'])

# Save
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Complete price removal from blog-posts.json")