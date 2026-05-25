import re

pages_config_path = r"e:\work 2026\OPTM -Website\optm-ai-health\src\pages.config.js"

with open(pages_config_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("Testing first 15 non-comment lines:")
count = 0
for line in lines:
    line = line.strip()
    if line.startswith('*') or line.startswith('//') or line.startswith('/*') or not line:
        continue
    
    # Let's print the line and whether it matches the regex
    regex = r"import\s+(\w+)\s+from\s+['\"]\.?/pages/([^'\"]+)['\"];"
    match = re.match(regex, line)
    print(f"Line: {line!r} -> Match: {match is not None}")
    
    # Try a looser regex
    loose_regex = r"import\s+(\w+)\s+from\s+['\"](.*?)['\"]"
    loose_match = re.match(loose_regex, line)
    if loose_match:
        print(f"  Loose Match: {loose_match.group(1)!r} from {loose_match.group(2)!r}")
        
    count += 1
    if count >= 15:
        break
