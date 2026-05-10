const fs = require('fs');

const filePath = 'e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx';

// Read the file as a buffer
const buffer = fs.readFileSync(filePath);

// Try to decode it. If it was double-encoded or read wrong, we might need to fix it.
// The output showed 'à¤', which means the UTF-8 bytes 0xE0 0xA4 were interpreted as individual characters.

// Let's try to fix the common corruption pattern:
// UTF-8 bytes -> interpreted as Latin1 -> written out as UTF-8
function fixCorruption(str) {
    try {
        // This is a trick to reverse the "interpreted as Latin1" step
        return Buffer.from(str, 'latin1').toString('utf8');
    } catch (e) {
        return str;
    }
}

// However, if the file on disk IS already corrupted (i.e. the literal bytes for 'à¤' are there),
// we need to find all strings and fix them.

// Better: let's just use the `translations.jsx` content I see in the previous steps and rewrite it if I can.
// But the file is 700 lines.

// I'll try to use a more robust way to fix the file.
const content = buffer.toString('utf8');

// If the content contains 'à¤', it's corrupted.
if (content.includes('à¤')) {
    console.log('Detected corruption. Attempting fix...');
    
    // We want to find the parts that are corrupted.
    // Usually, it's the values in the translation objects.
    
    // A simple way to fix "double UTF-8" encoding:
    // str -> buffer (latin1) -> str (utf8)
    const fixedContent = Buffer.from(content, 'latin1').toString('utf8');
    
    // Check if it looks better
    if (fixedContent.includes('डॉ. अपूर्ब')) {
        console.log('Fix successful! Writing back...');
        fs.writeFileSync(filePath, fixedContent);
    } else {
        console.log('Fix failed or not enough confidence.');
        // Let's see what it produced
        console.log('Snippet:', fixedContent.substring(0, 500));
    }
} else {
    console.log('No corruption detected with this pattern.');
}
