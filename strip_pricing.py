import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts...")

# Helper to rewrite text naturally (remove price tokens, rephrase sentences)
def rewrite_text_naturally(text):
    if not text:
        return text
    
    # Pattern 1: ₹990 tokens (with various spacing/ punctuation)
    # Match ₹ + number patterns
    text = re.sub(r'\s*—\s*₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\s*,\s*₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\s*₹\s*\d+[^\s.]*', '', text)
    
    # Pattern 2: ₹ + number + "only"
    text = re.sub(r'₹\s*\d+\s*only', '', text, flags=re.IGNORECASE)
    
    # Pattern 3: "₹X only" or "₹X only" in various formats
    text = re.sub(r'\b₹\s*\d+\s*only', '', text)
    
    # Pattern 4: Price ranges like ₹2.5–4.5 lakhs
    text = re.sub(r'\s*₹\s*[\d.]+(?:–[\d.]+)?\s*lakhs?', '', text)
    
    # Pattern 5: Price ranges like ₹30,000–80,000
    text = re.sub(r'\s*₹\s*[\d,]+(?:–[\d,]+)?', '', text)
    
    # Pattern 6: "priced at ₹990 and includes"
    text = re.sub(r'\bpriced at\s+₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\bpriced at\s+₹\s*\d+\s*only', '', text)
    
    # Pattern 7: "₹990 initial assessment"
    text = re.sub(r'₹\s*\d+\s+initial assessment', '', text)
    
    # Pattern 8: "initial assessment is priced at ₹990"
    text = re.sub(r'initial assessment is priced at\s+₹\s*\d+', '', text)
    
    # Pattern 9: "₹990 includes"
    text = re.sub(r'₹\s*\d+\s+includes', '', text)
    
    # Pattern 10: "₹990 and includes"
    text = re.sub(r'₹\s*\d+\s+and includes', '', text)
    
    # Remove double spaces and clean up
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?])', r'\1', text)
    text = re.sub(r'([.,!?])\s+', r'\1 ', text)
    
    return text.strip()

# Helper for CTA blocks (remove price tokens but keep conversion intent)
def rewrite_cta_text(text):
    if not text:
        return text
    
    # Remove price tokens
    text = re.sub(r'\s*—\s*₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\s*,\s*₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\s*₹\s*\d+[^\s.]*', '', text)
    text = re.sub(r'\b₹\s*\d+\s*only', '', text)
    
    # Clean up and preserve "Book your AI biomarker diagnostic assessment today"
    text = re.sub(r'\s+', ' ', text)
    text = re.sub(r'\s+([.,!?])', r'\1', text)
    text = re.sub(r'([.,!?])\s+', r'\1 ', text)
    
    return text.strip()

# Process each blog post
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process narrative field - it's a dict, need to check content field
    if 'narrative' in post and post['narrative'] and isinstance(post['narrative'], dict):
        if 'content' in post['narrative'] and post['narrative']['content']:
            post['narrative']['content'] = rewrite_text_naturally(post['narrative']['content'])
    
    # Process TLDR field - it's a dict, need to check content field
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = rewrite_text_naturally(post['tldr']['content'])
    
    # Process FAQs - keep Q&A but strip prices from answers
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = rewrite_text_naturally(faq['answer'])
    
    # Process authorBio if present
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = rewrite_text_naturally(post['authorBio'])

# Save the updated blog posts
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Price tokens removed from blog-posts.json")