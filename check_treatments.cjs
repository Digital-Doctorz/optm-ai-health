const fs = require('fs');
const path = require('path');
const filePath = path.join('G:/', 'Personal Folder', 'OPTM -Website', 'optm-ai-health', 'src', 'pages.config.js');
const content = fs.readFileSync(filePath, 'utf8');
// Find lines containing treatments
const lines = content.split('\n');
const treatmentLines = lines.filter(line => line.includes('treatments'));
console.log(`Found ${treatmentLines.length} lines with treatments:`);
treatmentLines.forEach((line, idx) => {
  console.log(`${idx+1}: ${line.trim()}`);
});
// Also check for /treatments route
const routeMatch = content.match(/\/treatments['"]/g);
console.log(`Route matches for /treatments: ${routeMatch ? routeMatch.length : 0}`);
if (routeMatch) {
  routeMatch.forEach((m, i) => console.log(`  ${i+1}: ${m}`));
}