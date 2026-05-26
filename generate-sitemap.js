import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pagesConfigPath = path.resolve(__dirname, 'src', 'pages.config.js');
const pagesConfigContent = fs.readFileSync(pagesConfigPath, 'utf8');

const pagesMatch = pagesConfigContent.match(/export const PAGES = \{([\s\S]*?)\}/);
const routes = ['/']; 
if (pagesMatch && pagesMatch[1]) {
  const lines = pagesMatch[1].split('\n');
  for (const line of lines) {
    const match = line.match(/"([^"]+)":/);
    if (match && match[1]) {
      const route = match[1];
      if (route !== 'Home') { 
        routes.push(`/${route}`);
      }
    }
  }
}

const baseUrl = 'https://www.optmhealthcare.com'; 

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${route === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('')}
</urlset>
`;

fs.writeFileSync(path.resolve(__dirname, 'public', 'sitemap.xml'), sitemap);
console.log('Sitemap generated successfully in public/sitemap.xml with ' + routes.length + ' routes!');
