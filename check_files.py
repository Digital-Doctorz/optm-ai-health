import os
from pathlib import Path

os.chdir('src/pages')

# List all files
files = list(Path('.').glob('*.jsx'))
print(f'Total files: {len(files)}')

# Count files with -delhi suffix
delhi_files = [f for f in files if 'delhi' in f.name.lower()]
print(f'\\nFiles with \\'-delhi\\' suffix: {len(delhi_files)}')
for f in sorted(delhi_files):
    print(f'  - {f.name}')

# Count files with -kolkata suffix
kolkata_files = [f for f in files if 'kolkata' in f.name.lower()]
print(f'\\nFiles with \\'-kolkata\\' suffix: {len(kolkata_files)}')

# Count files with -panchkula suffix
panchkula_files = [f for f in files if 'panchkula' in f.name.lower()]
print(f'\\nFiles with \\'-panchkula\\' suffix: {len(panchkula_files)}')