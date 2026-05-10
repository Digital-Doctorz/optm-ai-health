const fs = require('fs');

const filePath = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';

function fix(str) {
    // Try to decode from "corrupted UTF-8"
    // The pattern c3 a0 c2 a4 means:
    // c3 a0 -> 0xE0
    // c2 a4 -> 0xA4
    // This is exactly what happens if you take UTF-8 bytes and treat them as Latin1, then save as UTF-8.
    try {
        let current = str;
        // Keep fixing while we see the tell-tale signs of double-encoding
        while (current.includes('\u00c3\u00a0')) {
            let next = Buffer.from(current, 'latin1').toString('utf8');
            if (next === current) break;
            current = next;
        }
        return current;
    } catch (e) {
        return str;
    }
}

const buffer = fs.readFileSync(filePath);
const content = buffer.toString('utf8');

const fixed = fix(content);

fs.writeFileSync(filePath, fixed, 'utf8');
console.log("Attempted to fix site-wide encoding corruption.");
