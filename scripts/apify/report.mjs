/**
 * Markdown report builders. Everything here is derived from measured Apify
 * output — no invented figures. Anything that is an inference is labelled.
 */
import { OUR_DOMAIN, COMPETITORS, QUERY_TARGETS, SITE_ROUTES } from './config.mjs';
import { domainVisibility } from './serp.mjs';

const pct = (n, d) => (d ? `${Math.round((n / d) * 100)}%` : 'n/a');
const fmtDate = (iso) => (iso ? new Date(iso).toISOString().slice(0, 10) : 'n/a');

/** Distinct-brand top-3 for a SERP row (works with older saved runs too). */
function top3For(row) {
  const source = row.topDomains && row.topDomains.length
    ? row.topDomains
    : (row.organic || []).map((o) => o.domain);
  const out = [];
  for (const d of source) {
    if (!d || out.includes(d)) continue;
    out.push(d);
    if (out.length === 3) break;
  }
  return out;
}

/** Organic result count for a row (saved runs may predate the `organicCount` field). */
function organicCountFor(row) {
  return typeof row.organicCount === 'number' ? row.organicCount : (row.organic || []).length;
}

export function buildSerpReport(serp, { account = null } = {}) {
  const visibility = domainVisibility(serp);
  const rows = serp.rows;
  const total = rows.length;
  const visible = rows.filter((r) => r.ourPosition != null);
  const invisible = rows.filter((r) => r.ourPosition == null);

  const lines = [];
  lines.push('# SERP Gap Analysis — OPTM Healthcare');
  lines.push('');
  lines.push(
    `> Generated ${fmtDate(serp.generatedAt)} · Source: Apify \`apify/google-search-scraper\` · ` +
      `Google India (countryCode \`in\`, language \`en\`) · ${serp.resultsPerPage} results per query · ${total} queries.`
  );
  lines.push(
    '> All rankings below are **measured positions from that single SERP snapshot**, not average rank over time. ' +
      'A single snapshot is directional, not statistically stable.'
  );
  if (account) {
    lines.push(
      `> Apify run \`${serp.runId}\` · run cost ≈ $${(serp.usageUsd ?? 0).toFixed(4)} · ` +
        `account usage at report generation $${(account.monthlyUsageUsd ?? 0).toFixed(4)} of $${account.maxMonthlyUsageUsd ?? 'n/a'} this billing cycle.`
    );
  }
  lines.push('');

  lines.push('## 1. Headline');
  lines.push('');
  lines.push('| Metric | Value |');
  lines.push('|---|---|');
  lines.push(`| Queries tested | ${total} |`);
  lines.push(`| Queries where ${OUR_DOMAIN} appears in top ${serp.resultsPerPage} | **${visible.length} / ${total} (${pct(visible.length, total)})** |`);
  lines.push(`| Queries where ${OUR_DOMAIN} is invisible | **${invisible.length} / ${total} (${pct(invisible.length, total)})** |`);
  lines.push(
    `| Best measured position | ${visible.length ? `#${Math.min(...visible.map((r) => r.ourPosition))}` : 'not ranking'} |`
  );
  lines.push(
    `| Median position when visible | ${
      visible.length
        ? `#${visible.map((r) => r.ourPosition).sort((a, b) => a - b)[Math.floor(visible.length / 2)]}`
        : 'n/a'
    } |`
  );
  lines.push('');

  lines.push('## 2. Results by keyword cluster');
  lines.push('');
  for (const group of serp.groups) {
    const gRows = rows.filter((r) => r.groupId === group.id);
    const gVisible = gRows.filter((r) => r.ourPosition != null);
    lines.push(`### ${group.label}`);
    lines.push('');
    lines.push(`Visibility: **${gVisible.length}/${gRows.length}** queries.`);
    lines.push('');
    lines.push('| Query | OPTM | Top 3 |');
    lines.push('|---|---|---|');
    let noOrganic = 0;
    for (const r of gRows) {
      const top3 = top3For(r).join(', ');
      const ours = r.ourPosition ? `**#${r.ourPosition}**` : '—';
      const empty = organicCountFor(r) === 0;
      const note = empty ? ' *(no organic results in this snapshot)*' : '';
      if (empty) noOrganic += 1;
      lines.push(`| ${r.query} | ${ours} | ${top3 || '—'}${note} |`);
    }
    lines.push('');
    if (noOrganic) {
      lines.push(
        `> ${noOrganic} query in this cluster returned **zero organic results** (Google served only ads / a widget / a blocked SERP). ` +
          'That is a data gap, not a ranking result — re-run before drawing conclusions from those rows.'
      );
      lines.push('');
    }
  }

  lines.push('## 3. Domain visibility across all queries');
  lines.push('');
  lines.push('How often each domain occupies a top-10 slot across the whole query set.');
  lines.push('');
  lines.push('| # | Domain | Top-10 appearances | Best position |');
  lines.push('|---|---|---|---|');
  visibility.slice(0, 20).forEach((d, i) => {
    const us = d.domain.endsWith(OUR_DOMAIN) ? ' **(OPTM)**' : '';
    lines.push(`| ${i + 1} | ${d.domain}${us} | ${d.appearances} | #${d.best} |`);
  });
  lines.push('');

  lines.push('## 4. Queries where OPTM is invisible');
  lines.push('');
  if (!invisible.length) {
    lines.push('None — OPTM appears for every tested query.');
  } else {
    lines.push('| Query | Cluster | Who owns the SERP (top 3) |');
    lines.push('|---|---|---|');
    for (const r of invisible) {
      const top3 = top3For(r).join(', ');
      const note = organicCountFor(r) === 0 ? ' *(no organic results in this snapshot — re-run)*' : '';
      lines.push(`| ${r.query} | ${r.groupLabel} | ${top3 || '—'}${note} |`);
    }
  }
  lines.push('');

  lines.push('## 5. Answer-engine surface (People Also Ask + related searches)');
  lines.push('');
  lines.push(
    'These are the questions Google surfaces for our target queries. They are the highest-value FAQ / AEO targets ' +
      'because they are literally what the engine considers adjacent to the intent.'
  );
  lines.push('');
  lines.push(
    '**This list is unfiltered.** Google mixes in off-intent questions (e.g. generic "what is AI" prompts on the AI-diagnosis queries). ' +
      'Triage before publishing: keep only questions a patient with that condition would actually type, and drop the rest.'
  );
  lines.push('');
  const allPaa = new Map();
  const allRelated = new Map();
  for (const r of rows) {
    for (const q of r.peopleAlsoAsk) {
      if (!q.question) continue;
      if (!allPaa.has(q.question)) allPaa.set(q.question, new Set());
      allPaa.get(q.question).add(r.query);
    }
    for (const q of r.relatedQueries) {
      if (!q) continue;
      if (!allRelated.has(q)) allRelated.set(q, new Set());
      allRelated.get(q).add(r.query);
    }
  }
  lines.push(`**Distinct People-Also-Ask questions collected: ${allPaa.size}**`);
  lines.push('');
  [...allPaa.entries()]
    .sort((a, b) => b[1].size - a[1].size)
    .slice(0, 25)
    .forEach(([q, qs]) => lines.push(`- ${q}  \n  <sub>appears for: ${[...qs].slice(0, 3).join(' · ')}</sub>`));
  lines.push('');
  lines.push(`**Distinct related searches collected: ${allRelated.size}**`);
  lines.push('');
  [...allRelated.entries()]
    .sort((a, b) => b[1].size - a[1].size)
    .slice(0, 30)
    .forEach(([q]) => lines.push(`- ${q}`));
  lines.push('');

  lines.push('## 6. Gap → page map');
  lines.push('');
  lines.push(
    'Each tested query mapped to the OPTM page that should win it. "Page exists, not ranking" is a content/link problem on a page we control. ' +
      '"No page" is a build problem. Both are cheaper to fix than chasing head terms we have no page for.'
  );
  lines.push('');
  lines.push('| Query | OPTM | Target page | Verdict |');
  lines.push('|---|---|---|---|');
  const existsInSite = (p) => SITE_ROUTES.size === 0 || SITE_ROUTES.has(p);
  const counts = { defend: 0, notRanking: 0, noPage: 0, unverified: 0 };
  for (const r of rows) {
    const target = QUERY_TARGETS[r.query] || null;
    let verdict;
    if (r.ourPosition != null) {
      verdict = 'Ranking — defend';
      counts.defend += 1;
    } else if (!target) {
      verdict = '**No page yet — content gap**';
      counts.noPage += 1;
    } else if (!existsInSite(target)) {
      verdict = 'Target route not found — verify config';
      counts.unverified += 1;
    } else {
      verdict = '**Page exists, not ranking**';
      counts.notRanking += 1;
    }
    lines.push(`| ${r.query} | ${r.ourPosition ? `#${r.ourPosition}` : '—'} | ${target ? `\`${target}\`` : '—'} | ${verdict} |`);
  }
  lines.push('');
  lines.push(
    `Totals: **${counts.defend}** ranking · **${counts.notRanking}** page exists but not ranking · ` +
      `**${counts.noPage}** no page · **${counts.unverified}** unverified target` +
      (counts.unverified ? ' (the config points at a route that pages.config.js does not define — fix before acting)' : '') +
      '.'
  );
  lines.push('');

  lines.push('## 7. What to do with this');
  lines.push('');
  lines.push('Prioritised, smallest-effort-first:');
  lines.push('');
  lines.push('1. **Work section 6 top-down.** "Page exists, not ranking" rows need on-page + internal-link + schema work, not new pages. "No page" rows are the only ones that justify writing something new.');
  lines.push('2. **Feed section 5 into FAQ schema.** Any PAA question we do not already answer is a free AEO win: add it to `src/seo/faq-data.js` and to the visible FAQ block on the matching page.');
  lines.push('3. **Do not chase the domains in section 3 blindly.** Directory/aggregator dominance (Practo, Justdial, hospital chains, Google/Facebook/YouTube) is structural — beat it with entity/E-E-A-T signals and long-tail intent, not with head-term volume.');
  lines.push('4. **Re-run monthly.** Positions from one snapshot move; only a trend is actionable.');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`Competitors tracked in this report: ${COMPETITORS.map((c) => c.domain).join(', ')}.`);
  return lines.join('\n');
}

