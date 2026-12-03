/**
 * Runtime i18n verification gate.
 *
 * Loads the pre-rendered site in a real browser once per language
 * (en / hi / bn / pa), then asserts that the rendered *visible text* has:
 *   1. no raw translation keys (e.g. "footer.kneeBursitis")
 *   2. no "undefined" / "NaN" / U+FFFD replacement characters
 *   3. no cross-script text (Bengali inside a Hindi page, etc.)
 *   4. <html lang> matches the selected language
 *   5. a real <h1>
 *
 * Usage: node scripts/verify-i18n-runtime.mjs [--routes=/a,/b] [--langs=hi,bn]
 * Requires a built ./dist (run `npm run build` first).
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import express from 'express';
import puppeteer from 'puppeteer';

const require = createRequire(import.meta.url);
const parser = require('@babel/parser');

const ROOT = path.resolve(import.meta.dirname, '..');
const distDir = path.join(ROOT, 'dist');
const PORT = Number(process.env.I18N_PORT || 5299);

const DEFAULT_ROUTES = [
  '/',
  '/kolkata',
  '/delhi',
  '/panchkula',
  '/advanced-phytotherapy',
  '/sciatica-treatment',
  '/knee-osteoarthritis',
  '/cervical-spondylosis',
  '/degenerative-disc-disease',
  '/bio-musculo-index',
  '/knee-bursitis',
  '/about-us',
  '/contact-us',
];
const DEFAULT_LANGS = ['en', 'hi', 'bn', 'pa'];

const argRoutes = process.argv.find((a) => a.startsWith('--routes='));
const argLangs = process.argv.find((a) => a.startsWith('--langs='));
const ROUTES = argRoutes ? argRoutes.slice(9).split(',').filter(Boolean) : DEFAULT_ROUTES;
const LANGS = argLangs ? argLangs.slice(8).split(',').filter(Boolean) : DEFAULT_LANGS;

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('✗ dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

/* ------------------------- translation key list ------------------------- */
const source = fs.readFileSync(path.join(ROOT, 'src/components/lib/translations.jsx'), 'utf8');
const ast = parser.parse(source, { sourceType: 'module', plugins: ['jsx'] });
const translationsNode = ast.program.body.find(
  (n) => n.type === 'ExportNamedDeclaration' && n.declaration && n.declaration.type === 'VariableDeclaration'
).declaration.declarations[0].init;

const leafPaths = [];
(function collect(node, prefix) {
  if (!node || node.type !== 'ObjectExpression') return;
  for (const prop of node.properties) {
    if (prop.type !== 'ObjectProperty') continue;
    const key = prop.key.type === 'Identifier' ? prop.key.name : String(prop.key.value);
    const full = prefix ? `${prefix}.${key}` : key;
    if (prop.value.type === 'ObjectExpression') collect(prop.value, full);
    else leafPaths.push(full);
  }
})(translationsNode, '');

const keyPattern = new RegExp(
  '(?<![A-Za-z0-9_.])(?:' +
    leafPaths
      .filter((p) => p.includes('.'))
      .sort((a, b) => b.length - a.length)
      .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|') +
    ')(?![A-Za-z0-9_])'
);

/* ---------------------------- script purity ---------------------------- */
// U+0964 DANDA and U+0965 DOUBLE DANDA live inside the Devanagari block but are
// shared sentence punctuation in Bengali and Gurmukhi too, so they are excluded.
const SCRIPTS = {
  devanagari: /[\u0900-\u0963\u0966-\u097F]/g,
  bengali: /[\u0980-\u09FF]/g,
  gurmukhi: /[\u0A00-\u0A7F]/g,
};
const EXPECTED = { hi: ['devanagari'], bn: ['bengali'], pa: ['gurmukhi'] };
// The language switcher legitimately prints every language's own name.
const ALLOWED_TOKENS = ['English', 'हिंदी', 'हिन्दी', 'বাংলা', 'ਪੰਜਾਬੀ'];

const count = (re, s) => (s.match(re) || []).length;
const snippet = (s, re) => {
  const i = s.search(re);
  return i === -1 ? '' : s.slice(Math.max(0, i - 60), i + 60).replace(/\s+/g, ' ');
};

/* -------------------------------- server ------------------------------- */
const app = express();
app.use(express.static(distDir, { index: 'index.html', extensions: ['html'] }));
app.get('/{*splat}', (req, res) => res.sendFile(path.join(distDir, 'index.html')));
const server = app.listen(PORT);

/* -------------------------------- browser ------------------------------ */
const launchArgs = ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'];
async function launchBrowser() {
  const attempts = [{}, { channel: 'chrome' }, { channel: 'msedge' }];
  for (const extra of attempts) {
    try {
      return await puppeteer.launch({ headless: true, timeout: 90000, protocolTimeout: 90000, args: launchArgs, ...extra });
    } catch {
      /* try the next one */
    }
  }
  throw new Error('No usable Chromium browser found (puppeteer bundled, chrome, msedge all failed).');
}

const browser = await launchBrowser();
const issuesByPage = [];
let checked = 0;

try {
  for (const lang of LANGS) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      const url = req.url();
      const external = !url.startsWith(`http://localhost:${PORT}`) && !url.startsWith('data:');
      (external ? req.abort() : req.continue()).catch(() => {});
    });
    await page.evaluateOnNewDocument((l) => {
      try {
        window.localStorage.setItem('optm_language', l);
      } catch {
        /* storage blocked */
      }
    }, lang);

    for (const route of ROUTES) {
      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
      await new Promise((r) => setTimeout(r, 900));
      const info = await page.evaluate(() => ({
        text: document.body ? document.body.innerText : '',
        lang: document.documentElement.lang,
        h1: document.querySelector('h1') ? document.querySelector('h1').innerText : null,
      }));
      checked++;

      let text = info.text;
      for (const token of ALLOWED_TOKENS) text = text.split(token).join(' ');

      const issues = [];
      if (text.includes('\uFFFD')) issues.push('replacement-char');
      if (/\bundefined\b/.test(text)) issues.push('undefined');
      if (/\bNaN\b/.test(text)) issues.push('NaN');
      const keyMatch = text.match(keyPattern);
      if (keyMatch) issues.push(`raw-key:${keyMatch[0]}`);

      if (EXPECTED[lang]) {
        for (const [name, re] of Object.entries(SCRIPTS)) {
          if (EXPECTED[lang].includes(name)) continue;
          const n = count(re, text);
          if (n > 0) issues.push(`${name}-chars:${n}@${snippet(text, re)}`);
        }
      }
      if (info.lang !== lang) issues.push(`html-lang:${info.lang}`);
      if (!info.h1 || info.h1.trim().length < 4) issues.push('missing-h1');

      if (issues.length) issuesByPage.push({ lang, route, issues });
    }
    await page.close();
    console.log(`checked ${lang}`);
  }
} finally {
  await browser.close();
  server.close();
}

console.log('\n================ i18n runtime verification ================');
console.log(`pages checked: ${checked}`);
console.log(`pages with issues: ${issuesByPage.length}`);
for (const p of issuesByPage) console.log(`  [${p.lang}] ${p.route}: ${p.issues.join(' | ')}`);
if (!issuesByPage.length) console.log('RESULT: PASS — no raw keys, no replacement chars, no cross-script text');
process.exit(issuesByPage.length ? 1 : 0);
