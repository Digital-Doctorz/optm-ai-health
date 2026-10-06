const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const htmlFiles = [];

function walk(dir) {
    if (!fs.existsSync(dir)) return;
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walk(fullPath);
        } else if (file.endsWith('.html')) {
            htmlFiles.push(fullPath);
        }
    });
}
walk(distDir);

// Build list of valid paths
const validPaths = new Set();
htmlFiles.forEach(file => {
    // Get relative path from distDir
    let relative = path.relative(distDir, file).replace(/\\/g, '/');
    // Remove .html extension and add leading slash
    if (relative === 'index.html') {
        validPaths.add('/');
    } else if (relative.endsWith('.html')) {
        const route = '/' + relative.slice(0, -5);
        validPaths.add(route);
    } else {
        // Should not happen for .html files
        validPaths.add('/' + relative);
    }
});

// Add some known valid paths that might not be HTML files (e.g., sitemap)
validPaths.add('/sitemap.xml');
validPaths.add('/sitemap-index.xml');
validPaths.add('/robots.txt');
validPaths.add('/manifest.json');

console.log(`Found ${validPaths.size} valid routes.`);

const brokenLinks = new Map();

htmlFiles.forEach(file => {
    const html = fs.readFileSync(file, 'utf8');
    // Find all href attributes
    const matches = html.matchAll(/href=[\"'](\\/[^\"']*)[\"']/g);
    for (const match of matches) {
        let link = match[1];
        // Strip hash and query
        link = link.split('#')[0].split('?')[0];
        // Remove trailing slash if present and not root
        if (link.length > 1 && link.endsWith('/')) {
            link = link.slice(0, -1);
        }
        // Skip assets
        if (link.startsWith('/assets/')) continue;
        if (!validPaths.has(link)) {
            if (!brokenLinks.has(file)) {
                brokenLinks.set(file, new Set());
            }
            brokenLinks.get(file).add(link);
        }
    }
});

let totalBroken = 0;
for (const [file, links] of brokenLinks) {
    console.log(`Broken links in ${path.relative(distDir, file)}:`);
    for (const link of links) {
        console.log(`  -> ${link}`);
        totalBroken++;
    }
}
console.log(`Total broken links found: ${totalBroken}`);