import re

pages_config_path = r"e:\work 2026\OPTM -Website\optm-ai-health\src\pages.config.js"

with open(pages_config_path, 'r', encoding='utf-8') as f:
    content = f.read()

pages_block_match = re.search(r"export\s+const\s+PAGES\s+=\s+\{([^}]+)\}", content, re.DOTALL)
if pages_block_match:
    pages_content = pages_block_match.group(1)
    print(f"PAGES block length: {len(pages_content)}")
    print(f"PAGES block start: {pages_content[:200]!r}")
    
    route_matches = re.findall(r'["\']([^"\']+)["\']\s*:\s*(\w+)', pages_content)
    print(f"Found {len(route_matches)} matches in findall:")
    for r, c in route_matches[:10]:
        print(f"  Route: {r!r} -> Component: {c!r}")
else:
    print("Failed to find PAGES block!")
