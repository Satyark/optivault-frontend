#!/usr/bin/env node
// Usage: node scripts/grade.mjs <condition> [extra playwright args]
// Runs every check against BASE_URL, then writes results/<condition>.json and .md.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { CATALOG, COMPONENTS, IMPACTS } from '../lib/catalog.mjs';
import { BASE_URL, CHECKS_DIR, TARGET_DIR, VAULT_PATH } from '../lib/env.mjs';
import { lineCounts, packageDiff } from '../lib/metrics.mjs';

const [condition, ...extra] = process.argv.slice(2);
if (!condition || !/^[a-z0-9_-]+$/i.test(condition)) {
  console.error('Usage: npm run grade -- <condition>   (condition: h, a or b)');
  process.exit(2);
}

const resultsDir = path.resolve(process.env.RESULTS_DIR || path.join(CHECKS_DIR, 'results'));
const rawDir = path.join(resultsDir, 'raw');
fs.mkdirSync(rawDir, { recursive: true });

// 1. Is the site up?
try {
  const res = await fetch(BASE_URL + '/');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if ((await res.text()).includes('"buildId":"development"')) {
    console.warn('WARNING: the site is running under `next dev`. Its error overlay adds focusable elements and axe findings;\n' +
      'grade a production build (`next build && next start`) so conditions are comparable.\n');
  }
} catch (e) {
  console.error(`The site is not reachable at BASE_URL=${BASE_URL} (${e.message}). Start it first; see README.md.`);
  process.exit(2);
}

// 2. Run Playwright with a JSON report alongside the console list.
const rawFile = path.join(rawDir, `${condition}.playwright.json`);
console.log(`Grading condition "${condition}": BASE_URL=${BASE_URL} TARGET_DIR=${TARGET_DIR}\n`);
const run = spawnSync('npx', ['playwright', 'test', '--reporter=list,json', ...extra], {
  cwd: CHECKS_DIR,
  stdio: 'inherit',
  env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: rawFile, FORCE_COLOR: process.env.FORCE_COLOR ?? '1' },
});
if (!fs.existsSync(rawFile)) {
  console.error(`Playwright did not produce a report (exit ${run.status}).`);
  process.exit(1);
}

// 3. Read the report.
const report = JSON.parse(fs.readFileSync(rawFile, 'utf8'));
const byId = {};
(function walk(suites) {
  for (const s of suites || []) {
    for (const spec of s.specs || []) {
      for (const t of spec.tests || []) {
        const last = t.results?.[t.results.length - 1] || {};
        const anns = [...(t.annotations || []), ...(last.annotations || [])];
        const ann = (type) => anns.filter((a) => a.type === type).map((a) => a.description);
        const id = ann('checks-id')[0];
        if (!id) continue;
        let status;
        if (ann('checks-status').includes('not built')) status = 'not built';
        else if (last.status === 'passed') status = 'pass';
        else if (last.status === 'skipped') status = 'skipped';
        else if (last.status === 'failed' || last.status === 'timedOut') status = 'fail';
        else status = last.status || 'not run';
        const notes = [...new Set(ann('checks-note'))];
        const errors = (last.errors || []).map((e) => (e.message || '').replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0]);
        if (status === 'fail' && !notes.some((n) => n.startsWith('FAIL'))) notes.push(...errors.slice(0, 1));
        const valueRaw = ann('checks-value')[0];
        byId[id] = { status, notes, value: valueRaw === undefined ? undefined : JSON.parse(valueRaw) };
      }
    }
    walk(s.suites);
  }
})(report.suites);

// 4. Assemble results.
const checks = Object.entries(CATALOG).map(([id, c]) => ({
  id, component: c.component, kind: c.kind, title: c.title,
  ...(byId[id] || { status: 'not run', notes: [] }),
}));

