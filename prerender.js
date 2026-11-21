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

import { getAllPrerenderRoutes, summarize } from './src/seo/routes.js';
import {
  injectRouteMetadataIntoHtml,
  sanitizeStaticHtml,
  getRouteToPageDataMap,
} from './src/seo/prerender-helpers.js';
import { normalizePath, toCanonicalPath } from './src/seo/constants.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let PORT = Number(process.env.PRERENDER_PORT) || 5276;
let BASE_URL = `http://localhost:${PORT}`;
const RENDER_SETTLE_MS = 3000; // Allow all lazy components + MetaTagsManager to complete
const NETWORKIDLE_TIMEOUT_MS = 15000;

/* ----------------------- Browser resolution ----------------------- */

function firstExisting(candidates) {
  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate;
  }
  return null;
}

/**
 * Locate a Chromium executable. Puppeteer's bundled Chrome is preferred, but
 * on dev machines and CI images it is often missing — in that case fall back
 * to an installed Chrome/Edge so the pre-render step cannot silently produce
 * a site with no static pages (see the pre-flight check below).
 */
function resolveBrowserExecutable() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  const candidates =
    {
      win32: [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      ],
      darwin: [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
      ],
      linux: [
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium-browser',
        '/usr/bin/chromium',
        '/usr/bin/microsoft-edge',
        '/usr/bin/microsoft-edge-stable',
      ],
    }[process.platform] || [];

  return firstExisting(candidates);
}

/* ----------------------- Static asset handling ----------------------- */

