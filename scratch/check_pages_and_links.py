import os
import re

# Paths
base_dir = r"g:\Personal Folder\OPTM -Website\optm-ai-health"
pages_dir = os.path.join(base_dir, "src", "pages")
pages_config_path = os.path.join(base_dir, "src", "pages.config.js")
layout_path = os.path.join(base_dir, "src", "Layout.jsx")
sitemap_path = os.path.join(base_dir, "src", "pages", "sitemap.jsx")

def get_registered_routes():
    """Parse pages.config.js to get all registered routes and their corresponding component names and file paths."""
    routes = {}
    with open(pages_config_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Strip multi-line comments (/* ... */) and single-line comments (// ...)
    clean_content = re.sub(r'/\*.*?\*/', '', content, flags=re.DOTALL)
    clean_content = re.sub(r'//.*?\n', '\n', clean_content)
    
    # Parse imports from clean content
    imports_map = {}
    # Match standard imports
    import_matches = re.findall(r"import\s+(\w+)\s+from\s+['\"]\.?/pages/([^'\"]+)['\"];", clean_content)
    for comp, path in import_matches:
        imports_map[comp] = path
    # Match lazy imports
    lazy_matches = re.findall(r"const\s+(\w+)\s*=\s*(?:React\.)?lazy\(\s*\(\)\s*=>\s*import\(['\"']\./pages/([^'\"]+)['\"']\)\);", clean_content)
    for comp, path in lazy_matches:
        imports_map[comp] = path
    
    # Parse PAGES object block from clean content
    pages_block_match = re.search(r"export\s+const\s+PAGES\s+=\s+\{([^}]+)\}", clean_content, re.DOTALL)
    if pages_block_match:
        pages_content = pages_block_match.group(1)
        # Match "route": ComponentName,
        route_matches = re.findall(r'["\']([^"\']+)["\']\s*:\s*(\w+)', pages_content)
        for route, comp in route_matches:
            if comp in imports_map:
                routes[route] = {
                    "component": comp,
                    "file_rel_path": imports_map[comp],
                    "abs_path": os.path.join(pages_dir, imports_map[comp] + ".jsx")
                }
            else:
                routes[route] = {
                    "component": comp,
                    "file_rel_path": route,
                    "abs_path": os.path.join(pages_dir, route + ".jsx")
                }
    return routes

def check_files_exist(routes):
    """Verify that all registered route files actually exist on disk."""
    missing_files = []
    for route, info in routes.items():
        # Check standard .jsx
        jsx_path = os.path.join(pages_dir, info["file_rel_path"] + ".jsx")
        js_path = os.path.join(pages_dir, info["file_rel_path"] + ".js")
        
        if os.path.exists(jsx_path):
            routes[route]["abs_path"] = jsx_path
        elif os.path.exists(js_path):
            routes[route]["abs_path"] = js_path
        else:
            missing_files.append((route, jsx_path))
    return missing_files

def find_extracted_links(filepath):
    """Extract all <Link to="..."> or href="..." from a React file."""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    links = set()
    # Find to="..." links
    to_links = re.findall(r'to=["\']([^"\']+)["\']', content)
    for link in to_links:
        links.add(link)
    
    # Find href="..." links (only absolute local links starting with /)
    href_links = re.findall(r'href=["\'](/[^"\']+)["\']', content)
    for link in href_links:
        links.add(link)
        
    return links

def audit_links(links, routes):
    """Check if all links point to a registered route, or if they are broken."""
    broken_links = []
    valid_prefixes = ["#", "tel:", "mailto:", "http:", "https:"]
    
    for link in links:
        # Ignore external links, dynamic links, parameters
        if any(link.startswith(p) for p in valid_prefixes):
            continue
        if ":" in link or "${" in link:
            continue
        
        route_name = link.lstrip("/")
        if not route_name:
            # Home page / is valid
            continue
            
        # Ignore blog parameters or dynamic parameters like blog-post
        if route_name.startswith("blog/") or route_name == "blog-post" or route_name.endswith(".xml"):
            continue
            
        if route_name not in routes:
            broken_links.append(link)
            
    return broken_links

def audit_empty_contents(routes):
    """Check if any page file is empty, or contains only short placeholders/scaffolds."""
    empty_pages = []
    for route, info in routes.items():
        if os.path.exists(info["abs_path"]):
            with open(info["abs_path"], 'r', encoding='utf-8') as f:
                content = f.read().strip()
            
            # If the file size is less than 300 characters, it is likely a placeholder
            if len(content) < 300:
                empty_pages.append((route, info["abs_path"], "File too small (<300 chars)"))
            else:
                # Remove matches of placeholder attributes like placeholder="..." or placeholder='...' or placeholder={...}
                clean_text = re.sub(r'placeholder\s*=\s*(?:["\'][^"\']*["\']|\{[^}]*\})', '', content, flags=re.IGNORECASE)
                # Remove Tailwind placeholder pseudo-classes (e.g. placeholder:text-gray-400)
                clean_text = re.sub(r'placeholder:[a-zA-Z0-9/\-]+', '', clean_text, flags=re.IGNORECASE)
                if "TODO" in clean_text or "placeholder" in clean_text.lower():
                    empty_pages.append((route, info["abs_path"], "Contains TODO/placeholder"))
    return empty_pages

def main():
    print("=== STARTING OPTM HEALTHCARE ROUTE & LINK AUDIT ===")
    routes = get_registered_routes()
    print(f"Loaded {len(routes)} routes from pages.config.js.")
    
    # 1. Check for missing files
    missing_files = check_files_exist(routes)
    if missing_files:
        print(f"\n[ERROR] Found {len(missing_files)} registered routes missing actual page files:")
        for route, path in missing_files:
            print(f" - Route: /{route} -> Expected File: {path}")
    else:
        print("\n[OK] All registered routes have valid page files on disk.")
        
    # 2. Audit links in Layout.jsx (Footer)
    layout_links = find_extracted_links(layout_path)
    broken_layout_links = audit_links(layout_links, routes)
    if broken_layout_links:
        print(f"\n[ERROR] Found {len(broken_layout_links)} broken links in Layout.jsx (Footer/Navbar):")
        for link in broken_layout_links:
            print(f" - {link}")
    else:
        print("\n[OK] All links in Layout.jsx are valid routes!")

    # 3. Audit links in sitemap.jsx
    sitemap_links = find_extracted_links(sitemap_path)
    broken_sitemap_links = audit_links(sitemap_links, routes)
    if broken_sitemap_links:
        print(f"\n[ERROR] Found {len(broken_sitemap_links)} broken links in sitemap.jsx:")
        for link in broken_sitemap_links:
            print(f" - {link}")
    else:
        print("\n[OK] All links in sitemap.jsx are valid routes!")

    # 4. Audit empty or placeholder contents
    placeholder_pages = audit_empty_contents(routes)
    if placeholder_pages:
        print(f"\n[WARNING] Found {len(placeholder_pages)} pages that might be empty or placeholders:")
        for route, path, reason in placeholder_pages:
            print(f" - Route: /{route} -> File: {path} ({reason})")
    else:
        print("\n[OK] No empty or placeholder pages found!")

if __name__ == "__main__":
    main()
