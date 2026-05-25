import os
import re

base_dir = r"e:\work 2026\OPTM -Website\optm-ai-health"
pages_dir = os.path.join(base_dir, "src", "pages")
pages_config_path = os.path.join(base_dir, "src", "pages.config.js")

def get_registered_components():
    with open(pages_config_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Strip comments
    clean_content = re.sub(r'/\*.*?\*/', '', content, flags=re.DOTALL)
    clean_content = re.sub(r'//.*?\n', '\n', clean_content)
    
    # Get all imported component names and their relative paths
    imports = set()
    import_matches = re.findall(r"import\s+(\w+)\s+from\s+['\"]\.?/pages/([^'\"]+)['\"];", clean_content)
    for comp, path in import_matches:
        imports.add(path.replace('/', os.sep) + '.jsx')
        imports.add(path.replace('/', os.sep) + '.js')
        
    return imports

def get_all_page_files():
    page_files = set()
    for root, _, files in os.walk(pages_dir):
        for file in files:
            if file.endswith('.jsx') or file.endswith('.js'):
                rel_path = os.path.relpath(os.path.join(root, file), pages_dir)
                page_files.add(rel_path)
    return page_files

def main():
    registered = get_registered_components()
    actual_files = get_all_page_files()
    
    print(f"Registered in pages.config.js: {len(registered)} file variants")
    print(f"Actual files in src/pages: {len(actual_files)}")
    
    unregistered = []
    for file in actual_files:
        if file not in registered:
            # check if it's a sub-component or if it has another extension
            unregistered.append(file)
            
    if unregistered:
        print("\n[WARNING] Found files in src/pages that are not explicitly imported in pages.config.js:")
        for file in sorted(unregistered):
            print(f" - {file}")
    else:
        print("\n[OK] All files in src/pages are imported in pages.config.js!")

if __name__ == "__main__":
    main()
