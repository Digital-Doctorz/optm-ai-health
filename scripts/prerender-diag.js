/**
 * prerender-diag.js — diagnostic harness for the "THIN PAGE" prerender bug.
 *
 * Serves the already-built dist/ exactly like prerender.js and visits
 * routes with FULL instrumentation (pageerror stacks, all console messages,
 * request failures). Purpose: capture the real error behind routes that
 * render 0 chars / 0 children.
 *
 * Usage:
 *   node scripts/prerender-diag.js                # all indexable routes, 1 worker
 *   node scripts/prerender-diag.js /knee-pain /treatments   # targeted routes
 *   CONCURRENCY=5 node scripts/prerender-diag.js  # parallel workers
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import puppeteer from 'puppeteer';
import { getAllIndexableRoutes, summarize } from '../src/seo/routes.js';
import { normalizePath } from '../src/seo/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const PORT = 5275;
const BASE_URL = `http://localhost:${PORT}`;
const RENDER_SETTLE_MS = 3000;
const CONCURRENCY = Number(process.env.CONCURRENCY) || 1;

function createServer(distDir) {
  const app = express();
  app.use(express.static(distDir, { index: 'index.html', extensions: ['html'] }));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.resolve(distDir, 'index.html'));
  });
  return app;
}

async function main() {
  const distDir = path.resolve(PROJECT_ROOT, 'dist');
  if (!fs.existsSync(distDir)) {
    console.error('✗ dist/ not found. Run `vite build` first.');
    process.exit(1);
  }

  const allRoutes = getAllIndexableRoutes().map((r) => normalizePath(r.path));
  const targets = process.argv.slice(2).length
    ? process.argv.slice(2).map((a) => (a === '/' ? '/' : a.replace(/\/$/, '') || '/'))
    : allRoutes;

  console.log(`Routes available: ${allRoutes.length}  |  Targets: ${targets.length}`);
  console.log(`${BASE_URL}  (serving ${distDir})`);
  console.log(`Workers: ${CONCURRENCY}  |  settle: ${RENDER_SETTLE_MS}ms\n`);

  const app = createServer(distDir);
  const server = await new Promise((resolve, reject) => {
    const s = app.listen(PORT, () => resolve(s));
    s.on('error', reject);
  });

  const browser = await puppeteer.launch({
    headless: true,
    timeout: 90000,
    protocolTimeout: 90000,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--disable-software-rasterizer',
      '--disable-extensions',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--disable-default-apps',
      '--disable-sync',
      '--disable-translate',
      '--hide-scrollbars',
      '--mute-audio',
    ],
  });

  const results = [];
  const queue = [...targets];

  async function worker(workerId) {
    while (queue.length) {
      const route = queue.shift();
      if (!route) break;
      const url = `${BASE_URL}${route === '/' ? '/' : route}`;
      const record = { route, worker: workerId, pageErrors: [], consoleErrors: [], requestFailures: [], jsResponses: [], settledChars: null, settledChildren: null };

      let page;
      try {
        page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 800 });
        await page.setUserAgent('Mozilla/5.0 (compatible; OPTCrawler-Diag/1.0; +https://optmhealthcare.com)');

        page.on('pageerror', (err) => {
          record.pageErrors.push({ message: err.message, stack: err.stack });
        });
        page.on('console', (msg) => {
          const text = msg.text();
          if (msg.type() === 'error') record.consoleErrors.push(text);
        });
        page.on('requestfailed', (req) => {
          const failure = req.failure();
          const u = req.url();
          if (u.includes('.js') || u.includes('.css') || u.includes('/blog/')) {
            record.requestFailures.push({ url: u, error: failure ? failure.errorText : 'unknown' });
          }
        });
        page.on('response', (res) => {
          const u = res.url();
          if (u.includes('.js') && u.startsWith(BASE_URL)) {
            record.jsResponses.push({ url: u, status: res.status() });
          }
        });

        // Same resource policy as prerender.js (abort images/media/trackers)
        await page.setRequestInterception(true);
        page.on('request', (request) => {
          const type = request.resourceType();
          const reqUrl = request.url();
          if (type === 'image' || type === 'media') return request.abort();
          if (
            reqUrl.includes('googletagmanager.com') ||
            reqUrl.includes('google-analytics.com') ||
            reqUrl.includes('facebook.net') ||
            reqUrl.includes('connect.facebook.net') ||
            reqUrl.includes('doubleclick.net')
          ) {
            return request.abort();
          }
          request.continue();
        });

        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForSelector('#root > *', { timeout: 10000 }).catch(() => {});
        await new Promise((r) => setTimeout(r, RENDER_SETTLE_MS));

        const stats = await page.evaluate(() => {
          const root = document.getElementById('root');
          const main = document.querySelector('main') || root;
          const text = main ? main.textContent || '' : '';
          return {
            chars: text.trim().length,
            children: main ? main.children.length : 0,
            errorBoundary: /Page Error|Something went wrong/i.test(text),
          };
        });
        record.settledChars = stats.chars;
        record.settledChildren = stats.children;
        record.errorBoundary = stats.errorBoundary;

        // If thin, wait longer — distinguish real crash from slow render
        if (stats.chars === 0) {
          await new Promise((r) => setTimeout(r, 5000));
          const stats2 = await page.evaluate(() => {
            const root = document.getElementById('root');
            const main = document.querySelector('main') || root;
            const text = main ? main.textContent || '' : '';
            return {
              chars: text.trim().length,
              children: main ? main.children.length : 0,
              errorBoundary: /Page Error|Something went wrong/i.test(text),
            };
          });
          record.afterExtraWait = stats2;
        }
      } catch (err) {
        record.harnessError = err.message;
      } finally {
        if (page) await page.close().catch(() => {});
      }
      results.push(record);
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, (_, i) => worker(i + 1));
  await Promise.all(workers);
  await browser.close();
  server.close();

  const failed = results.filter((r) => r.errorBoundary || r.harnessError);
  const thin = results.filter((r) => !r.errorBoundary && !r.harnessError && r.settledChars < 50);
  const ok = results.filter((r) => !r.errorBoundary && !r.harnessError && r.settledChars >= 50);

  console.log('\n' + '═'.repeat(70));
  console.log(`RESULTS: ${ok.length} OK, ${thin.length} THIN, ${failed.length} FAILED (of ${results.length})`);
  console.log('═'.repeat(70));

  for (const r of thin) {
    console.log(`\n--- THIN ${r.route} (w${r.worker}) ---`);
    if (r.harnessError) console.log('  harnessError:', r.harnessError);
    console.log(`  settled: ${r.settledChars} chars / ${r.settledChildren} children` + (r.afterExtraWait ? `  | after +5s: ${r.afterExtraWait.chars} chars / ${r.afterExtraWait.children} children` : ''));
    for (const e of r.pageErrors) {
      console.log('  [pageerror]', e.message);
      if (e.stack) console.log(e.stack.split('\n').slice(0, 6).map((l) => '      ' + l).join('\n'));
    }
    for (const c of r.consoleErrors) console.log('  [console]', c.slice(0, 300));
    for (const f of r.requestFailures) console.log('  [reqfail ]', f.error, f.url);
    for (const js of r.jsResponses) console.log('  [js resp ]', js.status, js.url.replace(BASE_URL, ''));
  }

  for (const r of failed) {
    console.log(`\n--- FAILED ${r.route} (w${r.worker}) ---`);
    if (r.harnessError) console.log('  harnessError:', r.harnessError);
    if (r.errorBoundary) console.log('  errorBoundary: true');
    for (const e of r.pageErrors) console.log('  [pageerror]', e.message);
    for (const c of r.consoleErrors) console.log('  [console]', c.slice(0, 300));
    for (const f of r.requestFailures) console.log('  [reqfail ]', f.error, f.url);
  }

  const thinRoutes = thin.map((r) => r.route);
  fs.writeFileSync(path.resolve(PROJECT_ROOT, 'scripts', 'diag-results.json'), JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nFull results written to scripts/diag-results.json`);
  if (thinRoutes.length) console.log(`Thin routes: ${thinRoutes.join(', ')}`);
  if (failed.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
