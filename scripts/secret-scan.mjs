#!/usr/bin/env node
/**
 * Dependency-free secret scanner for the OPTM Healthcare repo.
 *
 *   node scripts/secret-scan.mjs              # tracked files + dist/  (gate)
 *   node scripts/secret-scan.mjs --history    # also walk every git object
 *   node scripts/secret-scan.mjs --verbose    # list every match, not just the first
 *
 * Exit codes
 *   0  no secrets in the files that would ship or be committed
 *   1  at least one secret-shaped string found (fix before committing)
 *
 * `--history` findings do NOT change the exit code on their own: a credential
 * already committed cannot be removed without rewriting history. They are
 * printed under "KNOWN LEAK — ROTATE" because rotation is the only real fix.
 *
 * Placeholders (e.g. `apify_api_xxxxxxxxxxxxxxxxxxxxx` in docs) are ignored.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ARGS = new Set(process.argv.slice(2));
const WITH_HISTORY = ARGS.has('--history');
const VERBOSE = ARGS.has('--verbose');

const PATTERNS = [
  ['apify token', /apify_api_[A-Za-z0-9]{15,}/g],
  ['OpenAI-style key', /\bsk-[A-Za-z0-9_-]{20,}/g],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}/g],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{30,}/g],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/g],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{10,}/g],
  ['private key block', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g],
  ['JWT', /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g],
  // 32-hex is only suspicious next to a secret-ish word; checked below.
  ['32-hex (secret context)', /\b[0-9a-f]{32}\b/g],
];

/** Matches that are documentation placeholders, not real credentials. */
const PLACEHOLDERS = [/apify_api_x{10,}/i, /\bsk-\.{3,}/, /^AIza\.{3,}/];

const isPlaceholder = (value) => PLACEHOLDERS.some((re) => re.test(value));

const SKIP_BINARY_EXT = /\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|eot|pdf|zip|gz|br|mp4|webm|mov)$/i;

function scanText(text) {
  const hits = [];
  for (const [name, re] of PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      const value = m[0];
      if (isPlaceholder(value)) continue;
      if (name === '32-hex (secret context)') {
        const ctx = text.slice(Math.max(0, m.index - 60), m.index + 40);
        if (!/key|secret|token|api|auth|pass/i.test(ctx)) continue;
      }
      hits.push({ name, value: value.length > 16 ? `${value.slice(0, 8)}…${value.slice(-4)}` : value });
      if (!VERBOSE && hits.length >= 20) return hits;
    }
  }
  return hits;
}

const results = [];

/* ── 1. tracked files (what a commit would publish) ───────────────────── */
const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\n')
  .filter(Boolean);

for (const file of tracked) {
  if (SKIP_BINARY_EXT.test(file)) continue;
  let buf;
  try {
    const st = fs.statSync(file);
    if (!st.isFile() || st.size > 5 * 1024 * 1024) continue;
    buf = fs.readFileSync(file);
  } catch {
    continue;
  }
  if (buf.includes(0)) continue; // binary
  for (const hit of scanText(buf.toString('utf8'))) results.push({ scope: 'tracked', file, ...hit });
}

/* ── 2. dist/ (what actually ships) ───────────────────────────────────── */
function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(js|mjs|cjs|html|css|json|txt|xml|map|webmanifest)$/i.test(e.name)) out.push(p);
  }
  return out;
}

for (const file of walk('dist')) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  for (const hit of scanText(text)) results.push({ scope: 'dist', file, ...hit });
}

/* ── 3. git history (optional; rotation is the fix, not deletion) ─────── */
const history = [];
if (WITH_HISTORY) {
  const listing = execFileSync('git', ['rev-list', '--objects', '--all'], {
    encoding: 'utf8',
    maxBuffer: 512 * 1024 * 1024,
  });

  const blobs = [];
  for (const line of listing.split('\n')) {
    if (!line) continue;
    const [sha, ...rest] = line.split(' ');
    blobs.push({ sha, file: rest.join(' ') || '(unnamed)' });
  }

  const input = `${blobs.map((b) => b.sha).join('\n')}\n`;
  const out = execFileSync('git', ['cat-file', '--batch'], {
    input,
    maxBuffer: 1024 * 1024 * 1024,
  });

  let pos = 0;
  let i = 0;
  while (pos < out.length && i < blobs.length) {
    const nl = out.indexOf(10, pos);
    if (nl === -1) break;
    const header = out.slice(pos, nl).toString('utf8').split(' ');
    const size = Number(header[2]);
    const body = out.slice(nl + 1, nl + 1 + size);
    pos = nl + 1 + size + 1;
    const blob = blobs[i++];
    if (!Number.isFinite(size) || header[1] !== 'blob') continue;
    if (body.includes(0)) continue;
    for (const hit of scanText(body.toString('utf8'))) {
      history.push({ file: blob.file, ...hit });
    }
  }
}

/* ── report ───────────────────────────────────────────────────────────── */
const uniq = (rows) => {
  const seen = new Map();
  for (const r of rows) {
    const key = `${r.name}|${r.value}|${r.file}`;
    if (!seen.has(key)) seen.set(key, r);
  }
  return [...seen.values()];
};

const current = uniq(results);
const past = uniq(history);

console.log('=== secret scan ===');
console.log(`tracked files: ${tracked.length} · dist files scanned · history: ${WITH_HISTORY ? 'yes' : 'no (--history)'}`);

if (current.length === 0) {
  console.log('\n✓ no secret-shaped strings in tracked files or dist/');
} else {
  console.log(`\n✗ ${current.length} finding(s) in files that would be committed or deployed:`);
  for (const r of current) console.log(`  [${r.scope}] ${r.file} — ${r.name}: ${r.value}`);
}

if (WITH_HISTORY) {
  if (past.length === 0) {
    console.log('\n✓ no secret-shaped strings in git history');
  } else {
    console.log(`\n⚠ KNOWN LEAK — ROTATE (${past.length} finding(s) in git history):`);
    for (const r of past) console.log(`  ${r.file} — ${r.name}: ${r.value}`);
    console.log('\n  Rotation is the fix. A history rewrite only hides an already-exposed key.');
  }
}

process.exitCode = current.length === 0 ? 0 : 1;
