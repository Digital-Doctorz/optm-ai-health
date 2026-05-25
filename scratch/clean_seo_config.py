import re
import os

filepath = r"e:\work 2026\OPTM -Website\optm-ai-health\src\utils\seoConfig.js"

with open(filepath, 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
removed_count = 0

for line in lines:
    if "mohali" in line.lower():
        removed_count += 1
        continue
    new_lines.append(line)

with open(filepath, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f"Removed {removed_count} lines from seoConfig.js.")
