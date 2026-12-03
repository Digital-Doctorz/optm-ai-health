#!/usr/bin/env node
// i18n AI Translation Assistant
// Adapts the "auto-translate missing keys" idea to this project's React/i18n setup.
//
// What it does:
//   1. Scans src/ for t('key.path') / t("key.path") calls.
//   2. Loads the translations dictionary (via esbuild transform of the JSX file).
//   3. Flattens nested keys to dotted paths and finds:
//        - keys used in code but absent from translations
//        - keys present but missing/empty for a language
//   4. (with --translate) calls OpenAI to translate the English value into
//      hi / bn / pa and writes a reviewable patch: scripts/i18n-patch.json
//
// Usage:
//   node scripts/i18n-ai-translate.mjs                 # dry-run report only
//   node scripts/i18n-ai-translate.mjs --translate      # translate + write patch
//   node scripts/i18n-ai-translate.mjs --limit 20       # cap number translated
//
// Env:
//   OPENAI_API_KEY  (required for --translate)
//   OPENAI_MODEL    (default: gpt-4o-mini)
//
// NOTE: AI translations of medical/clinical copy MUST be reviewed by a clinician
// before being merged into src/components/lib/translations.jsx.

import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');
const TRANS_FILE = join(ROOT, 'src', 'components', 'lib', 'translations.jsx');
const PATCH_FILE = join(ROOT, 'scripts', 'i18n-patch.json');

const args = new Set(process.argv.slice(2));
const doTranslate = args.has('--translate');
const dryRun = !doTranslate;
const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? parseInt(limitArg.split('=')[1], 10) : Infinity;

const LANGS = ['hi', 'bn', 'pa'];
const LANG_NAMES = { hi: 'Hindi', bn: 'Bengali', pa: 'Punjabi' };

// --- 1. Collect t('...') keys from src ---
function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', 'build', '.git'].includes(entry.name)) continue;
      walk(full, out);
    } else if (/\.(jsx?|tsx?)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const KEY_RE = /\bt\(\s*['"]([^'"]+)['"]/g;
const usedKeys = new Set();
for (const file of walk(SRC)) {
  const text = readFileSync(file, 'utf8');
  let m;
  while ((m = KEY_RE.exec(text)) !== null) usedKeys.add(m[1]);
}
KEY_RE.lastIndex = 0;

// --- 2. Load translations via esbuild transform ---
const tmp = mkdtempSync(join(tmpdir(), 'i18n-'));
const outMjs = join(tmp, 'translations.mjs');
try {
  execSync(`npx esbuild "${TRANS_FILE}" --format=esm --platform=node --outfile="${outMjs}"`, {
    cwd: ROOT, stdio: 'pipe',
  });
} catch (e) {
  console.error('esbuild transform failed:', e.stderr?.toString() || e.message);
  rmSync(tmp, { recursive: true, force: true });
  process.exit(1);
}
const mod = await import(pathToFileURL(outMjs).href);
const translations = mod.translations;
rmSync(tmp, { recursive: true, force: true });

// --- 3. Flatten nested keys -> dotted path -> {en,hi,bn,pa} ---
function isLeaf(v) {
  return v && typeof v === 'object' && !Array.isArray(v) &&
    ('en' in v || 'hi' in v || 'bn' in v || 'pa' in v);
}
function flatten(obj, prefix = '', acc = {}) {
  for (const [k, v] of Object.entries(obj || {})) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (isLeaf(v)) acc[path] = v;
    else if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, path, acc);
  }
  return acc;
}
const flat = flatten(translations);

// --- 4. Determine missing / incomplete entries ---
const missingKeys = []; // keys used in code but absent entirely
const incomplete = []; // keys present but missing a language value
for (const k of usedKeys) {
  if (!flat[k]) {
    missingKeys.push(k);
  } else {
    const entry = flat[k];
    const en = entry.en;
    for (const lang of LANGS) {
      const val = entry[lang];
      if (val === undefined || val === null || val === '' ) {
        incomplete.push({ key: k, lang, en });
      }
    }
  }
}

