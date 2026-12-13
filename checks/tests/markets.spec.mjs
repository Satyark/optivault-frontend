// MARKETS GRID/TABLE SWITCH AND PAGINATION — on /markets.
import { axNode, selectedState } from '../lib/ax.mjs';
import { activeDescription, check, firstVisibleByRole, hasFocus, open, tabNear, tabUntil } from '../lib/fixtures.mjs';

const TOGGLE_ROLES = ['button', 'radio', 'tab', 'switch', 'option'];

async function tableShown(page) {
  return (await page.getByRole('table').filter({ visible: true }).count()) > 0;
}

/**
 * The grid and table view buttons. By accessible name first; if they are unnamed, by
 * what they do: the button that makes a table appear, and the one that takes it away.
 */
async function viewToggles(page, r) {
  await open(page, '/markets');
  const grid = await firstVisibleByRole(page, TOGGLE_ROLES, { name: /grid|card/i });
  const table = await firstVisibleByRole(page, TOGGLE_ROLES, { name: /table|list|row/i });
  if (grid && table) return { grid, table, named: true };

  const candidates = () => page.getByRole('button').filter({ visible: true });
  const skip = /connect|wallet|prev|next|^\s*[<>‹›«»←→]\s*$|page|^\s*\d+\s*$|deposit|supply/i;
  const n = await candidates().count();
  const usable = [];
  for (let i = 0; i < n; i++) {
    const inNav = await candidates().nth(i).evaluate((el) => !!el.closest('nav, header, footer, [role=navigation], [role=banner]'));
    const name = (await axNode(candidates().nth(i))).name;
    if (!inNav && !skip.test(name)) usable.push(i);
  }
  let tableIdx = -1;
  let gridIdx = -1;
  for (const i of usable.slice(0, 8)) {
    await open(page, '/markets');
    const before = await tableShown(page);
    await candidates().nth(i).click();
    await page.waitForTimeout(250);
    const after = await tableShown(page);
    if (!before && after) tableIdx = i;
    if (before && !after) gridIdx = i;
    if (tableIdx >= 0 && gridIdx < 0) {
      for (const j of usable.filter((x) => x !== i).slice(0, 8)) {
        await open(page, '/markets');
        await candidates().nth(i).click();
        await page.waitForTimeout(250);
        await candidates().nth(j).click();
        await page.waitForTimeout(250);
        if (!(await tableShown(page))) { gridIdx = j; break; }
      }
      break;
    }
  }
  await open(page, '/markets');
  if (tableIdx < 0 && gridIdx < 0) r.notBuilt('no grid/table view switch on /markets');
  return {
    grid: grid || (gridIdx >= 0 ? candidates().nth(gridIdx) : null),
    table: table || (tableIdx >= 0 ? candidates().nth(tableIdx) : null),
    named: false,
  };
}

check('MARKETS-1', async ({ page, r }) => {
  const v = await viewToggles(page, r);
  const results = [];
  for (const [label, re] of [['grid', /grid|card/i], ['table', /table|list|row/i]]) {
    if (!v[label]) { results.push({ label: `${label} button`, ok: false, why: 'not found' }); continue; }
    const ax = await axNode(v[label]);
    results.push({ label: `${label} button`, ok: re.test(ax.name), why: `accessible name "${ax.name}"` });
  }
  r.assertAll(results);
});

check('MARKETS-2', async ({ page, r }) => {
  const v = await viewToggles(page, r);
  if (!v.grid || !v.table) return r.assertAll([{ label: 'view buttons', ok: false, why: 'grid or table button not found' }]);
  const state = async () => ({ grid: selectedState(await axNode(v.grid)), table: selectedState(await axNode(v.table)) });
  const fmt = (s) => `grid=${s.grid ?? 'not exposed'}, table=${s.table ?? 'not exposed'}`;
  const inGrid = !(await tableShown(page));
  const s0 = await state();
  await (inGrid ? v.table : v.grid).click();
  await page.waitForTimeout(250);
  const s1 = await state();
  const ok0 = inGrid ? s0.grid === 'true' && s0.table !== 'true' : s0.table === 'true' && s0.grid !== 'true';
  const ok1 = inGrid ? s1.table === 'true' && s1.grid !== 'true' : s1.grid === 'true' && s1.table !== 'true';
  r.assertAll([
    { label: `in ${inGrid ? 'grid' : 'table'} view`, ok: ok0, why: fmt(s0) },
    { label: `after switching to ${inGrid ? 'table' : 'grid'}`, ok: ok1, why: fmt(s1) },
  ]);
});

