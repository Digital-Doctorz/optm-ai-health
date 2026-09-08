import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for final price cleanup...")

# Helper to clean up remaining price artifacts
def cleanup_price_artifacts(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove isolated currency symbols (₹) that are not followed by numbers
    # But be careful: don't remove if it's part of a word or has context
    text = re.sub(r'(?<!\w)₹(?!\d)', '', text)  # Remove ₹ not followed by digit
    
    # Remove "lakhs" and "lakh" when they appear to be price-related
    # Pattern: numbers followed by lakhs/lakh (but numbers already removed, so just the words)
    # Also handle cases like "lakhs of" or "lakh patients" - keep those if not price-related
    # Actually, from context, most remaining lakhs/lakh are price-related from stripped ranges
    
    # Remove price-related context phrases
    text = re.sub(r'\bpriced at\b\s*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'\bprice\s*', '', text, flags=re.IGNORECASE)  # Remove standalone "price"
    
    # Remove "only" followed by numbers (remnants of "only ₹990")
    text = re.sub(r'\bonly\s*\d+\s*', '', text, flags=re.IGNORECASE)
    
    # Clean up extra spaces and punctuation that may result
    text = re.sub(r'\s+', ' ', text)  # Multiple spaces to single space
    text = re.sub(r'\s+([.,!?:;])', r'\1', text)  # Space before punctuation
    text = re.sub(r'([.,!?:;])\s+', r'\1 ', text)  # Space after punctuation
    text = re.sub(r'^\s+|\s+$', '', text)  # Trim
    
    return text

# Process each blog post
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process narrative field - it's a dict, need to check content field
    if 'narrative' in post and post['narrative'] and isinstance(post['narrative'], dict):
        if 'content' in post['narrative'] and post['narrative']['content']:
            post['narrative']['content'] = cleanup_price_artifacts(post['narrative']['content'])
    
    # Process TLDR field - it's a dict, need to check content field
    if 'tldr' in post and post['tldr'] and isinstance(post['tldr'], dict):
        if 'content' in post['tldr'] and post['tldr']['content']:
            post['tldr']['content'] = cleanup_price_artifacts(post['tldr']['content'])
    
    # Process FAQs - keep Q&A but clean prices from answers
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = cleanup_price_artifacts(faq['answer'])
    
    # Process authorBio if present
    if 'authorBio' in post and post['authorBio'] and isinstance(post['authorBio'], str):
        post['authorBio'] = cleanup_price_artifacts(post['authorBio'])

# Save the updated blog posts
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Final price cleanup completed on blog-posts.json")