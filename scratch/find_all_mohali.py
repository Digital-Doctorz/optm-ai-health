import os
import re

src_dir = r"e:\work 2026\OPTM -Website\optm-ai-health\src"
mohali_re = re.compile(r"mohali", re.IGNORECASE)

matches = []

for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith(('.js', '.jsx', '.json', '.txt', '.xml', '.html')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    for line_num, line in enumerate(f, 1):
                        if mohali_re.search(line):
                            matches.append((path, line_num, line.strip()))
            except Exception as e:
                try:
                    with open(path, 'r', encoding='latin-1') as f:
                        for line_num, line in enumerate(f, 1):
                            if mohali_re.search(line):
                                matches.append((path, line_num, line.strip()))
                except Exception as e2:
                    pass

output_path = r"e:\work 2026\OPTM -Website\optm-ai-health\scratch\mohali_occurrences.txt"
with open(output_path, 'w', encoding='utf-8') as out:
    out.write(f"Found {len(matches)} occurrences of 'Mohali':\n")
    current_file = None
    for path, line_num, content in matches:
        rel_path = os.path.relpath(path, src_dir)
        if rel_path != current_file:
            out.write(f"\n--- File: {rel_path} ---\n")
            current_file = rel_path
        out.write(f"  Line {line_num}: {content}\n")

print(f"Successfully wrote {len(matches)} occurrences to scratch/mohali_occurrences.txt")
