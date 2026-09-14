import fs from 'fs';
const t = fs.readFileSync('src/components/lib/translations.jsx', 'utf8').split(/\n/);
for (let i = 0; i < t.length - 1; i++) {
  const a = t[i];
  const b = t[i + 1];
  if (/en:\s+["']/.test(a) && !/,\s*$/.test(a.trim()) && /^\s*hi:/.test(b)) {
    console.log((i + 1) + ': ' + a.trim().slice(0, 120));
  }
}
console.log('done');
