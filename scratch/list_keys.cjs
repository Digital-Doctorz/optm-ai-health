const fs = require('fs');
const content = fs.readFileSync('src/components/lib/translations_fixed.jsx', 'utf8');
const js = content.replace('export const translations =', 'const translations =');
try {
    eval(js + '; console.log(Object.keys(translations))');
} catch (e) {
    console.error(e);
}
