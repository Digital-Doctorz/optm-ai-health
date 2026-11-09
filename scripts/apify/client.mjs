/**
 * Minimal Apify REST client (no SDK dependency).
 *
 * Token resolution order:
 *   1. APIFY_API_TOKEN environment variable
 *   2. APIFY_TOKEN environment variable
 *   3. APIFY_API_TOKEN=... inside ./.env  (gitignored)
 *
 * The token is NEVER hardcoded. If it is missing the CLI exits with a clear
 * message instead of silently doing nothing.
 */
import fs from 'node:fs';
import path from 'node:path';

const API = 'https://api.apify.com/v2';
const ROOT = process.cwd();

function readDotEnv() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) continue;
    out[m[1]] = m[2].replace(/^['"]|['"]$/g, '').trim();
  }
  return out;
}

export function getToken({ required = true } = {}) {
  const dotenv = readDotEnv();
  const token =
    process.env.APIFY_API_TOKEN ||
    process.env.APIFY_TOKEN ||
    dotenv.APIFY_API_TOKEN ||
    dotenv.APIFY_TOKEN ||
    '';

  if (!token && required) {
    console.error(
      '\n✗ No Apify token found.\n' +
        '  Set APIFY_API_TOKEN in your environment, or add this line to ./.env:\n' +
        '      APIFY_API_TOKEN=apify_api_xxxxxxxxxxxxxxxxxxxxx\n' +
        '  Get/rotate a token at https://console.apify.com/account/integrations\n'
    );
    process.exit(1);
  }
  return token;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export class ApifyClient {
  constructor(token = getToken()) {
    this.token = token;
  }

  async request(pathname, { method = 'GET', body } = {}) {
    const url = `${API}${pathname}${pathname.includes('?') ? '&' : '?'}token=${this.token}`;
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let json;
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(`Apify ${pathname} returned non-JSON (HTTP ${res.status}): ${text.slice(0, 300)}`);
    }
    if (!res.ok) {
      const msg = json?.error?.message || JSON.stringify(json).slice(0, 300);
      throw new Error(`Apify ${pathname} failed (HTTP ${res.status}): ${msg}`);
    }
    return json.data ?? json;
  }

  /** Account + usage snapshot (used for a pre-flight cost guard). */
  async account() {
    const [me, limits] = await Promise.all([
      this.request('/users/me'),
      this.request('/users/me/limits'),
    ]);
    return {
      username: me.username,
      plan: me.plan?.id,
      maxMonthlyUsageUsd: limits.limits?.maxMonthlyUsageUsd,
      monthlyUsageUsd: limits.current?.monthlyUsageUsd,
      remainingUsd:
        (limits.limits?.maxMonthlyUsageUsd ?? 0) - (limits.current?.monthlyUsageUsd ?? 0),
      usageCycleEndsAt: limits.monthlyUsageCycle?.endAt,
    };
  }

  /**
   * Start an actor run and poll until it finishes.
   * @returns {{run: object, items: any[]}}
   */
  async runActor(actorId, input, { label = actorId, timeoutSecs = 900, pollMs = 4000 } = {}) {
    // REST wants "apify~google-search-scraper" instead of "apify/google-search-scraper"
    const restId = actorId.replace('/', '~');
    const started = await this.request(`/acts/${restId}/runs`, {
      method: 'POST',
      body: input,
    });

    const runId = started.id;
    const datasetId = started.defaultDatasetId;
    const startedAt = Date.now();
    let run = started;

    process.stdout.write(`  ${label}: run ${runId} started`);
    while (!['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'].includes(run.status)) {
      if ((Date.now() - startedAt) / 1000 > timeoutSecs) {
        throw new Error(`${label}: timed out after ${timeoutSecs}s (run ${runId})`);
      }
      await sleep(pollMs);
      run = await this.request(`/actor-runs/${runId}`);
      process.stdout.write('.');
    }
    process.stdout.write(` ${run.status}\n`);

    if (run.status !== 'SUCCEEDED') {
      throw new Error(`${label}: run ${runId} ended ${run.status} — ${run.statusMessage || ''}`);
    }

    const items = await this.datasetItems(run.defaultDatasetId || datasetId);
    const usageUsd = run.usageTotalUsd ?? run.usage?.totalUsd ?? null;
    return { run, items, usageUsd };
  }

  async datasetItems(datasetId, { limit = 100000 } = {}) {
    const out = [];
    const pageSize = 1000;
    for (let offset = 0; offset < limit; offset += pageSize) {
      const batch = await this.request(
        `/datasets/${datasetId}/items?format=json&clean=true&limit=${pageSize}&offset=${offset}`
      );
      const arr = Array.isArray(batch) ? batch : batch?.items ?? [];
      out.push(...arr);
      if (arr.length < pageSize) break;
    }
    return out;
  }
}

export const DATASET_RETENTION_NOTE =
  'Apify free plan keeps datasets for 7 days — reports are persisted locally under scripts/reports/.';
