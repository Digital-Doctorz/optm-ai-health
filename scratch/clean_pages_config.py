import re
import os

filepath = r"e:\work 2026\OPTM -Website\optm-ai-health\src\pages.config.js"

with open(filepath, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
removed_imports = []
removed_keys = []

for line in lines:
    # Check if the line is an import of a mohali page
    if "import" in line and "mohali" in line.lower():
        removed_imports.append(line.strip())
        continue
    # Check if the line is a key mapping in PAGES of a mohali page
    if ":" in line and "mohali" in line.lower():
        removed_keys.append(line.strip())
        continue
    new_lines.append(line)

with open(filepath, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f"Removed {len(removed_imports)} imports:")
for imp in removed_imports:
    print(f" - {imp}")

print(f"Removed {len(removed_keys)} keys:")
for key in removed_keys:
    print(f" - {key}")
