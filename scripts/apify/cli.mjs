#!/usr/bin/env node
/**
 * Apify SEO audit CLI for OPTM Healthcare.
 *
 *   node scripts/apify/cli.mjs account
 *   node scripts/apify/cli.mjs serp            # Google SERP gap analysis
 *   node scripts/apify/cli.mjs crawl           # competitor content + schema audit
 *   node scripts/apify/cli.mjs all             # both, then write docs/seo reports
 *
 * Flags:
 *   --queries "a|b|c"     override the SERP query list (pipe-separated)
 *   --limit N             results per query (default 10)
 *   --only domain.com     crawl a single competitor
 *   --dry-run             print the plan + account balance, run nothing
 *   --no-write            do not write files (stdout only)
 *   --replay <file.json>  rebuild the markdown report from a saved raw run
 *   --append              merge a crawl run into the existing report JSON
 */
import fs from 'node:fs';
import path from 'node:path';
import { ApifyClient, getToken } from './client.mjs';
import { ALL_QUERIES, COMPETITORS } from './config.mjs';
import { runSerpAudit } from './serp.mjs';
import { runCompetitorAudit } from './crawl.mjs';
import { buildSerpReport, buildCompetitorReport } from './report.mjs';

const ROOT = process.cwd();
const REPORT_DIR = path.join(ROOT, 'scripts', 'reports');
const DOCS_DIR = path.join(ROOT, 'docs', 'seo');

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        args[key] = next;
        i++;
      } else {
        args[key] = true;
      }
    } else {
      args._.push(a);
    }
  }
  return args;
}

function writeReport(name, contents) {
  fs.mkdirSync(REPORT_DIR, { recursive: true });
  const file = path.join(REPORT_DIR, name);
  fs.writeFileSync(file, contents, 'utf8');
  console.log(`  ✓ ${path.relative(ROOT, file)}`);
  return file;
}

function writeDoc(name, contents) {
  fs.mkdirSync(DOCS_DIR, { recursive: true });
  const file = path.join(DOCS_DIR, name);
  fs.writeFileSync(file, contents, 'utf8');
  console.log(`  ✓ ${path.relative(ROOT, file)}`);
  return file;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const command = args._[0] || 'all';
  const stamp = new Date().toISOString().slice(0, 10);
  const write = !args['no-write'];

  const token = getToken();
  const client = new ApifyClient(token);

  console.log('▸ Apify SEO audit');
  const account = await client.account();
  console.log(
    `  account: ${account.username} (${account.plan}) · usage $${(account.monthlyUsageUsd ?? 0).toFixed(4)} ` +
      `of $${account.maxMonthlyUsageUsd} · cycle ends ${account.usageCycleEndsAt}`
  );

  if (command === 'account') {
    console.log(JSON.stringify(account, null, 2));
    return;
  }

  if (args.replay) {
    const file = path.resolve(ROOT, String(args.replay));
    if (!fs.existsSync(file)) {
      console.error(`✗ replay file not found: ${file}`);
      process.exit(1);
    }
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (raw.rows && raw.groups) {
      writeDoc('SERP-GAP-ANALYSIS.md', buildSerpReport(raw, { account }));
    } else if (raw.competitors) {
      writeDoc('COMPETITOR-CONTENT-AUDIT.md', buildCompetitorReport(raw));
    } else {
      console.error('✗ unrecognised replay payload (expected SERP rows or competitors)');
      process.exit(1);
    }
    console.log('\n▸ Replayed from saved run — no Apify cost.');
    return;
  }

  const queries = args.queries
    ? String(args.queries).split('|').map((q) => q.trim()).filter(Boolean)
    : ALL_QUERIES;

  const competitors = args.only
    ? COMPETITORS.filter((c) => c.domain === args.only)
    : COMPETITORS;

  if (args['dry-run']) {
    console.log('\n▸ DRY RUN — nothing will be executed');
    console.log(`  serp:  ${queries.length} queries × ${args.limit || 10} results`);
    queries.forEach((q) => console.log(`         - ${q}`));
    console.log(`  crawl: ${competitors.length} competitors`);
    competitors.forEach((c) => console.log(`         - ${c.domain} (max ${c.maxPages} pages)`));
    return;
  }

  const results = {};

  if (command === 'serp' || command === 'all') {
    results.serp = await runSerpAudit({
      client,
      queries: args.queries ? queries : null,
      resultsPerPage: Number(args.limit) || 10,
    });
    if (write) {
      writeReport(`serp-${stamp}.json`, JSON.stringify(results.serp, null, 2));
      writeDoc('SERP-GAP-ANALYSIS.md', buildSerpReport(results.serp, { account }));
    }
  }

  if (command === 'crawl' || command === 'all') {
    const crawled = await runCompetitorAudit({ client, competitors });
    let merged = crawled;

    // --append merges this run into an existing report so a single competitor
    // can be re-crawled without paying to re-crawl the others.
    if (args.append) {
      const existingPath =
        typeof args.append === 'string'
          ? path.resolve(ROOT, args.append)
          : path.join(REPORT_DIR, `competitor-crawl-${stamp}.json`);
      if (fs.existsSync(existingPath)) {
        const prev = JSON.parse(fs.readFileSync(existingPath, 'utf8'));
        const byDomain = new Map((prev.competitors || []).map((c) => [c.domain, c]));
        for (const c of crawled.competitors) byDomain.set(c.domain, c);
        merged = { generatedAt: crawled.generatedAt, competitors: [...byDomain.values()] };
        console.log(`  ↻ merged ${crawled.competitors.length} crawl(s) into ${byDomain.size} competitors`);
      } else {
        console.log(`  ↻ append target not found (${existingPath}) — writing a fresh report`);
      }
    }

    results.crawl = merged;
    if (write) {
      writeReport(`competitor-crawl-${stamp}.json`, JSON.stringify(merged, null, 2));
      writeDoc('COMPETITOR-CONTENT-AUDIT.md', buildCompetitorReport(merged));
    }
  }

  const after = await client.account();
  console.log(
    `\n▸ Done. Account usage now $${(after.monthlyUsageUsd ?? 0).toFixed(4)} of $${after.maxMonthlyUsageUsd} ` +
      `(this run ≈ $${((after.monthlyUsageUsd ?? 0) - (account.monthlyUsageUsd ?? 0)).toFixed(4)}).`
  );
}

main().catch((err) => {
  console.error('\n✗ Apify audit failed:', err.message);
  process.exit(1);
});
