// Code-side measurements of TARGET_DIR: line counts and npm packages added/removed.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { BASELINE_TAG, CHECKS_DIR, TARGET_DIR } from './env.mjs';

export const COUNTED_FILES = [
  { file: 'components/Dropdown.tsx' },
  { file: 'components/vault-components/DepositWithdraw.tsx' },
  { file: 'components/Table.tsx' },
  { file: 'components/NavBar.tsx' },
  { file: 'pages/markets/index.tsx' },
  { file: 'components/markets-table/MarketTable.tsx' },
  { file: 'components/markets-grid/MarketsGrid.tsx' },
  { file: 'pages/support.tsx', optional: true },
];

/** Lines in a file, counted like `wc -l` but including a final line without a newline. */
export function countLines(file) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text.length) return 0;
  return text.split('\n').length - (text.endsWith('\n') ? 1 : 0);
}

/** { 'components/Dropdown.tsx': 124, 'pages/support.tsx': null, ... } — null when missing. */
export function lineCounts(dir = TARGET_DIR) {
  const out = {};
  for (const { file } of COUNTED_FILES) {
    const p = path.join(dir, file);
    out[file] = fs.existsSync(p) ? countLines(p) : null;
  }
  return out;
}

function git(cwd, args) {
  return execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}

function allDeps(pkg) {
  return { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
}

/**
 * Packages in TARGET_DIR/package.json (dependencies + devDependencies) compared with
 * package.json at the git tag v0-human, or main if the tag does not exist yet. The ref
 * is looked up in TARGET_DIR's repository first, then in the repository holding checks/.
 */
export function packageDiff(dir = TARGET_DIR) {
  const pkgFile = path.join(dir, 'package.json');
  if (!fs.existsSync(pkgFile)) return { baselineRef: null, added: [], removed: [], changed: [], error: `no package.json in ${dir}` };
  const current = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
  let baseline = null;
  let baselineRef = null;
  const repos = [...new Set([dir, path.join(CHECKS_DIR, '..')])];
  outer: for (const ref of [BASELINE_TAG, 'main']) {
    for (const repo of repos) {
      try {
        baseline = JSON.parse(git(repo, ['show', `${ref}:./package.json`]));
        baselineRef = repo === dir ? ref : `${ref} (from the repository holding checks/)`;
        break outer;
      } catch { /* try the next ref / repo */ }
    }
  }
  if (!baseline) return { baselineRef: null, added: [], removed: [], changed: [], error: 'no baseline package.json found' };
  const now = allDeps(current);
  const then = allDeps(baseline);
  const added = Object.keys(now).filter((k) => !(k in then)).sort().map((k) => `${k}@${now[k]}`);
  const removed = Object.keys(then).filter((k) => !(k in now)).sort().map((k) => `${k}@${then[k]}`);
  const changed = Object.keys(now).filter((k) => k in then && then[k] !== now[k]).sort().map((k) => `${k}: ${then[k]} → ${now[k]}`);
  return { baselineRef, added, removed, changed };
}