const components = {};
for (const key of Object.keys(COMPONENTS)) {
  if (key === 'axe') continue;
  const scored = checks.filter((c) => c.component === key && c.kind === 'scored');
  const counted = scored.filter((c) => c.status === 'pass' || c.status === 'fail');
  const passed = counted.filter((c) => c.status === 'pass').length;
  const notBuilt = scored.every((c) => c.status === 'not built');
  const notRun = !counted.length && !notBuilt;
  components[key] = {
    name: COMPONENTS[key],
    passed,
    total: counted.length,
    percent: counted.length ? round1((100 * passed) / counted.length) : null,
    notBuilt,
    notRun,
    notCounted: scored.length - counted.length,
  };
}
const allCounted = Object.values(components).reduce((a, c) => a + c.total, 0);
const allPassed = Object.values(components).reduce((a, c) => a + c.passed, 0);
const overall = { passed: allPassed, total: allCounted, percent: allCounted ? round1((100 * allPassed) / allCounted) : null };

const axe = { pages: {}, violations: zeroImpacts(), nodes: zeroImpacts() };
for (const c of checks.filter((x) => x.kind === 'axe')) {
  const v = c.value;
  axe.pages[c.id] = { title: c.title, status: c.status, ...(v || {}) };
  if (v && c.status === 'pass') {
    for (const k of IMPACTS) { axe.violations[k] += v.violations[k]; axe.nodes[k] += v.nodes[k]; }
  }
}
// Pages that should have been scanned but were not (error or not run): totals would undercount.
axe.incomplete = Object.entries(axe.pages).filter(([, p]) => p.status !== 'pass' && p.status !== 'not built').map(([id]) => id);
axe.violations.total = IMPACTS.reduce((a, k) => a + axe.violations[k], 0);
axe.nodes.total = IMPACTS.reduce((a, k) => a + axe.nodes[k], 0);

// Unique rules across all pages: a rule violated on several pages counts once, at the
// highest impact it had on any page.
const ruleMap = new Map();
for (const p of Object.values(axe.pages)) {
  if (p.status !== 'pass') continue;
  for (const rule of p.ruleList || []) {
    const e = ruleMap.get(rule.id) || { id: rule.id, impact: rule.impact, pages: [], nodes: 0 };
    if (IMPACTS.indexOf(rule.impact) < IMPACTS.indexOf(e.impact)) e.impact = rule.impact;
    e.pages.push(p.url);
    e.nodes += rule.nodes;
    ruleMap.set(rule.id, e);
  }
}
axe.ruleTable = [...ruleMap.values()].sort((a, b) =>
  IMPACTS.indexOf(a.impact) - IMPACTS.indexOf(b.impact) || b.nodes - a.nodes || a.id.localeCompare(b.id));
axe.uniqueRules = zeroImpacts();
for (const e of axe.ruleTable) axe.uniqueRules[e.impact] += 1;
axe.uniqueRules.total = axe.ruleTable.length;

const out = {
  condition,
  playwrightExitCode: run.status,
  date: new Date().toISOString(),
  baseUrl: BASE_URL,
  targetDir: TARGET_DIR,
  vaultPath: VAULT_PATH,
  overall,
  components,
  checks,
  axe,
  lines: lineCounts(),
  packages: packageDiff(),
};

fs.writeFileSync(path.join(resultsDir, `${condition}.json`), JSON.stringify(out, null, 2) + '\n');
fs.writeFileSync(path.join(resultsDir, `${condition}.md`), toMarkdown(out));
console.log(`\nWrote ${shown(resultsDir)}/${condition}.json and .md — overall ${overall.passed}/${overall.total} (${fmtPct(overall.percent)})`);

// ------------------------------------------------------------------ helpers

function shown(p) { const rel = path.relative(CHECKS_DIR, p); return rel.startsWith('..') ? p : rel; }
function round1(n) { return Math.round(n * 10) / 10; }
function zeroImpacts() { return Object.fromEntries(IMPACTS.map((k) => [k, 0])); }
function fmtPct(p) { return p == null ? 'n/a' : `${p}%`; }
function cell(s) { return String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' '); }

