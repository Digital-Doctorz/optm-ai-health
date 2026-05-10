const fs = require('fs');

const content = fs.readFileSync('e:/work 2026/Antigravity builds/optmhealthcare/src/components/lib/translations.jsx', 'utf8');

// Try to extract the translations object
const match = content.match(/export const translations = ({[\s\S]*});/);
if (match) {
    const translationsStr = match[1];
    // This is risky but let's try to parse it as a JS object by evaluating a subset
    // or just look for the key aiDiagnosis
    const aiDiagnosisMatch = translationsStr.match(/aiDiagnosis: {([\s\S]*?)}/g);
    console.log('Found aiDiagnosis matches:', aiDiagnosisMatch ? aiDiagnosisMatch.length : 0);
    if (aiDiagnosisMatch) {
        aiDiagnosisMatch.forEach((m, i) => {
            console.log(`Match ${i}:`, m.substring(0, 100) + '...');
        });
    }
} else {
    console.log('Could not find translations object');
}
