// VAULT ROWS and STRATEGY TOOLTIPS — on /pools.
import { axNode } from '../lib/ax.mjs';
import { activeDescription, check, escapeRegExp, hasFocus, markSeen, open, poll, tabUntil } from '../lib/fixtures.mjs';

// ------------------------------------------------------------------ vault rows

/**
 * Each vault on /pools: { name, loc }. Table data rows if there is a table, else links to /vault/.
 * A data row has a cell and no column header, so a header row is never counted, even one
 * that contains a <td>.
 */
async function vaultRows(page, r) {
  await open(page, '/pools');
  const rows = page.getByRole('row')
    .filter({ has: page.getByRole('cell') })
    .filter({ hasNot: page.getByRole('columnheader') })
    .filter({ visible: true });
  const n = await rows.count();
  const out = [];
  for (let i = 0; i < n; i++) {
    const row = rows.nth(i);
    const name = (await row.getByRole('cell').first().innerText()).split('\n').map((s) => s.trim()).filter(Boolean)[0] || '';
    out.push({ name, loc: row, label: `row ${i + 1} (${name})` });
  }
  if (!out.length) {
    const links = page.getByRole('link').filter({ visible: true });
    for (let i = 0; i < await links.count(); i++) {
      const href = (await links.nth(i).getAttribute('href')) || '';
      if (href.includes('/vault/')) {
        const name = (await links.nth(i).innerText()).split('\n')[0].trim();
        out.push({ name, loc: links.nth(i), label: `vault ${out.length + 1} (${name})` });
      }
    }
  }
  if (!out.length) r.notBuilt('no vault rows on /pools');
  return out;
}

