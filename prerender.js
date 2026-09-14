/**
 * prerender.js — Puppeteer-based static HTML generation per route.
 *
 * Pipeline:
 *   1. Vite has already built to dist/
 *   2. Express serves dist/ (with file precedence: pre-rendered files win)
 *   3. For each indexable route, we:
 *        a. Navigate to the URL on the local server
 *        b. Wait for React to render + MetaTagsManager useEffect to fire
 *        c. Pull document.documentElement.outerHTML
 *        d. Replace replaceable <head> tags (title, meta, link) with route-specific
 *           values and inject the per-route JSON-LD schema
 *        e. Save to dist/{route}.html (or dist/index.html for '/')
 *   4. After all routes are saved, dist/ is ready to ship.
 *
 * Why replace in the head and not just before Puppeteer?
 *   - React + MetaTagsManager inject their own meta tags at runtime, but
 *     for crawlers we want the metadata to be visible in the static HTML.
 *   - Replacing post-render gives us BOTH the rendered React content AND
 *     correct per-route metadata in a single deterministic output.
 *
 * Imports are dynamic ESM. We use src/seo/* modules built into the project.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import puppeteer from 'puppeteer';

import { getAllIndexableRoutes, summarize } from './src/seo/routes.js';
import {
  injectRouteMetadataIntoHtml,
  sanitizeStaticHtml,
  getRouteToPageDataMap,
} from './src/seo/prerender-helpers.js';
import { normalizePath, toCanonicalPath } from './src/seo/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PRERENDER_PORT) || 5276;
const BASE_URL = `http://localhost:${PORT}`;
const RENDER_SETTLE_MS = 3000; // Allow all lazy components + MetaTagsManager to complete
const NETWORKIDLE_TIMEOUT_MS = 15000;

/* ----------------------- Static asset handling ----------------------- */

/**
 * Netlify serves pre-rendered HTML before the SPA fallback. We mimic that
 * in our local Express server: static files take precedence, then we
 * return dist/index.html for any other GET (SPA fallback for client-side
 * routes that aren't pre-rendered).
 */
function createServer(distDir) {
  const app = express();
  // Static files first — pre-rendered dist/{route}.html is served here
  app.use(express.static(distDir, { index: 'index.html', extensions: ['html'] }));
  // SPA fallback for any GET that didn't match a static file.
  // Express 5 requires {*splat} or regex, not bare '*'.
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.resolve(distDir, 'index.html'));
  });
  return app;
}

/* ----------------------------- Main flow ----------------------------- */

