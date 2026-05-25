import re
import os

filepath = r"e:\work 2026\OPTM -Website\optm-ai-health\public\sitemap.xml"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Match and remove `<url> ... </url>` blocks containing "mohali"
pattern = re.compile(r'\s*<url>\s*<loc>[^<]*mohali[^<]*</loc>.*?</url>', re.DOTALL | re.IGNORECASE)

cleaned_content, count = pattern.subn('', content)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(cleaned_content)

print(f"Removed {count} Mohali URL nodes from sitemap.xml.")
