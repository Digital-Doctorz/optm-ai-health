const fs = require('fs');
const content = fs.readFileSync('src/components/lib/translations_fixed.jsx', 'utf8');
const lines = content.split('\n');
lines.forEach((line, i) => {
    if (line.includes('patientStories')) {
        console.log(`${i + 1}: ${line}`);
    }
});
