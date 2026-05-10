const fs = require('fs');
const path = require('path');

const translationsPath = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';
const srcPath = 'e:/work 2026/Antigravity builds/optmhealthcare/src';

// 1. Get all keys defined in translations.jsx
function getKeys(obj, prefix = '') {
    let keys = [];
    for (let key in obj) {
        if (typeof obj[key] === 'object' && !obj[key].en && !Array.isArray(obj[key])) {
            keys = keys.concat(getKeys(obj[key], prefix + key + '.'));
        } else {
            keys.push(prefix + key);
        }
    }
    return keys;
}

// Since we can't easily parse the file as JS, let's use regex to find all t('key') calls
const usedKeys = new Set();
function findKeysInFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const regex = /t\(['"]([^'"]+)['"]\)/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        usedKeys.add(match[1]);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            walkDir(filePath);
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
            findKeysInFile(filePath);
        }
    }
}

walkDir(srcPath);

// Now we need to find what's missing in translations.jsx
const translationsContent = fs.readFileSync(translationsPath, 'utf8');

const missingKeys = [];
for (const key of usedKeys) {
    // Simple check: is the key mentioned in translations.jsx?
    // For nested keys like 'aiDiagnosis.stat1Value', we look for the last part or the whole thing
    if (!translationsContent.includes(key.split('.').pop() + ':')) {
        missingKeys.push(key);
    }
}

console.log('Total unique keys used:', usedKeys.size);
console.log('Potentially missing keys:', missingKeys);

// Specifically check aiDiagnosis keys
const aiDiagnosisKeys = Array.from(usedKeys).filter(k => k.startsWith('aiDiagnosis.'));
console.log('Used aiDiagnosis keys:', aiDiagnosisKeys);