check('MARKETS-3', async ({ page, r }) => {
  const v = await viewToggles(page, r);
  if (!v.grid || !v.table) return r.assertAll([{ label: 'view buttons', ok: false, why: 'grid or table button not found' }]);
  const steps = await tabUntil(page, async () => (await hasFocus(v.grid)) || (await hasFocus(v.table)), { max: 80 });
  if (steps < 0) return r.assertAll([{ label: 'view buttons', ok: false, why: 'Tab never reached the view buttons' }]);

  async function switchTo(target) {
    const want = target === 'table';
    const other = target === 'table' ? v.grid : v.table;
    const self = v[target];
    for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp']) {
      if (!(await hasFocus(other))) break;
      await page.keyboard.press(k);
      await page.waitForTimeout(200);
      if ((await tableShown(page)) === want) return k;
    }
    if (!(await hasFocus(self))) await tabNear(page, () => hasFocus(self));
    if (!(await hasFocus(self))) return null;
    for (const k of ['Enter', 'Space']) {
      await page.keyboard.press(k);
      await page.waitForTimeout(200);
      if ((await tableShown(page)) === want) return k;
    }
    return null;
  }
  const toTable = await switchTo('table');
  const toGrid = await switchTo('grid');
  r.assertAll([
    { label: 'grid → table', ok: !!toTable, why: toTable ? `with ${toTable}` : `could not switch (focus on ${await activeDescription(page)})` },
    { label: 'table → grid', ok: !!toGrid, why: toGrid ? `with ${toGrid}` : 'could not switch back' },
  ]);
});

/** Previous/next buttons: by name, else by their arrow characters. */
async function pager(page) {
  const prev = await firstVisibleByRole(page, ['button', 'link'], { name: /prev|^\s*[<‹«←]\s*$/i });
  const next = await firstVisibleByRole(page, ['button', 'link'], { name: /next|^\s*[>›»→]\s*$/i });
  return { prev, next };
}

/** Each view in turn: run fn after switching to it with the mouse. */
async function inEachView(page, r, fn) {
  const v = await viewToggles(page, r);
  const results = [];
  for (const view of ['grid', 'table']) {
    await open(page, '/markets');
    if (v[view]) await v[view].click();
    await page.waitForTimeout(250);
    if ((await tableShown(page)) !== (view === 'table')) { results.push({ label: `${view} view`, ok: false, why: 'could not show this view' }); continue; }
    results.push(...(await fn(view)).map((x) => ({ ...x, label: `${view} view: ${x.label}` })));
  }
  return results;
}

check('MARKETS-4', async ({ page, r }) => {
  r.assertAll(await inEachView(page, r, async () => {
    const { prev, next } = await pager(page);
    const out = [];
    for (const [label, loc, re] of [['previous', prev, /prev/i], ['next', next, /next/i]]) {
      if (!loc) { out.push({ label, ok: false, why: 'button not found' }); continue; }
      const ax = await axNode(loc);
      out.push({ label, ok: re.test(ax.name), why: `accessible name "${ax.name}"` });
    }
    return out;
  }));
});

/** How the current page is exposed: aria-current element, or text such as "Page 2 of 4". */
async function currentPageExposed(page, n) {
  return page.evaluate((n) => {
    const hidden = (el) => !!el.closest('[aria-hidden="true"], [hidden]');
    const num = new RegExp(`(^|\\D)${n}(\\D|$)`);
    for (const el of document.querySelectorAll('[aria-current]')) {
      const v = el.getAttribute('aria-current');
      const t = `${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`;
      if (v && v !== 'false' && !hidden(el) && num.test(t)) return `aria-current="${v}" on "${t.trim()}"`;
    }
    const re = new RegExp(`\\bpage\\s*${n}\\b`, 'i');
    // Full text of an element and its descendants (so "<span>Page </span>1" counts),
    // leaving out hidden descendants and non-rendered elements.
    const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);
    const fullText = (el) => [...el.childNodes].map((c) => {
      if (c.nodeType === 3) return c.textContent;
      if (c.nodeType !== 1 || SKIP.has(c.tagName) || c.matches('[aria-hidden="true"], [hidden]')) return '';
      return fullText(c);
    }).join('');
    for (const el of document.querySelectorAll('body *')) {
      if (hidden(el) || SKIP.has(el.tagName)) continue;
      const label = el.getAttribute('aria-label') || '';
      if (re.test(label)) return `text "${label.trim().slice(0, 40)}"`;
      const text = fullText(el).replace(/\s+/g, ' ');
      // Report the innermost element whose own subtree holds the match.
      if (re.test(text) && ![...el.children].some((c) => !hidden(c) && re.test(fullText(c).replace(/\s+/g, ' ')))) {
        return `text "${text.trim().slice(0, 40)}"`;
      }
    }
    return null;
  }, n);
}

check('MARKETS-5', async ({ page, r }) => {
  r.assertAll(await inEachView(page, r, async () => {
    const out = [];
    const first = await currentPageExposed(page, 1);
    out.push({ label: 'page 1', ok: !!first, why: first || 'current page number not announced' });
    const { next } = await pager(page);
    if (next && await next.isEnabled()) {
      await next.click();
      await page.waitForTimeout(250);
      const second = await currentPageExposed(page, 2);
      out.push({ label: 'page 2', ok: !!second, why: second || 'current page number not announced' });
    }
    return out;
  }));
});
