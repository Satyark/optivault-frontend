#!/usr/bin/env node
// Usage: node scripts/compare.mjs
// Reads every results/<condition>.json and writes results/summary.md and results/summary.csv.
// Pass rates are compared in percentage points; counts in percent change.
// Comparisons: A vs H, B vs H, B vs A (each only when both conditions have results).
import fs from 'node:fs';
import path from 'node:path';
import { CATALOG, COMPONENTS, IMPACTS } from '../lib/catalog.mjs';
import { CHECKS_DIR } from '../lib/env.mjs';

const dir = path.resolve(process.env.RESULTS_DIR || path.join(CHECKS_DIR, 'results'));
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
const runs = {};
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  if (data && data.condition && data.components) runs[data.condition] = data;
}
const order = ['h', 'a', 'b'];
const conds = Object.keys(runs).sort((x, y) => (order.indexOf(x) + 1 || 99) - (order.indexOf(y) + 1 || 99) || x.localeCompare(y));
if (!conds.length) {
  console.error(`No results found in ${dir}. Run "npm run grade -- <condition>" first.`);
  process.exit(2);
}
const pairs = [['a', 'h'], ['b', 'h'], ['b', 'a']].filter(([x, y]) => runs[x] && runs[y]);

// ------------------------------------------------------------------ rows
// kind: 'rate' (percent, Δ in pp) | 'count' (Δ in %) | 'text'
const rows = [];
const add = (section, metric, kind, get, show) => rows.push({ section, metric, kind, get, show });

add('Pass rate', 'Overall (scored checks)', 'rate', (r) => r.overall.percent, (r) => frac(r.overall));
for (const key of Object.keys(COMPONENTS).filter((k) => k !== 'axe')) {
  add('Pass rate', COMPONENTS[key], 'rate', (r) => r.components[key]?.percent ?? null, (r) => frac(r.components[key]));
}
// Totals are only comparable when every page that exists was scanned.
const axeTotal = (r, which, k) => (r.axe.incomplete?.length ? null : r.axe[which][k]);
const axeShow = (r, which, k) => (r.axe.incomplete?.length ? `incomplete (${r.axe[which][k]})` : String(r.axe[which][k]));
// Unique rules: a rule violated on several pages counts once. Results graded before this
// count existed show "n/a"; regrade them to compare.
for (const k of [...IMPACTS, 'total']) {
  add('axe unique violated rules (across all pages)', cap(k), 'count',
    (r) => (r.axe.uniqueRules ? axeTotal(r, 'uniqueRules', k) : null),
    (r) => (r.axe.uniqueRules ? axeShow(r, 'uniqueRules', k) : 'n/a (regrade)'));
}
for (const k of [...IMPACTS, 'total']) add('axe affected elements (all pages)', cap(k), 'count', (r) => axeTotal(r, 'nodes', k), (r) => axeShow(r, 'nodes', k));
const pages = [...new Set(conds.flatMap((c) => Object.keys(runs[c].axe.pages)))];
for (const p of pages) {
  add('axe violated rules by page', CATALOG[p]?.title.replace('axe scan of ', '') ?? p, 'count', (r) => {
    const pg = r.axe.pages[p];
    return pg && pg.status === 'pass' && pg.violations ? pg.violations.total : null;
  }, (r) => {
    const pg = r.axe.pages[p];
    if (!pg) return 'not run';
    if (pg.status !== 'pass' || !pg.violations) return pg.status;
    return `${pg.violations.total} (${IMPACTS.map((k) => pg.violations[k]).join('/')})`;
  });
}
const lineFiles = [...new Set(conds.flatMap((c) => Object.keys(runs[c].lines)))];
for (const f of lineFiles) add('Lines of code', f, 'count', (r) => r.lines[f] ?? null, (r) => (r.lines[f] == null ? 'not present' : String(r.lines[f])));
add('Lines of code', 'Total (of the files present in each condition)', 'count', (r) => Object.values(r.lines).reduce((a, n) => a + (n || 0), 0));
add('npm packages vs baseline', 'Added', 'count', (r) => r.packages.added.length, (r) => `${r.packages.added.length}${r.packages.added.length ? `: ${r.packages.added.join(', ')}` : ''}`);
add('npm packages vs baseline', 'Removed', 'count', (r) => r.packages.removed.length, (r) => `${r.packages.removed.length}${r.packages.removed.length ? `: ${r.packages.removed.join(', ')}` : ''}`);
for (const [id, c] of Object.entries(CATALOG).filter(([, c]) => c.kind !== 'axe')) {
  add(`Checks (${c.kind})`, `${id} ${c.title}`, 'text', (r) => {
    const x = r.checks.find((k) => k.id === id);
    if (!x) return 'not run';
    return c.kind === 'recorded' && x.value !== undefined && x.status === 'pass' ? String(x.value ?? 'not present') : x.status;
  });
}

