// Accessibility (WCAG 2.x) automated audit of pre-rendered dist pages.
// Runs axe-core inside headless Chrome (puppeteer) against each .html page.
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const DIST = path.resolve(__dirname, '..', 'dist');
const AXE_PATH = path.resolve(__dirname, '..', 'node_modules/axe-core/axe.min.js');

function firstExisting(candidates) {
  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function resolveBrowserExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) return process.env.PUPPETEER_EXECUTABLE_PATH;

  const candidates = process.platform === 'win32'
    ? [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    ]
    : process.platform === 'darwin'
      ? [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
      ]
      : [
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/usr/bin/microsoft-edge',
        '/usr/bin/microsoft-edge-stable',
      ];

  return firstExisting(candidates);
}

if (!fs.existsSync(AXE_PATH)) {
  console.error('Missing axe-core. Run `npm install` before running the accessibility audit.');
  process.exit(1);
}

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` before running the accessibility audit.');
  process.exit(1);
}

const AXE = fs.readFileSync(AXE_PATH, 'utf8');

function listHtmlFiles(directory, baseDirectory = directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...listHtmlFiles(fullPath, baseDirectory));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(path.relative(baseDirectory, fullPath).replace(/\\/g, '/'));
    }
  }
  return files.sort();
}

(async () => {
  const pages = listHtmlFiles(DIST);
  console.log('Auditing ' + pages.length + ' pages with axe-core\n');

  const executablePath = resolveBrowserExecutable();
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const ruleMap = {};
  const pageIssues = {};
  const fullReport = [];
  let totalViolations = 0;

  for (const file of pages) {
    const url = 'file://' + path.join(DIST, file).replace(/\\/g, '/');
    const page = await browser.newPage();
    let count = 0;
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
      await page.evaluate(AXE);
      const results = await page.evaluate(() =>
        new Promise((res, rej) => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }, (e, r) => (e ? rej(e) : res(r))))
      );
      const pageViolations = [];
      for (const v of results.violations) {
        count += 1;
        totalViolations += v.nodes.length;
        if (!ruleMap[v.id]) ruleMap[v.id] = { id: v.id, impact: v.impact, count: 0, description: v.description, tags: v.tags, samples: [] };
        ruleMap[v.id].count += v.nodes.length;
        for (const n of v.nodes.slice(0, 3)) {
          if (ruleMap[v.id].samples.length < 6) {
            ruleMap[v.id].samples.push({ html: (n.html || '').slice(0, 300), target: n.target, page: file });
          }
        }
        pageViolations.push({ rule: v.id, impact: v.impact, nodes: v.nodes.length, target: v.nodes[0] && v.nodes[0].target, html: v.nodes[0] && (v.nodes[0].html || '').slice(0, 200) });
      }
      if (pageViolations.length) fullReport.push({ page: file, violations: pageViolations });
    } catch (err) {
      console.log('  WARN ' + file + ' - ' + err.message.slice(0, 80));
    }
    pageIssues[file] = count;
    await page.close();
  }

  await browser.close();

  const ranked = Object.values(ruleMap).sort((a, b) => (a.impact || 'minor').localeCompare(b.impact || 'minor') || b.count - a.count);
  console.log('=== VIOLATION SUMMARY (by rule, impact rank) ===');
  for (const r of ranked) {
    console.log('  ' + (r.impact || '?').padEnd(8) + ' x' + String(r.count).padStart(4) + '  ' + r.id + '  - ' + r.description);
  }
  console.log('\nTotal flagged nodes: ' + totalViolations);
  const pagesFailing = Object.entries(pageIssues).filter(([, c]) => c > 0);
  console.log('Pages with violations: ' + pagesFailing.length + '/' + pages.length);
  console.log('\n=== PAGES WITH VIOLATIONS (rule count) ===');
  pagesFailing.sort((a, b) => b[1] - a[1]).forEach(([f, c]) => console.log('  ' + c + '  ' + f));

  fs.writeFileSync(path.resolve(__dirname, '..', 'scripts/a11y-audit-report.json'),
    JSON.stringify({ totalViolations, pagesFailing, rules: ranked, pageIssues, fullReport }, null, 2));
  console.log('\nReport saved to scripts/a11y-audit-report.json');
  if (totalViolations > 0) process.exitCode = 1;
})().catch(e => { console.error('FATAL', e); process.exit(1); });
