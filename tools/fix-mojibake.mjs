import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const CP1252_EXTRA = {
  0x80: 0x20AC, 0x82: 0x201A, 0x83: 0x0192, 0x84: 0x201E,
  0x85: 0x2026, 0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02C6,
  0x89: 0x2030, 0x8A: 0x0160, 0x8B: 0x2039, 0x8C: 0x0152,
  0x8E: 0x017D, 0x91: 0x2018, 0x92: 0x2019, 0x93: 0x201C,
  0x94: 0x201D, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014,
  0x98: 0x02DC, 0x99: 0x2122, 0x9A: 0x0161, 0x9B: 0x203A,
  0x9C: 0x0153, 0x9E: 0x017E, 0x9F: 0x0178,
};

function utf8AsCp1252(str) {
  const buf = Buffer.from(str, 'utf8');
  let out = '';
  for (const b of buf) {
    if (CP1252_EXTRA[b]) out += String.fromCharCode(CP1252_EXTRA[b]);
    else out += String.fromCharCode(b);
  }
  return out;
}

const originals = [
  '•', '–', '—', '‘', '’', '“', '”', '…', '×', '≥', '≤', '±', '°',
  '✓', '✔', '⚠', '⚠️', '⬆️', '→', '↑', '↓', '←', 'Δ', '₹', '·', '®',
  'If…', 'Database…', 'Loading…',
];

const emojis = [
  '💊', '🚶', '📉', '🔒', '🛎️', '💡', '🎯', '🔥', '🔋', '💪',
  '🦴', '🧹', '🧪', '🌿', '🧩', '💺', '🔄', '🚨', '🤲', '💇',
  '🌙', '🔗', '🔴', '🌤️', '🛡️', '🏆', '🔬', '📖', '🧬', '📍',
  '⚡', '🔍', '📈', '🌐', '⚠️', '⬆️', '✓', '✔', '⚠',
  '📚', '🎖️', '📐', '🧠', '❤️', '🩺', '🌅', '🩸', '🖖',
  '🙌', '🦵', '🛌', '🛡', '🤞', '🤚', '👋',
];

const HARDCODED = [
  ['â†', '←'],
  ['ï¸', ''],
  ['ðŸ¤š', '🙌'],
  ['🛣', '🛡️'],
];

const map = new Map();
for (const s of [...originals, ...emojis]) {
  const moj = utf8AsCp1252(s);
  if (moj !== s) map.set(moj, s);
}

// Sort longest first so multi-byte emoji sequences win over fragments
const pairs = [...map.entries()].sort((a, b) => b[0].length - a[0].length);

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.grok']);
const EXT = new Set(['.jsx', '.js', '.ts', '.tsx', '.json', '.md', '.txt', '.html', '.xml', '.css']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (EXT.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

const files = [
  ...walk(path.join(root, 'src')),
  ...walk(path.join(root, 'public')),
  path.join(root, 'index.html'),
].filter((f) => fs.existsSync(f));

let filesChanged = 0;
let replacements = 0;
for (const file of files) {
  let text = fs.readFileSync(file, 'utf8');
  let next = text;
  for (const [from, to] of pairs) {
    if (!from) continue;
    if (next.includes(from)) {
      const count = next.split(from).length - 1;
      next = next.split(from).join(to);
      replacements += count;
    }
  }
  for (const [from, to] of HARDCODED) {
    if (next.includes(from)) {
      const count = next.split(from).length - 1;
      next = next.split(from).join(to);
      replacements += count;
    }
  }
  if (next !== text) {
    fs.writeFileSync(file, next, 'utf8');
    filesChanged += 1;
    console.log('fixed', path.relative(root, file));
  }
}

console.log(`Done. ${filesChanged} files, ${replacements} replacements, ${pairs.length} patterns.`);
