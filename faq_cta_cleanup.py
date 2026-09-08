import json
import re

# Load blog posts
with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

print(f"Processing {len(blog_posts)} blog posts for final FAQ/CTA price cleanup...")

def final_faq_cta_cleanup(text):
    if not isinstance(text, str) or not text:
        return text
    
    # Remove ₹990 references in FAQ answers and CTA labels specifically
    text = re.sub(r'₹\s*990(?=\s*(?:assessment|test|diagnosis|consultation|initial|including))', '', text)
    text = re.sub(r'(?:Book|Call|Get)\s+(?:an?\s+)?(?:initial\s+)?(?:assessment|test|diagnosis|consultation)\s+—?\s*₹\s*990', '', text, flags=re.IGNORECASE)
    text = re.sub(r'(?:initial\s+)?(?:assessment|test|diagnosis|consultation)\s+—?\s*₹\s*990(?=\s*including|\s*[\.!]|$)', '', text, flags=re.IGNORECASE)
    
    # Clean up any dangling punctuation or artifacts
    text = re.sub(r'\s+([.,!?:])', r'\1', text)
    text = re.sub(r'([.,!?:])\s+', r'\1 ', text)
    text = re.sub(r'^\s+|\s+$', '', text)
    text = re.sub(r'\(\s*\)', '', text)
    
    return text

# Process each blog post
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    print(f"Processing {i+1}/{len(blog_posts)}: {slug}")
    
    # Process FAQs specifically
    if 'faqs' in post and post['faqs']:
        for faq in post['faqs']:
            if 'answer' in faq and faq['answer'] and isinstance(faq['answer'], str):
                faq['answer'] = final_faq_cta_cleanup(faq['answer'])
            if 'question' in faq and faq['question'] and isinstance(faq['question'], str):
                faq['question'] = final_faq_cta_cleanup(faq['question'])
    
    # Also process any CTA-like fields
    cta_fields = ['ctaLabel', 'buttonText', 'assessmentLabel', 'consultationLabel']
    for field in cta_fields:
        if field in post and post[field] and isinstance(post[field], str):
            post[field] = final_faq_cta_cleanup(post[field])

# Save
with open('src/data/blog-posts.json', 'w', encoding='utf-8') as f:
    json.dump(blog_posts, f, ensure_ascii=False, indent=2)

print("Done. Final FAQ/CTA price cleanup completed.")