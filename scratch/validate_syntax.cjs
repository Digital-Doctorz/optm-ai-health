const fs = require('fs');
const content = fs.readFileSync('src/components/lib/translations_fixed.jsx', 'utf8');
try {
    // Remove "export " to make it valid JS
    const js = content.replace('export const translations =', 'const translations =');
    eval(js);
    console.log('Syntax is VALID');
} catch (e) {
    console.error('Syntax ERROR:', e.message);
    // Find line number
    const stack = e.stack;
    console.error(stack);
}
