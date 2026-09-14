const fs = require('fs');
const path = require('path');
const PROJECT_ROOT = process.cwd();

// 1. Check if page file exists
const filePath = path.join(PROJECT_ROOT, 'src', 'pages', 'muscle-joint-connection-osteoarthritis.jsx');
const fileExists = fs.existsSync(filePath);
console.log('1. Page file exists:', fileExists);

// 2. Check if registered in pages.config.js
const configPath = path.join(PROJECT_ROOT, 'src', 'pages.config.js');
const configContent = fs.readFileSync(configPath, 'utf8');
const registeredInConfig = configContent.includes('muscle-joint-connection-osteoarthritis');
console.log('2. Registered in pages.config.js:', registeredInConfig);

// 3. Check FAQ data
const faqPath = path.join(PROJECT_ROOT, 'src', 'seo', 'faq-data.js');
const faqContent = fs.readFileSync(faqPath, 'utf8');
const hasFaqData = faqContent.includes('/muscle-joint-connection-osteoarthritis');
console.log('3. Has FAQ data:', hasFaqData);

// 4. Check footer navigation
const layoutPath = path.join(PROJECT_ROOT, 'src', 'Layout.jsx');
const layoutContent = fs.readFileSync(layoutPath, 'utf8');
const inFooter = layoutContent.includes('Muscle-Joint Connection in OA') && 
                layoutContent.includes('/muscle-joint-connection-osteoarthritis');
console.log('4. In footer navigation:', inFooter);

// 5. Check if it would be included in sitemap (by checking if it's in pages.config)
const wouldBeInSitemap = registeredInConfig;
console.log('5. Would be in sitemap:', wouldBeInSitemap);

// Extract routes to double-check
function extractRoutesFromContent(content) {
  const match = content.match(/export\s+const\s+PAGES\s*=\s*\{([\s\S]*?)\n\}/);
  if (!match) return [];
  const body = match[1];
  const lines = body.split('\n');
  const routes = [];
  for (const line of lines) {
    const m = line.match(/^\s*\"([^\"]+)\"\s*:/);
    if (m && m[1]) {
      routes.push(m[1]);
    }
  }
  return routes;
}

const routes = extractRoutesFromContent(configContent);
function keyToPath(key) {
  if (key === 'Home') return '/';
  return `/${key}`;
}
const paths = routes.map(keyToPath);
const ourPath = '/muscle-joint-connection-osteoarthritis';
const wouldBeExtracted = paths.includes(ourPath);
console.log('6. Would be extracted correctly:', wouldBeExtracted);

console.log('\n=== SUMMARY ===');
const allChecks = [fileExists, registeredInConfig, hasFaqData, inFooter, wouldBeInSitemap, wouldBeExtracted];
const passed = allChecks.filter(Boolean).length;
const total = allChecks.length;
console.log(`Passed: ${passed}/${total} checks`);
if (passed === total) {
  console.log('✓ ALL CHECKS PASSED - Implementation is complete and correct!');
} else {
  console.log('✗ SOME CHECKS FAILED - Review implementation');
  const checkNames = [
    'Page file exists',
    'Registered in pages.config.js', 
    'Has FAQ data',
    'In footer navigation',
    'Would be in sitemap',
    'Would be extracted correctly'
  ];
  allChecks.forEach((result, i) => {
    console.log(`${result ? '✓' : '✗'} ${checkNames[i]}`);
  });
}