import json

with open('src/data/blog-posts.json', 'r', encoding='utf-8') as f:
    blog_posts = json.load(f)

# Find all string fields containing price references
price_fields = set()
for i, post in enumerate(blog_posts):
    slug = post.get('slug', 'unknown')
    for key, val in post.items():
        if isinstance(val, str) and ('₹' in val or '990' in val or 'lakhs' in val.lower()):
            price_fields.add(key)
            print(f"Post {slug}: field '{key}' contains price reference")
        elif isinstance(val, list):
            for j, item in enumerate(val):
                if isinstance(item, str) and ('₹' in item or '990' in item or 'lakhs' in item.lower()):
                    price_fields.add(f"{key}[{j}]")
                    print(f"Post {slug}: field '{key}[{j}]' contains price reference")

print(f"\nFields with price references: {sorted(price_fields)}")