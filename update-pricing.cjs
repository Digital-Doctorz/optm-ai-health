const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.json')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('g:/Personal Folder/OPTM -Website/optm-ai-health/src');
let updatedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    const listRegex = /(<h3[^>]*>Initial Assessment — ₹990<\/h3>\s*<ul[^>]*>)([\s\S]*?)(<\/ul>)/g;
    content = content.replace(listRegex, (match, p1, p2, p3) => {
        let spanMatch = p2.match(/<span[^>]*>✓<\/span>/);
        let spanStr = spanMatch ? spanMatch[0] : '<span className="text-green-600 mr-2">✓</span>';
        let checkIconMatch = p2.match(/<CheckCircle[^>]*\/>/);
        if (checkIconMatch) {
            spanStr = checkIconMatch[0];
        }
        return p1 + '\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Checkup</li>\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Diagnosis</li>\n                  <li className="flex items-start">' + spanStr + ' Consultation</li>\n                  <li className="flex items-start">' + spanStr + ' Registration Fees</li>\n                ' + p3;
    });

    const listRegex2 = /(<h3[^>]*>AI Diagnosis — ₹990<\/h3>\s*<ul[^>]*>)([\s\S]*?)(<\/ul>)/g;
    content = content.replace(listRegex2, (match, p1, p2, p3) => {
        let spanMatch = p2.match(/<span[^>]*>✓<\/span>/);
        let spanStr = spanMatch ? spanMatch[0] : '<span className="text-green-600 mr-2">✓</span>';
        let checkIconMatch = p2.match(/<CheckCircle[^>]*\/>/);
        if (checkIconMatch) {
            spanStr = checkIconMatch[0];
        }
        return p1 + '\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Checkup</li>\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Diagnosis</li>\n                  <li className="flex items-start">' + spanStr + ' Consultation</li>\n                  <li className="flex items-start">' + spanStr + ' Registration Fees</li>\n                ' + p3;
    });

    content = content.replace(
        /\{ value: '₹990', label: 'Initial Assessment', sub: '[^']*' \}/g, 
        `{ value: '₹990', label: 'Initial Assessment', sub: 'Includes checkup, diagnosis, consultation & registration' }`
    );

    content = content.replace(
        /"The initial assessment includes: \(1\) a full 60\+ biomarker blood panel[^"]+"/g,
        `"The initial assessment includes a Head to Toe Checkup, Head to Toe Diagnosis, Consultation, and Registration Fees."`
    );
    
    content = content.replace(
        /\(includes 60\+ biomarker tests, AI diagnostics, expert consultation\)/g,
        "(includes Head to Toe Checkup, Head to Toe Diagnosis, Consultation, and Registration Fees)"
    );

    content = content.replace(
        /includes 60\+ blood biomarker tests, AI diagnostics, an expert consultation, and a written treatment plan/g,
        "includes a Head to Toe Checkup, Head to Toe Diagnosis, Consultation, and Registration Fees"
    );

    // Some SEO text updates
    content = content.replace(
        /includes full biomarker panel/g,
        "includes checkup, diagnosis, consultation & registration"
    );
    
    // Check if there's any other "Initial Assessment" lists we missed
    const listRegex3 = /(<h3[^>]*>Initial Assessment[^<]*<\/h3>\s*<ul[^>]*>)([\s\S]*?)(<\/ul>)/g;
    content = content.replace(listRegex3, (match, p1, p2, p3) => {
        // If it's already updated, skip
        if (p2.includes('Head to Toe Checkup')) return match;
        
        let spanMatch = p2.match(/<span[^>]*>✓<\/span>/);
        let spanStr = spanMatch ? spanMatch[0] : '<span className="text-green-600 mr-2">✓</span>';
        let checkIconMatch = p2.match(/<CheckCircle[^>]*\/>/);
        if (checkIconMatch) {
            spanStr = checkIconMatch[0];
        }
        return p1 + '\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Checkup</li>\n                  <li className="flex items-start">' + spanStr + ' Head to Toe Diagnosis</li>\n                  <li className="flex items-start">' + spanStr + ' Consultation</li>\n                  <li className="flex items-start">' + spanStr + ' Registration Fees</li>\n                ' + p3;
    });

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated: ' + file);
        updatedCount++;
    }
});
console.log('Total files updated: ' + updatedCount);
