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
const validPaths = new Set();
htmlFiles.forEach(file => {
    let route = file.replace(distDir, '').replace(/\\/g, '/').replace(/\/index\.html$/, '');
    if (route === '' || route === '/index.html') route = '/';
    validPaths.add(route);
});
validPaths.add('/');
validPaths.add('/sitemap.xml');
validPaths.add('/sitemap-index.xml');
validPaths.add('/robots.txt');
console.log('Valid paths count:', validPaths.size);
console.log('First 20:', Array.from(validPaths).sort().slice(0,20));
// Check if treatments is in set
console.log('Has /treatments?', validPaths.has('/treatments'));
console.log('Has /about-us?', validPaths.has('/about-us'));
console.log('Has /manifest.json?', validPaths.has('/manifest.json'));