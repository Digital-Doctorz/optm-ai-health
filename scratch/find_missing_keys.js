import fs from 'fs';
import path from 'path';

const translationsFile = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';
const pagesDir = 'e:/work 2026/Antigravity builds/optmhealthcare/src/pages';

// Mock the translations object to check keys
const translationsContent = fs.readFileSync(translationsFile, 'utf8');
// Use a regex to extract keys from the translations object
// This is a bit tricky since it's a JS object, but we can try to find keys by looking for colons
const existingKeys = new Set();
const keyMatches = translationsContent.matchAll(/([a-zA-Z0-9]+):\s*{/g);
for (const match of keyMatches) {
  existingKeys.add(match[1]);
}

// Also check nested keys like 'frozenShoulder.overviewTitle'
// For this we need to actually parse the object or do a more sophisticated search
// Let's try to just find all strings used as keys in translations.jsx
const allTranslationStrings = translationsContent.match(/['"][a-zA-Z0-9.]+['"]/g) || [];
allTranslationStrings.forEach(s => existingKeys.add(s.replace(/['"]/g, '')));

const missingKeys = new Map();

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath);
    } else if (file.endsWith('.jsx')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const tMatches = content.matchAll(/t\(['"]([^'"]+)['"]\)/g);
      for (const match of tMatches) {
        const key = match[1];
        // Check if key exists. Key might be nested 'a.b'
        const parts = key.split('.');
        let current = existingKeys; 
        // This simple check might not work for nested objects if I only have a flat set
        // Let's just check if the key string exists as a property name or a full string in the file
        if (!translationsContent.includes(parts[0] + ':') && !translationsContent.includes("'" + parts[0] + "'") && !translationsContent.includes('"' + parts[0] + '"')) {
           if (!missingKeys.has(key)) {
             missingKeys.set(key, []);
           }
           missingKeys.get(key).push(file);
        }
      }
    }
  }
}

scanDir(pagesDir);

console.log('--- MISSING TRANSLATION KEYS ---');
missingKeys.forEach((files, key) => {
  console.log(`${key} (found in: ${files.join(', ')})`);
});
