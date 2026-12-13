#!/usr/bin/env node
// Self-test: serve the accessible reference site in selftest/site and grade it.
// Every scored check should pass; anything else is a bug in the checks.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { CHECKS_DIR } from '../lib/env.mjs';

const siteDir = path.join(CHECKS_DIR, 'selftest', 'site');
const resultsDir = path.join(CHECKS_DIR, 'selftest', 'results');
const port = Number(process.env.SELFTEST_PORT || 4599);
const routes = /^\/($|markets\/?$|pools\/?$|support\/?$|vault\/[^/]+$)/;

let broken = false;
const server = http.createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p === '/app.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end(fs.readFileSync(path.join(siteDir, 'app.js')));
  }
  const ok = routes.test(p);
  res.writeHead(ok ? 200 : 404, { 'content-type': 'text/html' });
  if (!ok) return res.end('<!DOCTYPE html><title>404</title><h1>404</h1><p>This page could not be found.</p>');
  let html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
  if (broken) html = html.replace('<script src="/app.js">', '<script>window.BROKEN = true</script><script src="/app.js">');
  res.end(html);
});
await new Promise((resolve) => server.listen(port, resolve));

// Async spawn: the server above must keep answering while the grader runs.
function grade(condition, args) {
  return new Promise((resolve) => {
    spawn('node', ['scripts/grade.mjs', condition, ...args], {
      cwd: CHECKS_DIR,
      stdio: 'inherit',
      env: { ...process.env, BASE_URL: `http://localhost:${port}`, TARGET_DIR: siteDir, RESULTS_DIR: resultsDir, VAULT_PATH: '/vault/sUSDe%20Bull' },
    }).on('close', resolve);
  });
}
const read = (c) => JSON.parse(fs.readFileSync(path.join(resultsDir, `${c}.json`), 'utf8'));
const problems = [];

// 1. Accessible reference: every scored check must pass.
console.log('\n=== Self-test 1/2: accessible reference site (every scored check should pass)\n');
if ((await grade('selftest', process.argv.slice(2))) !== 0) problems.push('grader exited with an error (accessible site)');
else for (const c of read('selftest').checks.filter((x) => x.kind === 'scored' && x.status !== 'pass')) {
  problems.push(`${c.id} should PASS on the accessible site but was ${c.status}: ${c.notes.filter((n) => !n.startsWith('PASS')).join(' • ')}`);
}

// 2. Broken FAQ and menu (the real app has neither, so its run cannot show these checks failing).
broken = true;
console.log('\n=== Self-test 2/2: broken FAQ and mobile menu (those checks should fail)\n');
if ((await grade('selftest-broken', ['--grep', '@faq|@menu'])) !== 0) problems.push('grader exited with an error (broken site)');
else for (const c of read('selftest-broken').checks.filter((x) => x.kind === 'scored' && /^(faq|menu)$/.test(x.component) && x.status !== 'fail')) {
  problems.push(`${c.id} should FAIL on the broken site but was ${c.status}: ${c.notes.join(' • ')}`);
}
server.close();

if (problems.length) {
  console.error(`\nSelf-test FAILED (${problems.length}):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log('\nSelf-test passed: all scored checks pass on the accessible site, and the FAQ and menu checks fail on the broken one.');
