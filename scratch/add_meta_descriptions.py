import os
import re

directory = r"e:\work 2026\OPTM -Website\optm-ai-health\src\pages"

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Look for document.title = ...
    # but only if it's not already followed by metaDescription
    
    # We will split by lines and look for document.title
    lines = content.split('\n')
    new_lines = []
    i = 0
    modified = False
    while i < len(lines):
        line = lines[i]
        new_lines.append(line)
        
        title_match = re.search(r'^\s*document\.title\s*=\s*(.+?);', line)
        if title_match:
            # Check if next line contains metaDescription
            if i + 1 < len(lines) and 'metaDescription' in lines[i+1]:
                i += 1
                continue
            
            # We found a title without meta description
            title_expr = title_match.group(1)
            # Indent to match document.title
            indent = line[:len(line) - len(line.lstrip())]
            
            meta_code = [
                f"{indent}const metaDescription = document.querySelector('meta[name=\"description\"]');",
                f"{indent}if (metaDescription) {{",
                f"{indent}  metaDescription.setAttribute(\"content\", {title_expr});",
                f"{indent}}}"
            ]
            new_lines.extend(meta_code)
            modified = True
        i += 1

    if modified:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write('\n'.join(new_lines))
        print(f"Updated {os.path.basename(filepath)}")

for filename in os.listdir(directory):
    if filename.endswith(".jsx"):
        process_file(os.path.join(directory, filename))

print("Meta descriptions added successfully.")
