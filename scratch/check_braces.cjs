const fs = require('fs');
const content = fs.readFileSync('e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx', 'utf8');

let braces = 0;
let lineNum = 1;
for (let i = 0; i < content.length; i++) {
    if (content[i] === '{') braces++;
    if (content[i] === '}') braces--;
    if (content[i] === '\n') lineNum++;
    
    if (braces < 0) {
        console.log(`Unbalanced brace (extra closing) at line ${lineNum}`);
        break;
    }
}
console.log(`Final brace count: ${braces}`);