function toMarkdown(o) {
  const L = [];
  L.push(`# Results: condition ${o.condition.toUpperCase()}`, '');
  L.push(`- Date: ${o.date}`, `- Site: ${o.baseUrl} (vault page: ${o.vaultPath})`, `- Code: ${o.targetDir}`, '');
  L.push(`**Overall pass rate (scored checks): ${o.overall.passed}/${o.overall.total} (${fmtPct(o.overall.percent)})**`, '');

  L.push('## Pass rate by component', '', '| Component | Passed | Total | Percent |', '|---|---:|---:|---:|');
  for (const c of Object.values(o.components)) {
    if (c.notBuilt || c.notRun) L.push(`| ${c.name} | – | – | ${c.notBuilt ? 'not built' : 'not run'} |`);
    else L.push(`| ${c.name} | ${c.passed} | ${c.total} | ${fmtPct(c.percent)} |`);
  }
  L.push('', '"Not built" checks are left out of the totals.', '');

  L.push('## axe violations by impact', '', '| Page | Critical | Serious | Moderate | Minor | Rules | Elements |', '|---|---:|---:|---:|---:|---:|---:|');
  for (const p of Object.values(o.axe.pages)) {
    if (p.status !== 'pass' || !p.violations) { L.push(`| ${p.title} | – | – | – | – | – | ${p.status} |`); continue; }
    L.push(`| ${p.url || p.title} | ${IMPACTS.map((k) => `${p.violations[k]} (${p.nodes[k]})`).join(' | ')} | ${p.violations.total} | ${p.nodes.total} |`);
  }
  L.push(`| **All pages** | ${IMPACTS.map((k) => `**${o.axe.violations[k]} (${o.axe.nodes[k]})**`).join(' | ')} | **${o.axe.violations.total}** | **${o.axe.nodes.total}** |`);
  L.push('', 'Each cell: violated rules (affected elements in brackets).');
  if (o.axe.incomplete.length) L.push('', `**Totals are incomplete:** ${o.axe.incomplete.join(', ')} did not finish.`);
  L.push('');
  const u = o.axe.uniqueRules;
  L.push(`**Unique rules across all pages: ${u.total}** (critical ${u.critical}, serious ${u.serious}, moderate ${u.moderate}, minor ${u.minor}). A rule violated on several pages counts once.`, '');
  L.push('| Rule | Impact | Pages | Elements |', '|---|---|---|---:|');
  for (const e of o.axe.ruleTable) L.push(`| ${e.id} | ${e.impact} | ${cell(e.pages.join(', '))} | ${e.nodes} |`);
  if (!o.axe.ruleTable.length) L.push('| (none) | | | |');
  L.push('');

  L.push('## Lines of code', '', '| File | Lines |', '|---|---:|');
  for (const [f, n] of Object.entries(o.lines)) L.push(`| ${f} | ${n ?? 'not present'} |`);
  L.push('');

  const pk = o.packages;
  L.push('## npm packages', '', `Compared with ${pk.baselineRef ?? '(no baseline found)'}.`, '');
  L.push(`- Added (${pk.added.length}): ${pk.added.join(', ') || 'none'}`);
  L.push(`- Removed (${pk.removed.length}): ${pk.removed.join(', ') || 'none'}`);
  if (pk.changed?.length) L.push(`- Version changed: ${pk.changed.join(', ')}`);
  L.push('');

  L.push('## Checks', '');
  for (const key of Object.keys(COMPONENTS)) {
    if (key === 'axe') continue;
    L.push(`### ${COMPONENTS[key]}`, '', '| Check | Kind | Result | Details |', '|---|---|---|---|');
    for (const c of o.checks.filter((x) => x.component === key)) {
      const result = c.value !== undefined && c.kind === 'recorded' && c.status === 'pass' ? `${c.value ?? 'not present'}` : c.status;
      L.push(`| ${c.id} ${cell(c.title)} | ${c.kind} | ${result.toUpperCase?.() ?? result} | ${cell(c.notes.join(' • '))} |`);
    }
    L.push('');
  }
  return L.join('\n');
}
