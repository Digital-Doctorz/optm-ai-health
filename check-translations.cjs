const fs = require('fs');
const path = require('path');

const translationsPath = path.join('g:\\Personal Folder\\OPTM -Website\\optm-ai-health', 'src', 'components', 'lib', 'translations.jsx');
const translationsContent = fs.readFileSync(translationsPath, 'utf8');

const tRegex = /t\(['"]([^'"]+)['"]\)/g;

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const allKeys = new Set();
walkDir(path.join('g:\\Personal Folder\\OPTM -Website\\optm-ai-health', 'src'), (filePath) => {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
    const content = fs.readFileSync(filePath, 'utf8');
    let match;
    while ((match = tRegex.exec(content)) !== null) {
      allKeys.add(match[1]);
    }
  }
});

const missingKeys = [];
for (const key of allKeys) {
  const parts = key.split('.');
  const lastPart = parts[parts.length - 1];
  if (!translationsContent.includes(lastPart + ':') && !translationsContent.includes('"' + lastPart + '":') && !translationsContent.includes("'" + lastPart + "':")) {
    missingKeys.push(key);
  }
}

console.log(JSON.stringify(missingKeys, null, 2));
