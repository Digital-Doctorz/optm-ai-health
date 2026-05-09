const fs = require('fs');
const path = require('path');

const translationsPath = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';
const srcDir = 'e:/work 2026/Antigravity builds/optmhealthcare/src';

function getTranslationKeys(content) {
    const keys = new Set();
    // This is a crude regex to find keys in the translations object
    // It looks for things like "key: {" or "key: {"
    const keyRegex = /([a-zA-Z0-9]+):\s*{/g;
    let match;
    while ((match = keyRegex.exec(content)) !== null) {
        keys.add(match[1]);
    }
    return keys;
}

function findUsedKeys(dir, keys = new Set()) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.git' && file !== 'lib') {
                findUsedKeys(fullPath, keys);
            }
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            const tRegex = /t\(['"]([^'"]+)['"]\)/g;
            let match;
            while ((match = tRegex.exec(content)) !== null) {
                keys.add(match[1]);
            }
        }
    }
    return keys;
}

const translationsContent = fs.readFileSync(translationsPath, 'utf8');
const definedKeys = getTranslationKeys(translationsContent);
const usedKeys = findUsedKeys(srcDir);

const missingKeys = [];
for (const usedKey of usedKeys) {
    const parts = usedKey.split('.');
    let current = definedKeys;
    
    // Check if the full path exists or at least the last part is defined as a key
    // This is a bit simplified because definedKeys is just a flat set of all keys
    if (!definedKeys.has(parts[parts.length - 1])) {
        missingKeys.push(usedKey);
    }
}

console.log('Missing Keys:', JSON.stringify(missingKeys, null, 2));

// Also find common placeholders
const placeholders = ['lorem', 'placeholder', 'tbd', 'coming soon', 'replace me'];
const foundPlaceholders = [];

function findPlaceholders(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
             if (file !== 'node_modules' && file !== '.git' && file !== 'lib') {
                findPlaceholders(fullPath);
            }
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            const lowerContent = content.toLowerCase();
            for (const p of placeholders) {
                if (lowerContent.includes(p)) {
                    foundPlaceholders.push({ file: fullPath, placeholder: p });
                }
            }
        }
    }
}

findPlaceholders(srcDir);
console.log('Found Placeholders:', JSON.stringify(foundPlaceholders, null, 2));
