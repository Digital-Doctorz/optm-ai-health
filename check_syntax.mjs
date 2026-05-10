import { readFileSync } from 'fs';
import { checkSyntax } from './node_modules/esbuild/lib/main.js';

// Try node's built-in syntax checker
try {
  const code = readFileSync('./src/components/lib/translations.jsx', 'utf8');
  // Just use acorn from esbuild or node
  console.log('File loaded, length:', code.length);
} catch(e) {
  console.log(e.message);
}
