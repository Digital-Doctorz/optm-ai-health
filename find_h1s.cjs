const fs = require('fs');
const path = require('path');

function findH1s(dir) {
  let results = [];
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      results = results.concat(findH1s(fullPath));
    } else if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.tsx') || file.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const matches = content.match(/<(?:[A-Za-z0-9_.]+\.)?h1\b[^>]*>/gi);
      if (matches) {
        results.push({ file: fullPath, count: matches.length });
      } else {
        results.push({ file: fullPath, count: 0 });
      }
    }
  }
  return results;
}

const res = findH1s('./src');
console.log("Files with multiple h1s:");
res.filter(r => r.count > 1).forEach(r => console.log(`${r.file}: ${r.count}`));
console.log("\nFiles with exactly 1 h1:");
res.filter(r => r.count === 1).forEach(r => console.log(`${r.file}: ${r.count}`));
