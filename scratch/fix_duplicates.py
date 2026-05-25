import os
import re

directory = r"e:\work 2026\OPTM -Website\optm-ai-health\src\pages"
duplicate_pattern = re.compile(
    r'(\s*const metaDescription = document\.querySelector\(\'meta\[name="description"\]\'\);\s*'
    r'if \(metaDescription\) \{\s*'
    r'metaDescription\.setAttribute\("content",.*?\);\s*'
    r'\}\s*)', re.DOTALL)

for filename in os.listdir(directory):
    if filename.endswith(".jsx"):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        matches = duplicate_pattern.findall(content)
        if len(matches) > 1:
            print(f"Fixing {filename} (found {len(matches)} occurrences)")
            # Remove the first occurrence (which is the one we incorrectly added)
            # We'll just replace the first match with empty string
            new_content = content.replace(matches[0], '', 1)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
