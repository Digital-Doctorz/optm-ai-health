import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';

const pagesDir = path.resolve('src/pages');
const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.jsx'));
const fails = [];
for (const f of files) {
  const r = spawnSync(
    'npx',
    [
      'esbuild',
      path.join('src/pages', f),
      '--bundle',
      '--outfile=NUL',
      '--format=esm',
      '--external:react',
      '--external:react-dom',
      '--external:framer-motion',
      '--external:lucide-react',
      '--external:react-router-dom',
      '--external:@/*',
      '--log-level=error',
    ],
    { encoding: 'utf8', shell: true }
  );
  if (r.status !== 0) {
    fails.push({ file: f, err: (r.stderr || r.stdout || '').slice(0, 500) });
    console.log('FAIL', f);
    console.log((r.stderr || '').slice(0, 400));
  }
}
console.log('checked', files.length, 'failed', fails.length);
if (fails.length) process.exit(1);
