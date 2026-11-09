/**
 * SERP audit — runs apify/google-search-scraper for every configured query
 * group and normalizes the output into a shape the report can consume.
 */
import { ACTORS, OUR_DOMAIN, SERP_QUERY_GROUPS } from './config.mjs';

const normHost = (u) => {
  try {
    return new URL(u).hostname.replace(/^www\./, '').toLowerCase();
  } catch {
    return '';
  }
};

/** Google Search Scraper has used a few field names over time — accept them all. */
function extractOrganic(item) {
  const raw =
    item.organicResults ||
    item.organic_results ||
    item.results ||
    item.searchResults ||
    [];
  return raw.map((r, i) => ({
    position: r.position ?? r.rank ?? i + 1,
    title: r.title || r.name || '',
    url: r.url || r.link || '',
    domain: normHost(r.url || r.link || ''),
    description: r.description || r.snippet || '',
  }));
}

function extractPaa(item) {
  const raw = item.peopleAlsoAsk || item.people_also_ask || item.relatedQuestions || [];
  return raw.map((q) => ({
    question: q.question || q.title || '',
    answer: q.answer || q.snippet || q.description || '',
    url: q.url || q.link || '',
  }));
}

function extractRelated(item) {
  const raw = item.relatedQueries || item.related_queries || item.relatedSearches || [];
  return raw.map((q) => q.title || q.query || q.name || String(q)).filter(Boolean);
}

export async function runSerpAudit({ client, queries = null, resultsPerPage = 10, log = console.log }) {
  const groups = queries
    ? [{ id: 'custom', label: 'Custom queries', queries }]
    : SERP_QUERY_GROUPS;

  const allQueries = [...new Set(groups.flatMap((g) => g.queries))];
  log(`\n▸ SERP audit: ${allQueries.length} queries (${groups.length} groups)`);

  const input = {
    queries: allQueries.join('\n'),
    resultsPerPage,
    countryCode: 'in',
    languageCode: 'en',
    maxPagesPerQuery: 1,
    saveHtml: false,
    saveHtmlToKeyValueStore: false,
    includeUnfilteredResults: false,
    focusOnPaidAds: false,
  };

  const { items, run, usageUsd } = await client.runActor(ACTORS.serp, input, {
    label: 'google-search-scraper',
  });
  log(`  → ${items.length} SERP pages, cost ~$${(usageUsd ?? 0).toFixed(4)} (run ${run.id})`);

  // One item per query (sometimes split across pages) — merge by query term.
  const byQuery = new Map();
  for (const item of items) {
    const term =
      (item.searchQuery && (item.searchQuery.term || item.searchQuery.query)) ||
      item.query ||
      item.searchQueryTerm ||
      '';
    const key = String(term).trim();
    if (!key) continue;
    if (!byQuery.has(key)) byQuery.set(key, { organic: [], paa: [], related: [], total: null });
    const bucket = byQuery.get(key);
    bucket.organic.push(...extractOrganic(item));
    bucket.paa.push(...extractPaa(item));
    bucket.related.push(...extractRelated(item));
    if (item.totalResults != null) bucket.total = item.totalResults;
  }

  // Fall back to positional matching if the actor omitted the query term.
  if (byQuery.size === 0 && items.length) {
    items.forEach((item, i) => {
      const key = allQueries[i] || `query-${i}`;
      byQuery.set(key, {
        organic: extractOrganic(item),
        paa: extractPaa(item),
        related: extractRelated(item),
        total: item.totalResults ?? null,
      });
    });
  }

  const rows = [];
  for (const group of groups) {
    for (const query of group.queries) {
      const bucket = byQuery.get(query) || { organic: [], paa: [], related: [], total: null };
      const organic = bucket.organic
        .slice()
        .sort((a, b) => a.position - b.position)
        .filter((r, i, arr) => arr.findIndex((x) => x.url === r.url) === i)
        .slice(0, resultsPerPage);

      const ours = organic.find((r) => r.domain.endsWith(OUR_DOMAIN));

      // Google often returns several URLs from one host (sitelinks / subpages).
      // For "who owns this SERP" we want distinct brands, not duplicate hosts.
      const topDomains = [];
      for (const r of organic) {
        if (!r.domain || topDomains.includes(r.domain)) continue;
        topDomains.push(r.domain);
        if (topDomains.length === 3) break;
      }

      rows.push({
        groupId: group.id,
        groupLabel: group.label,
        query,
        organic,
        topDomains,
        organicCount: organic.length,
        ourPosition: ours ? ours.position : null,
        ourUrl: ours ? ours.url : null,
        peopleAlsoAsk: bucket.paa.slice(0, 8),
        relatedQueries: bucket.related.slice(0, 10),
        totalResults: bucket.total,
      });
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    country: 'in',
    resultsPerPage,
    runId: run.id,
    usageUsd: usageUsd ?? null,
    rows,
    groups: groups.map((g) => ({ id: g.id, label: g.label, queries: g.queries })),
  };
}

/** Aggregate domain visibility across all queries. */
export function domainVisibility(serp) {
  const counts = new Map();
  for (const row of serp.rows) {
    for (const r of row.organic) {
      if (!r.domain) continue;
      if (!counts.has(r.domain)) counts.set(r.domain, { domain: r.domain, appearances: 0, best: 99, queries: [] });
      const e = counts.get(r.domain);
      e.appearances += 1;
      e.best = Math.min(e.best, r.position);
      e.queries.push(row.query);
    }
  }
  return [...counts.values()].sort((a, b) => b.appearances - a.appearances || a.best - b.best);
}
