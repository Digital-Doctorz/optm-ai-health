import re

filepath = r"e:\work 2026\OPTM -Website\optm-ai-health\src\components\MetaTagsManager.jsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove lines inside pageKeywords and ogImageMap that contain "mohali"
lines = content.split('\n')
new_lines = []
removed = []

for line in lines:
    if "mohali" in line.lower():
        removed.append(line.strip())
        continue
    new_lines.append(line)

new_content = '\n'.join(new_lines)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Removed {len(removed)} lines from MetaTagsManager.jsx:")
for r in removed:
    print(f" - {r}")
