/**
 * Competitor content audit — runs apify/website-content-crawler per competitor
 * and enriches each page with JSON-LD / meta signals fetched directly from the
 * page HTML (the crawler returns markdown, which drops <script> tags).
 */
import { ACTORS, COMPETITORS } from './config.mjs';

const stripMarkdown = (md = '') =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const countWords = (text) => (text ? text.split(/\s+/).filter(Boolean).length : 0);

function textOf(item) {
  return item.markdown || item.text || item.content || '';
}

/** Pull SEO signals straight from the rendered HTML (cheap, no actor cost). */
export async function analyzeHtml(url, { timeoutMs = 20000 } = {}) {
  const out = {
    url,
    reachable: false,
    status: null,
    title: null,
    titleLength: null,
    metaDescription: null,
    metaDescriptionLength: null,
    canonical: null,
    h1: [],
    schemaTypes: [],
    jsonLdBlocks: 0,
    hasFaqSchema: false,
    hasMedicalSchema: false,
    hasBreadcrumbSchema: false,
    wordCount: 0,
  };
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; OPTM-SEO-Audit/1.0; +https://optmhealthcare.com)',
        Accept: 'text/html,application/xhtml+xml',
      },
      signal: AbortSignal.timeout(timeoutMs),
      redirect: 'follow',
    });
    out.status = res.status;
    if (!res.ok) return out;
    const html = await res.text();
    out.reachable = true;

    out.title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || null;
    out.titleLength = out.title ? out.title.length : null;

    const desc = html.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i
    ) || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
    out.metaDescription = desc ? desc[1].trim() : null;
    out.metaDescriptionLength = out.metaDescription ? out.metaDescription.length : null;

    out.canonical =
      (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) || [])[1] || null;

    out.h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
      .map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);

    const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    out.jsonLdBlocks = blocks.length;
    const types = new Set();
    for (const b of blocks) {
      try {
        const parsed = JSON.parse(b[1]);
        const walk = (node) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node)) return node.forEach(walk);
          if (node['@type']) {
            (Array.isArray(node['@type']) ? node['@type'] : [node['@type']]).forEach((t) => types.add(String(t)));
          }
          if (node['@graph']) walk(node['@graph']);
          for (const [k, v] of Object.entries(node)) {
            if (k === '@type' || k === '@graph') continue;
            if (v && typeof v === 'object') walk(v);
          }
        };
        walk(parsed);
      } catch {
        /* malformed JSON-LD is itself a finding, but don't fail the run */
      }
    }
    out.schemaTypes = [...types].sort();
    out.hasFaqSchema = types.has('FAQPage') || types.has('Question');
    out.hasMedicalSchema = [...types].some((t) => /Medical|Physician|Hospital|Clinic/i.test(t));
    out.hasBreadcrumbSchema = types.has('BreadcrumbList');

    const bodyText = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
      .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    out.wordCount = countWords(bodyText);
  } catch (err) {
    out.error = err.message;
  }
  return out;
}

export async function runCompetitorAudit({ client, competitors = COMPETITORS, log = console.log }) {
  const results = [];
  for (const comp of competitors) {
    if (!comp.crawl) {
      results.push({ ...comp, skipped: true, pages: [] });
      continue;
    }
    log(`\n▸ Crawling ${comp.name} (${comp.domain}) — max ${comp.maxPages} pages`);

    const input = {
      startUrls: comp.seedUrls.map((url) => ({ url })),
      maxCrawlPages: comp.maxPages,
      maxCrawlDepth: 2,
      crawlerType: 'cheerio',
      useSitemap: true,
      respectRobotsTxtFile: true,
      saveMarkdown: true,
      requestHandlerTimeoutSecs: 30,
      maxRequestRetries: 1,
      removeElementsCssSelector:
        'nav, footer, header, aside, script, style, noscript, .cookie, .cookie-banner',
    };

    let items = [];
    let usageUsd = null;
    let runId = null;
    try {
      const res = await client.runActor(ACTORS.crawl, input, {
        label: `crawler:${comp.domain}`,
        timeoutSecs: 1200,
      });
      items = res.items;
      usageUsd = res.usageUsd;
      runId = res.run.id;
      log(`  → ${items.length} pages, cost ~$${(usageUsd ?? 0).toFixed(4)}`);
    } catch (err) {
      log(`  ✗ crawl failed: ${err.message}`);
      results.push({ ...comp, error: err.message, pages: [] });
      continue;
    }

    // Some sites hang on datacenter IPs. Fall back to a direct fetch of the
    // seed URL(s) so the audit still produces measured signals.
    if (items.length === 0) {
      log('  ⚠ crawler returned 0 pages — falling back to direct fetch of seed URLs');
      for (const url of comp.seedUrls) {
        const signals = await analyzeHtml(url);
        if (signals.reachable) {
          items.push({
            url,
            title: signals.title || '',
            metadata: { description: signals.metaDescription || '' },
            h1: signals.h1,
            text: '',
            __signals: signals,
          });
          log(`  → fallback OK: ${url} (${signals.wordCount} words)`);
        } else {
          log(`  → fallback failed: ${url} (${signals.error || 'unreachable'})`);
        }
      }
    }

    const pages = [];
    const seen = new Set();
    const keyOf = (raw) => {
      try {
        const u = new URL(raw);
        return `${u.hostname.replace(/^www\./i, '').toLowerCase()}${u.pathname.replace(/\/+$/, '') || '/'}${u.search}`;
      } catch {
        return raw || '';
      }
    };
    for (const item of items) {
      const url = item.url || item.loadedUrl || '';
      const key = keyOf(url);
      if (key && seen.has(key)) continue;
      if (key) seen.add(key);
      const text = textOf(item);
      const preset = item.__signals;
      pages.push({
        url,
        title: item.title || (item.metadata && item.metadata.title) || '',
        metaDescription: (item.metadata && item.metadata.description) || '',
        wordCount: preset ? preset.wordCount : countWords(stripMarkdown(text)),
        h1: item.h1 || [],
        signals: preset || undefined,
      });
    }

    // Enrich the highest-value pages with real HTML SEO signals.
    const toEnrich = pages.slice(0, 12).filter((p) => !p.signals);
    for (const page of toEnrich) {
      if (!page.url) continue;
      const signals = await analyzeHtml(page.url);
      page.signals = signals;
      if (!page.title && signals.title) page.title = signals.title;
      if (!page.metaDescription && signals.metaDescription) page.metaDescription = signals.metaDescription;
    }

    results.push({ ...comp, runId, usageUsd, pages });
  }
  return { generatedAt: new Date().toISOString(), competitors: results };
}
