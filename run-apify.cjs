#!/usr/bin/env node
/**
 * DEPRECATED — kept only so old notes/links do not break.
 *
 * This file used to hold a hardcoded Apify API token and run a single ad-hoc
 * SERP query. Both were replaced by the maintained CLI:
 *
 *   node scripts/apify/cli.mjs serp     # or: npm run apify:serp
 *   node scripts/apify/cli.mjs crawl    # or: npm run apify:crawl
 *   node scripts/apify/cli.mjs all      # or: npm run apify:audit
 *
 * The token now comes from the APIFY_API_TOKEN environment variable or ./.env.
 */
const { spawn } = require('node:child_process');
const path = require('node:path');

const child = spawn(
  process.execPath,
  [path.join(__dirname, 'scripts', 'apify', 'cli.mjs'), ...process.argv.slice(2)],
  { stdio: 'inherit' }
);
child.on('exit', (code) => process.exit(code ?? 0));
