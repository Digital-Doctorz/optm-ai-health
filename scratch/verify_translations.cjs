const fs = require('fs');
const path = require('path');

const translationsFile = 'src/components/lib/translations.jsx';
const languages = ['en', 'hi', 'bn', 'pa'];

console.log(`Verifying ${translationsFile}...`);

if (!fs.existsSync(translationsFile)) {
  console.error(`Error: ${translationsFile} not found.`);
  process.exit(1);
}

const content = fs.readFileSync(translationsFile, 'utf8');

// Basic syntax check
try {
  // Remove "export " and change const to var to allow capturing
  const js = content.replace('export const translations =', 'var tempTranslations =');
  
  eval(js);
  const translations = tempTranslations;
  
  if (!translations) {
    throw new Error('Translations object not found after evaluation.');
  }

  console.log('✅ Syntax is VALID');

  let missingKeysCount = 0;
  let totalKeysCount = 0;

  function checkObject(obj, path = '') {
    for (const key in obj) {
      const currentPath = path ? `${path}.${key}` : key;
      const value = obj[key];

      // If it's a leaf node (contains language keys)
      if (typeof value === 'object' && value !== null && (value.en || value.hi || value.bn || value.pa)) {
        totalKeysCount++;
        const missingLangs = languages.filter(lang => !value[lang]);
        if (missingLangs.length > 0) {
          console.warn(`⚠️  Missing languages for [${currentPath}]: ${missingLangs.join(', ')}`);
          missingKeysCount++;
        }
      } else if (typeof value === 'object' && value !== null) {
        // Recurse
        checkObject(value, currentPath);
      }
    }
  }

  checkObject(translations);

  console.log(`\nVerification Summary:`);
  console.log(`Total Keys Checked: ${totalKeysCount}`);
  if (missingKeysCount === 0) {
    console.log('✅ All keys have full language coverage (en, hi, bn, pa).');
  } else {
    console.log(`❌ Found ${missingKeysCount} keys with missing translations.`);
  }

} catch (e) {
  console.error('❌ Syntax ERROR:', e.message);
  console.error(e.stack);
  process.exit(1);
}