function createServer(distDir) {
  const app = express();

  // Read the SPA shell ONCE, up front, and serve it from memory.
  //
  // Why: the fallback used to `res.sendFile(distDir + '/index.html')` on every
  // unmatched request. During a pre-render run that file is also the write
  // target for route '/' (fs.writeFileSync truncates it), so concurrent reads
  // intermittently hit ENOENT / a truncated file. That produced 404 responses,
  // a page that never mounted React, and a hard "BOOT FAILURE" that failed the
  // whole build. Serving the cached shell makes the fallback deterministic and
  // removes that entire class of flaky failure.
  const shellPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(shellPath)) {
    console.error('✗ dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }
  const shellHtml = fs.readFileSync(shellPath);

  // Static files first — pre-rendered dist/{route}.html is served here
  app.use(express.static(distDir, { index: 'index.html', extensions: ['html'] }));
  // SPA fallback for any GET that didn't match a static file.
  // Express 5 requires {*splat} or regex, not bare '*'.
  app.get('/{*splat}', (req, res) => {
    res.type('html').send(shellHtml);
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

  const routes = getAllPrerenderRoutes();
  if (routes.length === 0) {
    console.warn('⚠ No routes to prerender. Aborting.');
    return;
  }

  // Page-data map for routes that need it (blogs etc.)
  const pageDataMap = getRouteToPageDataMap();

  // Start server
  const app = createServer(distDir);
  let currentPort = PORT;
  const server = await new Promise((resolve, reject) => {
    function tryListen(p) {
      const s = app.listen(p, () => {
        PORT = p;
        BASE_URL = `http://localhost:${p}`;
        console.log(`✓ Local server: ${BASE_URL}`);
        resolve(s);
      });
      s.keepAliveTimeout = 120000;
      s.headersTimeout = 125000;
      s.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          console.warn(`⚠ Port ${p} in use, trying port ${p + 1}...`);
          tryListen(p + 1);
        } else {
          console.error(`✗ Express server error: ${err.message}`);
          if (!s.listening) reject(err);
        }
      });
    }
    tryListen(currentPort);
  });

  const launchArgs = [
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
  ];

  const resolvedExecutable = resolveBrowserExecutable();

  /**
   * Try the discovered executable first, then Puppeteer's bundled Chrome,
   * then the platform channels. Returns the first browser that launches.
   */
  async function launchBrowser() {
    const attempts = [];
    if (resolvedExecutable) {
      attempts.push({ label: resolvedExecutable, options: { executablePath: resolvedExecutable } });
    }
    attempts.push({ label: 'puppeteer bundled Chrome', options: {} });
    attempts.push({ label: 'channel=chrome', options: { channel: 'chrome' } });
    if (process.platform !== 'linux') {
      attempts.push({ label: 'channel=msedge', options: { channel: 'msedge' } });
    }

    const failures = [];
    for (const attempt of attempts) {
      try {
        const launched = await puppeteer.launch({
          headless: true,
          timeout: 90000,
          protocolTimeout: 90000,
          args: launchArgs,
          ...attempt.options,
        });
        console.log(`✓ Browser: ${attempt.label}`);
        return launched;
      } catch (err) {
        failures.push(`${attempt.label}: ${err.message.split('\n')[0]}`);
      }
    }

    const error = new Error(`No usable Chromium browser found.\n  ${failures.join('\n  ')}`);
    error.attempts = failures;
    throw error;
  }

  let browser;
  let browserPromise = null;
  let successCount = 0;
  let errorCount = 0;
  let skippedCount = 0;
  const errors = [];
  const writtenFiles = new Set();

  async function getBrowser() {
    if (browserPromise && browser && browser.connected) {
      return browser;
    }
    if (!browserPromise || !browser || !browser.connected) {
      browserPromise = (async () => {
        try {
          if (browser) await browser.close().catch(() => {});
        } catch (e) {}
        browser = await launchBrowser();
        return browser;
      })();
    }
    return browserPromise;
  }

  // Pre-flight: a browser must be available before workers start. Shipping a
  // site with zero static pages is a silent, severe SEO regression, so this
  // is a hard failure unless the operator explicitly opts out.
  try {
    await getBrowser();
  } catch (err) {
    console.error('═'.repeat(70));
    console.error('✗ Pre-render impossible — no usable Chromium browser.');
    console.error(`  ${String(err.message).split('\n').join('\n  ')}`);
    console.error('  Install one with: npx puppeteer browsers install chrome');
    console.error('  Or point PUPPETEER_EXECUTABLE_PATH at an installed Chrome/Edge.');
    console.error('═'.repeat(70));
    server.close();
    if (process.env.ALLOW_PRERENDER_SKIP === '1') {
      console.warn('⚠ ALLOW_PRERENDER_SKIP=1 — continuing WITHOUT pre-rendered pages.');
      process.exit(0);
    }
    process.exit(1);
  }

  const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY) || 1;

  // Several pages.config keys can map to the same canonical URL (legacy
  // PascalCase duplicates). Render each canonical URL exactly once.
  const queue = [];
  const queuedPaths = new Set();
  
  for (const route of routes) {
    const canonical = route.path === '/' ? '/' : toCanonicalPath(normalizePath(route.path));
    if (queuedPaths.has(canonical)) continue;
    queuedPaths.add(canonical);
    
    const routePath = canonical === '/' ? '/' : canonical;
    let filePath;
    if (routePath === '/') {
      filePath = path.resolve(distDir, 'index.html');
    } else {
      filePath = path.resolve(distDir, `${toCanonicalPath(routePath).replace(/^\//, '')}.html`);
    }
    
    // Skip routes that already have a valid prerendered file.
    // We check for actual rendered content (not the Vite shell). A valid prerendered
    // page has the MetaTagsManager-injected metadata OR the route-specific schema.
    // The Vite shell has <main> and is large (>50KB) but lacks route-specific metadata.
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 50000) {
      const existingHtml = fs.readFileSync(filePath, 'utf8');
      // Check for route-specific metadata/schema (injected by prerender pipeline)
      // The Vite shell only has generic meta tags, not route-specific ones
      const hasRouteMetadata = existingHtml.includes('data-meta-manager') || 
                               existingHtml.includes('application/ld+json') ||
                               existingHtml.includes('data-page-path');
      
      // Special case: index.html with the generic shell title means it hasn't been prerendered yet
      // (the Vite shell happens to have data-meta-manager and ld+json but they're generic)
      const isShellIndexHtml = filePath.includes('index.html') && 
          existingHtml.includes('<title>OPTM Healthcare | Non-Surgical Pain Management Clinics in India</title>');
      
      if (isShellIndexHtml) {
        // This is the unmodified Vite shell - don't skip, let it be re-rendered
      } else if (hasRouteMetadata) {
        skippedCount += 1;
        continue;
      }
      // Otherwise fall through to re-render
    }
    
    if (canonical !== normalizePath(route.path)) {
      queue.push({ ...route, path: canonical });
    } else {
      queue.push(route);
    }
  }
  const expectedFileCount = queue.length;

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
              reqUrl.includes('doubleclick.net') ||
              reqUrl.includes('youtube.com') ||
              reqUrl.includes('ytimg.com') ||
              reqUrl.includes('googletagmanager.com') ||
              reqUrl.includes('google-analytics.com')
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
        let renderResult = await page.evaluate(() => {
          const root = document.getElementById('root');
          const main = document.querySelector('main') || root;
          const text = main ? main.textContent || '' : '';
          return {
            html: '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
            contentLength: text.trim().length,
            mainChildren: main ? main.children.length : 0,
            hasErrorBoundary: /Page Error|Something went wrong/i.test(text),
          };
        });

        // A lazy route chunk can occasionally fail while the build directory is
        // being replaced. React then renders the global ErrorBoundary, which
        // still produces a non-empty <main>. Reload once and reject the page
        // if the error boundary remains, so an error page can never be saved.
        if (renderResult.hasErrorBoundary) {
          console.warn(`  ⚠ [W${workerId}] ${routePath} — error boundary detected; reloading once`);
          await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
          await page.waitForSelector('#root > *', { timeout: 10000 }).catch(() => {});
          await new Promise((r) => setTimeout(r, RENDER_SETTLE_MS));
          renderResult = await page.evaluate(() => {
            const root = document.getElementById('root');
            const main = document.querySelector('main') || root;
            const text = main ? main.textContent || '' : '';
            return {
              html: '<!DOCTYPE html>\n' + document.documentElement.outerHTML,
              contentLength: text.trim().length,
              mainChildren: main ? main.children.length : 0,
              hasErrorBoundary: /Page Error|Something went wrong/i.test(text),
            };
          });
          if (renderResult.hasErrorBoundary) {
            const detail = [
              `══ ERROR BOUNDARY ${routePath} ══`,
              'The route still rendered the global error boundary after one reload.',
            ];
            for (const e of pageErrors) {
              detail.push(`[pageerror] ${e.message}`);
              if (e.stack) detail.push(e.stack.split('\n').slice(0, 8).map((l) => `    ${l}`).join('\n'));
            }
            for (const c of consoleErrors) detail.push(`[console error] ${c.slice(0, 300)}`);
            throw new Error(detail.join('\n'));
          }
        }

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
        writtenFiles.add(filePath);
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

  // Guard against a partial run shipping: every expected page must exist on
  // disk and the written-file set must cover the full canonical route list.
  const missingFiles = queue
    .map((r) => {
      const p = normalizePath(r.path);
      return p === '/' ? path.resolve(distDir, 'index.html') : path.resolve(distDir, `${toCanonicalPath(p).replace(/^\//, '')}.html`);
    })
    .filter((f) => !fs.existsSync(f));

  if (missingFiles.length) {
    console.error(`✗ ${missingFiles.length} expected page file(s) missing from dist/:`);
    for (const f of missingFiles.slice(0, 20)) console.error(`  • ${path.relative(distDir, f)}`);
    if (missingFiles.length > 20) console.error(`  …and ${missingFiles.length - 20} more`);
  }

  if (errorCount > 0 || missingFiles.length > 0 || writtenFiles.size < expectedFileCount) {
    console.error(
      `✗ Pre-render incomplete — ${writtenFiles.size}/${expectedFileCount} expected files written, ` +
        `${errorCount} route error(s), ${missingFiles.length} missing file(s).`
    );
    process.exit(1);
  }

  console.log(`✓ ${writtenFiles.size} static page file(s) written.`);
  process.exit(0);
}

prerender();