async function prerender() {
  console.log('═'.repeat(70));
  console.log('OPTM Healthcare — Pre-render Pipeline');
  console.log('═'.repeat(70));

  const distDir = path.resolve(__dirname, 'dist');
  if (!fs.existsSync(distDir)) {
    console.error('✗ dist/ not found. Run `vite build` first.');
    process.exit(1);
  }

  const summary = summarize();
  console.log(`Routes discovered:`);
  console.log(`  • ${summary.static} from src/pages.config.js`);
  console.log(`  • ${summary.blog} from src/data/blog-posts.json`);
  console.log(`  • ${summary.indexable} indexable (pre-render targets)`);
  console.log(`  • ${summary.nonIndexable} non-indexable (noindex)`);

  const routes = getAllIndexableRoutes();
  if (routes.length === 0) {
    console.warn('⚠ No indexable routes to prerender. Aborting.');
    return;
  }

  // Page-data map for routes that need it (blogs etc.)
  const pageDataMap = getRouteToPageDataMap();

  // Start server
  const app = createServer(distDir);
  const server = await new Promise((resolve, reject) => {
    const s = app.listen(PORT, () => {
      console.log(`✓ Local server: ${BASE_URL}`);
      resolve(s);
    });
    s.keepAliveTimeout = 120000;
    s.headersTimeout = 125000;
    s.on('error', (err) => {
      console.error(`✗ Express server error: ${err.message}`);
      if (!s.listening) reject(err);
    });
  });

  const launchOptions = {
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
  };

  let browser;
  let browserPromise = null;
  let successCount = 0;
  let errorCount = 0;
  let chromeAvailable = true;
  const errors = [];

  async function getBrowser() {
    if (!chromeAvailable) return null;
    if (browserPromise && browser && browser.connected) {
      return browser;
    }
    if (!browserPromise || !browser || !browser.connected) {
      browserPromise = (async () => {
        try {
          if (browser) await browser.close().catch(() => {});
        } catch (e) {}
        browser = await puppeteer.launch(launchOptions);
        return browser;
      })();
    }
    return browserPromise;
  }

  // Pre-flight: verify Chrome is available before spawning workers.
  // If Chrome isn't installed (e.g. local/dev build environments without
  // `puppeteer browsers install chrome`), skip prerendering gracefully
  // instead of failing every route and breaking the build.
  try {
    await getBrowser();
  } catch (err) {
    chromeAvailable = false;
    console.warn('⚠ Chrome not available — skipping pre-render step.');
    console.warn(`  ${err.message}`);
    console.warn('  To enable pre-rendering, run: npx puppeteer browsers install chrome');
    server.close();
    console.log('═'.repeat(70));
    console.log('Pre-render skipped (Chrome not installed). Build continues with SPA fallback.');
    console.log('═'.repeat(70));
    process.exit(0);
  }

  const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY) || 2;
  const queue = [...routes];

  async function renderWorker(workerId) {
    while (queue.length > 0) {
      const route = queue.shift();
      if (!route) break;

      const routePath = normalizePath(route.path);
      const pageData = pageDataMap.get(routePath) || {};
      const url = `${BASE_URL}${routePath === '/' ? '/' : routePath}`;

      let page;
      const pageErrors = [];
      const consoleErrors = [];
      try {
        const activeBrowser = await getBrowser();
        page = await activeBrowser.newPage();
        await page.setViewport({ width: 1280, height: 800 });
        await page.setUserAgent(
          'Mozilla/5.0 (compatible; OPTCrawler/1.0; +https://optmhealthcare.com)'
        );

        // Listen for console and page errors
        page.on('pageerror', (err) => {
          pageErrors.push({ message: err.message, stack: err.stack });
          console.error(`  [Browser Error] [W${workerId}] ${routePath}:`, err.message);
        });
        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
            console.error(`  [Browser Console Error] [W${workerId}] ${routePath}:`, msg.text());
          }
        });
        page.on('requestfailed', (req) => {
          const failure = req.failure();
          console.error(`  [Request Failed] [W${workerId}] ${routePath}: ${req.url()} - ${failure ? failure.errorText : 'unknown'}`);
        });

        // Abort unneeded resources to optimize rendering speed
        await page.setRequestInterception(true);
        page.on('request', (request) => {
          if (request.isInterceptResolutionHandled()) return;
          try {
            const type = request.resourceType();
            const reqUrl = request.url();

            if (type === 'image' || type === 'media') {
              return request.abort();
            }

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
          } catch {
            // Request may already be resolved if the page navigated away.
          }
        });

        // Navigate — wait for domcontentloaded
        await page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });

        // Wait for React to mount
        await page.waitForSelector('#root > *', { timeout: 10000 }).catch(() => {});

        // Settle React + MetaTagsManager effects
        await new Promise((r) => setTimeout(r, RENDER_SETTLE_MS));

        // Pull rendered HTML + content stats
        const renderResult = await page.evaluate(() => {
          const root = document.getElementById('root');
          const main = document.querySelector('main') || root;
          const text = main ? main.textContent || '' : '';
          return {
            html: '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
            contentLength: text.trim().length,
            mainChildren: main ? main.children.length : 0,
          };
        });

        // A 0-char / 0-child page means React never mounted (boot failure).
        // Retry once with extra settle time to rule out slow rendering; if
        // still empty AND a pageerror was captured, this is a hard failure —
        // fail the build loudly instead of shipping an empty page.
        if (renderResult.contentLength === 0 && renderResult.mainChildren === 0) {
          await new Promise((r) => setTimeout(r, 8000));
          const retry = await page.evaluate(() => {
            const root = document.getElementById('root');
            const main = document.querySelector('main') || root;
            const text = main ? main.textContent || '' : '';
            return {
              contentLength: text.trim().length,
              mainChildren: main ? main.children.length : 0,
            };
          });
          if (retry.contentLength === 0 && retry.mainChildren === 0) {
            const detail = [
              `══ BOOT FAILURE ${routePath} ══`,
              `settled chars: ${renderResult.contentLength}, children: ${renderResult.mainChildren}`,
            ];
            for (const e of pageErrors) {
              detail.push(`[pageerror] ${e.message}`);
              if (e.stack) detail.push(e.stack.split('\n').slice(0, 8).map((l) => `    ${l}`).join('\n'));
            }
            for (const c of consoleErrors) detail.push(`[console error] ${c.slice(0, 300)}`);
            throw new Error(detail.join('\n'));
          }
          renderResult.contentLength = retry.contentLength;
          renderResult.mainChildren = retry.mainChildren;
        }

        // Content validation — warn on thin pages but still write them
        if (renderResult.contentLength < 50) {
          console.warn(`  ⚠ [W${workerId}] ${routePath} — THIN PAGE (${renderResult.contentLength} chars, ${renderResult.mainChildren} children)`);
        } else if (renderResult.contentLength > 0) {
          console.log(`  ✓ [W${workerId}] ${routePath} → ${renderResult.contentLength} chars`);
        }

        // Apply metadata injection
        const finalHtml = injectRouteMetadataIntoHtml(renderResult.html, routePath, pageData);
        const sanitized = sanitizeStaticHtml(finalHtml);

        // Save to dist using canonical kebab-case path so file paths match sitemap URLs
        let filePath;
        if (routePath === '/' || routePath === '') {
          filePath = path.resolve(distDir, 'index.html');
        } else {
          const canonicalPath = toCanonicalPath(routePath);
          filePath = path.resolve(distDir, `${canonicalPath.replace(/^\//, '')}.html`);
        }

        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

        fs.writeFileSync(filePath, sanitized, 'utf8');
        successCount += 1;

      } catch (err) {
        errorCount += 1;
        errors.push({ path: routePath, error: err.message });
        console.error(`  ✗ [W${workerId}] ${routePath}: ${err.message}`);
      } finally {
        if (page) {
          await page.close().catch(() => {});
        }
        await new Promise((r) => setTimeout(r, 150));
      }
    }
  }

  try {
    // Start workers
    const workers = Array.from({ length: CONCURRENCY }, (_, i) => renderWorker(i + 1));
    await Promise.all(workers);
  } catch (err) {
    console.error('✗ Fatal:', err);
    process.exitCode = 1;
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    server.close();
  }

  console.log('═'.repeat(70));
  console.log(`Pre-render complete: ${successCount} succeeded, ${errorCount} failed`);
  if (errors.length) {
    console.error('Errors:');
    for (const e of errors) console.error(`  • ${e.path}: ${e.error}`);
  }
  console.log('═'.repeat(70));

  if (errorCount > 0) {
    console.error(`✗ ${errorCount} route(s) failed — exiting non-zero so the build fails loudly.`);
    process.exit(1);
  } else {
    process.exit(0);
  }
}

prerender();
