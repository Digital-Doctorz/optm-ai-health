
import sys

filepath = 'src/components/lib/translations.jsx'
try:
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    # Keep lines 1 to 997 (index 0 to 996)
    # Line 997 is '  }'
    new_lines = lines[:997]
    
    # Check if the last line has a comma, if so, maybe remove it or just add };
    if not new_lines[-1].strip().endswith('}'):
         print(f"Warning: Line 997 is {new_lines[-1]}")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.writelines(new_lines)
        f.write('};\n')
    print("Successfully fixed translations.jsx")
except Exception as e:
    print(f"Error: {e}")