// Also detect keys that exist in translations but have empty en (data gap)
const emptyEnglish = Object.entries(flat).filter(([, v]) => !v.en).map(([k]) => k);

console.log('=== i18n audit ===');
console.log('Keys used in code:        ', usedKeys.size);
console.log('Keys in translations:     ', Object.keys(flat).length);
console.log('Completely missing keys:  ', missingKeys.length);
console.log('Incomplete (lang missing):', incomplete.length);
console.log('Empty English values:     ', emptyEnglish.length);
if (missingKeys.length) {
  console.log('\nMissing keys:');
  missingKeys.forEach((k) => console.log('  -', k));
}
if (emptyEnglish.length) {
  console.log('\nEmpty-English keys:');
  emptyEnglish.forEach((k) => console.log('  -', k));
}

if (dryRun) {
  console.log('\nDry run. Re-run with --translate to generate AI translations (OPENAI_API_KEY required).');
  process.exit(0);
}

// --- 5. Translate via OpenAI ---
const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('OPENAI_API_KEY not set. Export it and re-run with --translate.');
  process.exit(1);
}
const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

// Build a work list: (key, lang, englishText)
const work = [];
for (const k of missingKeys) {
  // no english source; skip (can't translate nothing)
}
for (const { key, lang, en } of incomplete) {
  if (en) work.push({ key, lang, en });
}
// For completely missing keys we have no English text; collect from a master?
// The project has no separate master file, so we cannot translate those here.
// Report them and skip.
if (missingKeys.length) {
  console.log('\nSkipping completely-missing keys (no English source text available). Add English entries to translations.jsx first.');
}

// Dedupe by key+lang
const seen = new Set();
const deduped = work.filter((w) => {
  const id = `${w.key}::${w.lang}`;
  if (seen.has(id)) return false;
  seen.add(id);
  return true;
}).slice(0, LIMIT);

if (deduped.length === 0) {
  console.log('Nothing to translate.');
  process.exit(0);
}

// Group by key for batched prompts
const byKey = new Map();
for (const w of deduped) {
  if (!byKey.has(w.key)) byKey.set(w.key, { en: w.en, langs: new Set() });
  byKey.get(w.key).langs.add(w.lang);
}

const patch = {};
let count = 0;
for (const [key, info] of byKey) {
  const targetLangs = [...info.langs];
  const prompt = `Translate the following English website text into ${targetLangs.map((l) => LANG_NAMES[l]).join(', ')}.
Maintain medical/business accuracy (OPTM Health Care, Gariahat, Osteoarthritis, biomarkers).
Return ONLY a JSON object mapping language code -> translated string. No extra text.

English: ${JSON.stringify(info.en)}
Languages: ${JSON.stringify(targetLangs)}`;

  console.log(`Translating ${key} -> ${targetLangs.join(',')}`);
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.2,
      }),
    });
    if (!res.ok) {
      console.error('  API error:', res.status, await res.text());
      continue;
    }
    const data = await res.json();
    const parsed = JSON.parse(data.choices[0].message.content);
    patch[key] = { en: info.en };
    for (const lang of targetLangs) {
      if (parsed[lang]) patch[key][lang] = parsed[lang];
    }
    count++;
  } catch (e) {
    console.error('  Failed:', e.message);
  }
}

writeFileSync(PATCH_FILE, JSON.stringify(patch, null, 2) + '\n', 'utf8');
console.log(`\nWrote ${Object.keys(patch).length} entries to ${relative(ROOT, PATCH_FILE)}`);
console.log('REVIEW REQUIRED: AI translations of medical copy must be checked by a clinician before merging.');
console.log('Merge manually into src/components/lib/translations.jsx (match dotted key -> nested path).');