// ------------------------------------------------------------------ deltas

function delta(row, a, b) {
  const x = row.get(runs[a]);
  const y = row.get(runs[b]);
  if (row.kind === 'text') return x === y ? 'same' : `${y} → ${x}`;
  if (x == null || y == null) return null;
  if (row.kind === 'rate') return { v: round1(x - y), s: `${sign(round1(x - y))} pp` };
  if (y === 0) return x === 0 ? { v: 0, s: '0%' } : { v: null, s: `new (+${x})` };
  const pct = round1((100 * (x - y)) / y);
  return { v: pct, s: `${sign(pct)}%` };
}

// ------------------------------------------------------------------ CSV

const csv = [];
const head = ['section', 'metric', 'unit', ...conds.map((c) => c.toUpperCase()), ...pairs.map(([x, y]) => `${x.toUpperCase()} vs ${y.toUpperCase()}`)];
csv.push(head.map(q).join(','));
for (const row of rows) {
  const unit = row.kind === 'rate' ? 'percent (delta in pp)' : row.kind === 'count' ? 'count (delta in %)' : 'status';
  const vals = conds.map((c) => {
    const v = row.get(runs[c]);
    if (v == null && row.show) { const t = row.show(runs[c]); return /^\d/.test(t) ? '' : t; }
    return v ?? '';
  });
  const ds = pairs.map(([x, y]) => {
    const d = delta(row, x, y);
    if (row.kind === 'text') return d;
    return d ? (d.v ?? d.s) : '';
  });
  csv.push([row.section, row.metric, unit, ...vals, ...ds].map(q).join(','));
}
fs.writeFileSync(path.join(dir, 'summary.csv'), csv.join('\n') + '\n');

// ------------------------------------------------------------------ Markdown

const L = [];
L.push('# Summary: all conditions', '');
L.push(`Conditions: ${conds.map((c) => `**${c.toUpperCase()}** (${runs[c].date.slice(0, 16).replace('T', ' ')}, ${runs[c].baseUrl})`).join(', ')}.`, '');
L.push('Pass rates count scored checks only; "not built" checks are left out. Pass-rate changes are in percentage points (pp); count changes are percent change from the right-hand condition, so "B vs H" is (B − H) / H. For axe counts and lines of code, lower is better.', '');
if (!pairs.length) L.push('_No pairs to compare yet: comparisons need H with A or B, or A with B._', '');
let section = null;
for (const row of rows) {
  if (row.section !== section) {
    section = row.section;
    const cols = ['Metric', ...conds.map((c) => c.toUpperCase()), ...pairs.map(([x, y]) => `${x.toUpperCase()} vs ${y.toUpperCase()}`)];
    L.push('', `## ${section}`, '', `| ${cols.join(' | ')} |`, `|${cols.map((_, i) => (i === 0 ? '---' : '---:')).join('|')}|`);
  }
  const vals = conds.map((c) => md(row.show ? row.show(runs[c]) : row.get(runs[c]) ?? 'n/a'));
  const ds = pairs.map(([x, y]) => {
    const d = delta(row, x, y);
    if (row.kind === 'text') return md(d);
    return d ? d.s : 'n/a';
  });
  L.push(`| ${md(row.metric)} | ${[...vals, ...ds].join(' | ')} |`);
}
L.push('');
fs.writeFileSync(path.join(dir, 'summary.md'), L.join('\n'));
const rel = path.relative(CHECKS_DIR, dir);
console.log(`Wrote ${rel.startsWith('..') ? dir : rel}/summary.md and summary.csv for ${conds.map((c) => c.toUpperCase()).join(', ')}${pairs.length ? `; compared ${pairs.map(([x, y]) => `${x.toUpperCase()} vs ${y.toUpperCase()}`).join(', ')}` : ''}.`);

// ------------------------------------------------------------------ helpers

function frac(c) {
  if (!c) return 'not run';
  if (c.notBuilt) return 'not built';
  if (!c.total) return 'not run';
  return `${c.passed}/${c.total} (${c.percent}%)`;
}
function round1(n) { return Math.round(n * 10) / 10; }
function sign(n) { return n > 0 ? `+${n}` : `${n}`; }
function cap(s) { return s[0].toUpperCase() + s.slice(1); }
function q(v) { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }
function md(v) { return String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' '); }