/** Canonical key for a crawled URL: ignore www/apex host differences and trailing slash. */
function urlKey(raw) {
  try {
    const u = new URL(raw);
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    const pathname = u.pathname.replace(/\/+$/, '') || '/';
    return `${host}${pathname}${u.search}`;
  } catch {
    return String(raw || '');
  }
}

/** Drop duplicate URLs (the crawler can emit the same page twice, e.g. apex + www `/`). */
function dedupePages(pages = []) {
  const seen = new Set();
  const out = [];
  for (const p of pages) {
    const key = urlKey(p.url || `anon-${out.length}`);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(p);
  }
  return out;
}

export function buildCompetitorReport(audit) {
  const comps = audit.competitors
    .filter((c) => !c.skipped)
    .map((c) => ({ ...c, pages: dedupePages(c.pages) }));
  const lines = [];
  lines.push('# Competitor Content & Schema Audit — OPTM Healthcare');
  lines.push('');
  lines.push(
    `> Generated ${fmtDate(audit.generatedAt)} · Source: Apify \`apify/website-content-crawler\` (cheerio) + direct HTML fetch for JSON-LD/meta signals.`
  );
  lines.push('> Word counts are the crawler\'s main-content estimate after stripping nav/footer/scripts.');
  lines.push('> In the schema columns, `n/a` = page crawled but not HTML-sampled (only the 12 highest-value pages per site get direct JSON-LD/meta extraction); `none` = sampled and genuinely absent.');
  lines.push('> H1 counts come from the **server-rendered HTML only** — a page that injects its `<h1>` with JavaScript counts as missing, which is itself a crawlability risk.');
  lines.push('');

  lines.push('## Summary');
  lines.push('');
  lines.push('| Competitor | Market | Pages crawled | Median words | Pages < 600 words | Pages with FAQ schema | Pages with Medical schema |');
  lines.push('|---|---|---|---|---|---|---|');
  for (const c of comps) {
    const pages = c.pages || [];
    const words = pages.map((p) => p.wordCount).filter((n) => n > 0).sort((a, b) => a - b);
    const median = words.length ? words[Math.floor(words.length / 2)] : 0;
    const thin = pages.filter((p) => p.wordCount > 0 && p.wordCount < 600).length;
    const withSignals = pages.filter((p) => p.signals);
    const faq = withSignals.filter((p) => p.signals.hasFaqSchema).length;
    const med = withSignals.filter((p) => p.signals.hasMedicalSchema).length;
    lines.push(
      `| ${c.name} | ${c.market} | ${pages.length} | ${median} | ${thin} | ${faq}/${withSignals.length} | ${med}/${withSignals.length} |`
    );
  }
  lines.push('');

  for (const c of comps) {
    lines.push(`## ${c.name} — ${c.domain}`);
    lines.push('');
    lines.push(`**Market:** ${c.market} · **Crawled:** ${c.pages.length} pages · **Cost:** ≈$${(c.usageUsd ?? 0).toFixed(4)}`);
    lines.push('');
    if (c.error) {
      lines.push(`> Crawl failed: ${c.error}`);
      lines.push('');
      continue;
    }
    lines.push('| Page | Words | Title len | Meta len | JSON-LD | Schema types |');
    lines.push('|---|---|---|---|---|---|');
    const sorted = [...c.pages].sort((a, b) => (b.wordCount || 0) - (a.wordCount || 0));
    for (const p of sorted.slice(0, 20)) {
      const s = p.signals;
      const path = (() => {
        try {
          return new URL(p.url).pathname;
        } catch {
          return p.url;
        }
      })();
      const titleLen = s ? (s.titleLength ?? 'none') : 'n/a';
      const metaLen = s ? (s.metaDescriptionLength ?? 'none') : 'n/a';
      const jsonLd = s ? s.jsonLdBlocks : 'n/a';
      const types = s ? (s.schemaTypes || []).slice(0, 4).join(', ') || 'none' : 'n/a';
      lines.push(`| ${path} | ${p.wordCount} | ${titleLen} | ${metaLen} | ${jsonLd} | ${types} |`);
    }
    lines.push('');
    const missingMeta = c.pages.filter((p) => p.signals && !p.signals.metaDescription).length;
    const missingSchema = c.pages.filter((p) => p.signals && (p.signals.schemaTypes || []).length === 0).length;
    const noH1 = c.pages.filter((p) => p.signals && (p.signals.h1 || []).length !== 1).length;
    lines.push('**Gaps observed on the sampled pages:**');
    lines.push('');
    lines.push(`- Missing meta description: **${missingMeta}**`);
    lines.push(`- No JSON-LD at all: **${missingSchema}**`);
    lines.push(`- Missing or duplicate H1: **${noH1}**`);
    lines.push('');
  }

  lines.push('## How OPTM compares');
  lines.push('');
  lines.push('Run `node scripts/seo-audit.cjs` for our own numbers (that gate enforces meta description, canonical, H1 count, schema and thin-content thresholds on all 106 pages). OPTM already emits a single `@graph` per page with `FAQPage`, `MedicalWebPage`, `MedicalClinic` and `BreadcrumbList`, which is the structural gap this audit looks for in competitors.');
  lines.push('');
  return lines.join('\n');
}