check('ROWS-1', async ({ page, r }) => {
  const rows = await vaultRows(page, r);
  // Tag exactly the elements vaultRows() returned, so data-checks-row="i" is rows[i].
  await page.evaluate(() => window.__checks.tag([], 'data-checks-row'));
  for (let i = 0; i < rows.length; i++) await rows[i].loc.evaluate((el, i) => el.setAttribute('data-checks-row', String(i)), i);
  // One pass through the Tab order: which presses land inside which row.
  const stops = new Map();
  for (let i = 1; i <= 150; i++) {
    await page.keyboard.press('Tab');
    const idx = await page.evaluate(() => document.activeElement?.closest('[data-checks-row]')?.getAttribute('data-checks-row') ?? null);
    if (idx !== null) { if (!stops.has(idx)) stops.set(idx, []); stops.get(idx).push(i); }
  }
  const results = [];
  for (let i = 0; i < rows.length; i++) {
    const presses = (stops.get(String(i)) || []).slice(0, 3);
    if (!presses.length) { results.push({ label: rows[i].label, ok: false, why: 'Tab never lands in this row' }); continue; }
    let opened = null;
    for (const n of presses) {
      await open(page, '/pools');
      for (let k = 0; k < n; k++) await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      const ok = await page.waitForURL(/\/vault\//, { timeout: 4000 }).then(() => true, () => false);
      if (ok) { opened = `${n} Tabs + Enter → ${decodeURIComponent(new URL(page.url()).pathname)}`; break; }
    }
    results.push({ label: rows[i].label, ok: !!opened, why: opened || 'Enter on its focusable parts did not open a vault page' });
  }
  r.assertAll(results);
});

check('ROWS-2', async ({ page, r }) => {
  const rows = await vaultRows(page, r);
  const results = [];
  for (const row of rows) {
    const selfRole = (await axNode(row.loc)).role;
    const links = await row.loc.getByRole('link').count();
    results.push({ label: row.label, ok: selfRole === 'link' || links > 0, why: selfRole === 'link' ? 'the row itself is a link' : `${links} link(s) inside` });
  }
  r.assertAll(results);
});

check('ROWS-3', async ({ page, r }) => {
  const rows = await vaultRows(page, r);
  const results = [];
  for (const row of rows) {
    const self = await axNode(row.loc);
    const re = new RegExp(escapeRegExp(row.name), 'i');
    const named = (self.role === 'link' && re.test(self.name)) || (await row.loc.getByRole('link', { name: re }).count()) > 0;
    const names = self.role === 'link' ? [self.name] : await row.loc.getByRole('link').evaluateAll((els) => els.map((e) => e.innerText || e.getAttribute('aria-label') || ''));
    results.push({ label: row.label, ok: named, why: named ? `link name includes "${row.name}"` : `no link named "${row.name}" (links: ${names.map((n) => `"${n.trim()}"`).join(', ') || 'none'})` });
  }
  r.assertAll(results);
});

// ------------------------------------------------------------------ strategy tooltips

/** Triggers in the first vault's Strategy cell: its focusable parts, else its text labels. */
async function strategyTriggers(page, r) {
  await open(page, '/pools');
  const headers = await page.getByRole('columnheader').allInnerTexts();
  const col = headers.findIndex((h) => /strategy/i.test(h));
  if (col < 0) r.notBuilt('no Strategy column on /pools');
  const cell = page.getByRole('row').filter({ has: page.getByRole('cell') }).first().getByRole('cell').nth(col);
  const n = await cell.evaluate((td) => {
    const focusable = [...td.querySelectorAll('button,a[href],[tabindex]:not([tabindex="-1"]),[role=button]')];
    const leaves = [...td.querySelectorAll('*')].filter((e) => [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
    return window.__checks.tag(focusable.length ? focusable : leaves, 'data-checks-trigger');
  });
  if (!n) r.notBuilt('the Strategy cell has no labels');
  return page.locator('[data-checks-trigger]');
}

/** A tooltip is showing: a visible role=tooltip, or new visible text outside the trigger. */
async function tooltipShowing(page, trigger) {
  const h = await trigger.elementHandle();
  return page.evaluate((t) => {
    const C = window.__checks;
    const tip = [...document.querySelectorAll('[role=tooltip]')].find((e) => C.isVisible(e));
    if (tip) return C.text(tip) || '(empty tooltip)';
    const fresh = C.freshText(t);
    return fresh.length ? fresh.map((e) => C.text(e)).join(' ').slice(0, 60) : null;
  }, h);
}

/** Can the trigger take focus? Leaves nothing focused afterwards. */
async function canFocus(page, trigger) {
  await trigger.focus();
  const ok = await hasFocus(trigger);
  await page.evaluate(() => document.activeElement?.blur());
  await page.waitForTimeout(300);
  return ok;
}

async function showBy(page, trigger, how) {
  await page.mouse.move(1, 1);
  await page.waitForTimeout(300);
  await markSeen(page);
  if (how === 'hover') await trigger.hover();
  else await trigger.focus();
  return poll(() => tooltipShowing(page, trigger), { timeout: 1500 });
}

check('TOOLTIP-1', async ({ page, r }) => {
  const triggers = await strategyTriggers(page, r);
  const first = triggers.first();
  const label = (await first.innerText()).trim();
  const steps = await tabUntil(page, () => hasFocus(first), { max: 80 });
  r.assertAll([{ label: `"${label}" trigger`, ok: steps > 0, why: steps > 0 ? `${steps} Tab presses` : 'Tab never reached it' }]);
});

check('TOOLTIP-2', async ({ page, r }) => {
  const trigger = (await strategyTriggers(page, r)).first();
  const hover = await showBy(page, trigger, 'hover');
  await page.mouse.move(1, 1);
  await page.waitForTimeout(400);
  const focused = await canFocus(page, trigger);
  const focus = focused ? await showBy(page, trigger, 'focus') : null;
  r.assertAll([
    { label: 'on hover', ok: !!hover, why: hover ? `showed "${hover}"` : 'nothing appeared' },
    { label: 'on focus', ok: !!focus && focused, why: !focused ? 'the trigger cannot take focus' : focus ? `showed "${focus}"` : 'nothing appeared' },
  ]);
});

check('TOOLTIP-3', async ({ page, r }) => {
  const trigger = (await strategyTriggers(page, r)).first();
  const results = [];
  for (const how of ['focus', 'hover']) {
    if (how === 'focus' && !(await canFocus(page, trigger))) {
      results.push({ label: 'shown by focus', ok: false, why: 'the trigger cannot take focus' });
      continue;
    }
    const shown = await showBy(page, trigger, how);
    if (!shown) { results.push({ label: `shown by ${how}`, ok: false, why: 'tooltip did not show' }); continue; }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    const still = await tooltipShowing(page, trigger);
    results.push({ label: `shown by ${how}`, ok: !still, why: still ? 'still showing after Esc' : 'closed on Esc' });
  }
  r.assertAll(results);
});

check('TOOLTIP-4', async ({ page, r }) => {
  const trigger = (await strategyTriggers(page, r)).first();
  const shown = (await canFocus(page, trigger)) ? await showBy(page, trigger, 'focus') : await showBy(page, trigger, 'hover');
  const info = await trigger.evaluate((el) => {
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
    return { ids, roles: targets.map((t) => t.getAttribute('role')), anyTooltip: !!document.querySelector('[role=tooltip]') };
  });
  const ax = await axNode(trigger);
  const ok = info.roles.includes('tooltip');
  r.assertAll([{
    label: 'trigger',
    ok,
    why: ok ? `aria-describedby → role=tooltip (description "${ax.description}")`
      : info.ids.length ? `aria-describedby points to roles ${info.roles.join(', ') || '(missing elements)'}`
        : `no aria-describedby${info.anyTooltip ? ' (a role=tooltip exists but is not referenced)' : ''}${shown ? '' : '; tooltip did not show'}`,
  }]);
});
