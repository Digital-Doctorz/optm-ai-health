const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) files.push(p);
  }
})('dist');

const EXCLUDE = new Set(['dist\\404.html', 'dist/404.html']);
let ok = 0, bad = [], skipped = 0;

for (const p of files) {
  if (EXCLUDE.has(p)) { console.log('SKIP (error page, no global footer):', p); continue; }
  const html = fs.readFileSync(p, 'utf8');
  const $ = cheerio.load(html);

  // Standalone static pages served from public/ (e.g. /franchise) are not
  // part of the React shell, so they carry no shared EEAT section/footer.
  if ($('[id="root"]').length === 0) {
    console.log('SKIP (standalone static page, no app shell):', p);
    skipped++;
    continue;
  }

  // 1) Exactly one Clinical Evidence section
  const headings = $('#clinical-evidence-heading').length;
  if (headings !== 1) bad.push(`${p}: #clinical-evidence-heading count=${headings}`);

  // 2) It must be positioned immediately above the global footer (<footer role="contentinfo">)
  const eeat = $('#clinical-evidence-heading').first().closest('section');
  const footer = $('footer[role="contentinfo"]').first();
  const order = eeat.length && footer.length ? (eeat[0].sourceCodeLocation ? null : null) : null;
  // cheerio: check document order by comparing indices
  if (eeat.length && footer.length) {
    let eeatIdx = -1, footerIdx = -1;
    const all = $('*').toArray();
    const eeatEl = eeat[0], footerEl = footer[0];
    for (let i = 0; i < all.length; i++) {
      if (all[i] === eeatEl && eeatIdx === -1) eeatIdx = i;
      if (all[i] === footerEl && footerIdx === -1) footerIdx = i;
    }
    if (!(eeatIdx !== -1 && footerIdx !== -1 && eeatIdx < footerIdx)) {
      bad.push(`${p}: Clinical Evidence section is not above the footer`);
    }
  } else {
    bad.push(`${p}: missing eeat section or footer`);
  }

  // 3) Legacy duplicated evidence blocks must be gone
  const bodyText = $('body').text();
  for (const legacy of ['Scientific Evidence Base', 'Clinical Evidence &amp; References', 'Clinical Evidence & Citations', 'Clinical Evidence & Research Basis']) {
    if (bodyText.includes(legacy)) bad.push(`${p}: legacy marker present: ${legacy}`);
  }

  // 4) Portaled VoiceSearchQA h2 appears at most once
  const voiceH2 = bodyText.split('Quick Answers (Voice Search)').length - 1;
  if (voiceH2 > 1) bad.push(`${p}: "Quick Answers (Voice Search)" appears ${voiceH2} times`);

  ok++;
}
console.log(`pages checked: ${ok}`);
if (bad.length) { console.log('ISSUES:'); bad.forEach(b => console.log(' - ' + b)); process.exit(1); }
console.log('ALL CHECKS PASS');
