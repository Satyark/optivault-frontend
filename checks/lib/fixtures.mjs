// The Playwright `test` used by every spec, plus the `check()` wrapper that turns a
// catalog entry into one tagged test, and small page utilities.
import { test as base, expect } from '@playwright/test';
import { ALLOW_EXTERNAL, BASE_URL, url } from './env.mjs';
import { CATALOG } from './catalog.mjs';
import { installPageHelpers } from './inpage.mjs';

export { expect };

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(installPageHelpers);
    if (!ALLOW_EXTERNAL) {
      // No wallet, no third-party traffic: keeps runs identical and offline.
      const origin = new URL(BASE_URL).origin;
      await page.route('**/*', (route) => {
        const u = route.request().url();
        if (u.startsWith(origin) || u.startsWith('data:') || u.startsWith('blob:')) return route.continue();
        return route.abort();
      });
    }
    await use(page);
  },
});

/** Collects notes and per-item results inside one check. */
class Recorder {
  constructor(info) { this.info = info; }
  note(msg) { this.info.annotations.push({ type: 'checks-note', description: String(msg) }); }
  value(v) { this.info.annotations.push({ type: 'checks-value', description: JSON.stringify(v) }); }
  notBuilt(reason) {
    this.info.annotations.push({ type: 'checks-status', description: 'not built' });
    this.note(`not built: ${reason}`);
    test.skip(true, `not built: ${reason}`);
  }
  /** results: [{ label, ok, why }]. Notes each one, then fails if any failed. */
  assertAll(results, emptyMessage = 'nothing to check') {
    if (!results.length) throw new Error(emptyMessage);
    for (const r of results) this.note(`${r.ok ? 'PASS' : 'FAIL'} ${r.label}${r.why ? ` — ${r.why}` : ''}`);
    const failed = results.filter((r) => !r.ok);
    expect(failed.map((r) => `${r.label}: ${r.why}`), 'items that failed this check').toEqual([]);
  }
}

/**
 * Declare one check as one test. The body gets the usual fixtures plus `r`, a Recorder.
 */
export function check(id, body) {
  const c = CATALOG[id];
  if (!c) throw new Error(`Unknown check id ${id}`);
  test(`${id} ${c.title}`, {
    tag: [`@${c.kind}`, `@${c.component}`],
    annotation: [
      { type: 'checks-id', description: id },
      { type: 'checks-component', description: c.component },
      { type: 'checks-kind', description: c.kind },
    ],
  }, async ({ page, context, browser }, testInfo) => {
    await body({ page, context, browser, r: new Recorder(testInfo) });
  });
}

// ---------------------------------------------------------------- page utilities

export async function settle(page, ms = 250) {
  await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(ms);
}

/** Navigate and wait for the client app to hydrate. Returns the HTTP response. */
export async function open(page, path) {
  const resp = await page.goto(url(path), { waitUntil: 'load' });
  await settle(page, 400);
  await page.mouse.move(1, 1);
  return resp;
}

/** True if this locator's element is focused or holds focus. */
export async function hasFocus(locator) {
  return locator.evaluate((el) => window.__checks.focusWithin(el)).catch(() => false);
}

export async function activeDescription(page) {
  return page.evaluate(() => window.__checks.describeActive());
}

/**
 * Press Tab (or Shift+Tab) until `done()` is true. Returns the number of presses,
 * or -1 after `max` presses.
 */
export async function tabUntil(page, done, { max = 80, back = false } = {}) {
  for (let i = 1; i <= max; i++) {
    await page.keyboard.press(back ? 'Shift+Tab' : 'Tab');
    if (await done()) return i;
  }
  return -1;
}

/**
 * Find a nearby control: up to 3 Tabs forward, then back past the start for up to 3 more
 * Shift+Tabs. Returns true if `done()` became true.
 */
export async function tabNear(page, done) {
  const fwd = await tabUntil(page, done, { max: 3 });
  if (fwd > 0) return true;
  return (await tabUntil(page, done, { max: 6, back: true })) > 0;
}

/** First visible match among several roles. */
export async function firstVisibleByRole(scope, roles, options) {
  for (const role of roles) {
    const loc = scope.getByRole(role, options).filter({ visible: true });
    if (await loc.count()) return loc.first();
  }
  return null;
}

export async function markSeen(page) {
  await page.evaluate(() => window.__checks.markSeen());
}

/** Text of elements that became visible since markSeen(), excluding `anchor`. */
export async function freshText(page, anchor) {
  const handle = anchor ? await anchor.elementHandle().catch(() => null) : null;
  return page.evaluate((a) => window.__checks.freshText(a).map((e) => window.__checks.text(e)), handle);
}

/** Poll `fn` until it returns truthy or the timeout passes; returns the last value. */
export async function poll(fn, { timeout = 1500, interval = 100 } = {}) {
  const end = Date.now() + timeout;
  let v = await fn();
  while (!v && Date.now() < end) {
    await new Promise((res) => setTimeout(res, interval));
    v = await fn();
  }
  return v;
}

export function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function short(e) {
  return String(e && e.message ? e.message : e).split('\n')[0].slice(0, 160);
}
