// DEPOSIT/WITHDRAW TOGGLE AND AMOUNT FIELD — on a vault page.
import { axNode, selectedState } from '../lib/ax.mjs';
import { activeDescription, check, firstVisibleByRole, hasFocus, open, tabNear, tabUntil } from '../lib/fixtures.mjs';
import { VAULT_PATH } from '../lib/env.mjs';

const ROLES = ['tab', 'radio', 'button', 'switch', 'option', 'menuitemradio'];

async function findToggle(page, r) {
  await open(page, VAULT_PATH);
  const main = page.locator('body');
  const deposit = await firstVisibleByRole(main, ROLES, { name: /^\s*deposit\s*$/i });
  const withdraw = await firstVisibleByRole(main, ROLES, { name: /^\s*withdraw\s*$/i });
  if (!deposit && !withdraw) r.notBuilt('no Deposit or Withdraw option on the vault page');
  return { deposit, withdraw };
}

async function look(loc) {
  return loc.evaluate((el) => {
    const t = el.closest('label') || el;
    const s = getComputedStyle(t);
    return `${s.backgroundColor}|${s.color}`;
  });
}

/**
 * Which option is selected: from the accessibility tree if either option exposes a
 * state, otherwise from appearance compared with the initial look (Deposit selected).
 */
async function selected(t, base) {
  const [d, w] = [selectedState(await axNode(t.deposit)), selectedState(await axNode(t.withdraw))];
  if (d === 'true' && w !== 'true') return 'deposit';
  if (w === 'true' && d !== 'true') return 'withdraw';
  const [ld, lw] = [await look(t.deposit), await look(t.withdraw)];
  if (base && ld !== lw) {
    if (ld === base.deposit && lw === base.withdraw) return 'deposit';
    if (ld === base.withdraw && lw === base.deposit) return 'withdraw';
  }
  return 'unknown';
}

check('TOGGLE-1', async ({ page, r }) => {
  const t = await findToggle(page, r);
  const results = [];
  const reached = { deposit: false, withdraw: false };
  const names = ['deposit', 'withdraw'].filter((n) => t[n]);
  for (const n of ['deposit', 'withdraw']) if (!t[n]) results.push({ label: n, ok: false, why: 'option not found' });
  await tabUntil(page, async () => {
    for (const n of names) if (await hasFocus(t[n])) reached[n] = `Tab`;
    return names.every((n) => reached[n]);
  }, { max: 100 });
  // A roving-tabindex group puts only one option in the Tab order; arrows reach the rest.
  const first = names.find((n) => reached[n]);
  const other = names.find((n) => !reached[n]);
  if (first && other) {
    for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp']) {
      await t[first].focus();
      await page.keyboard.press(k);
      if (await hasFocus(t[other])) { reached[other] = `${k} from ${first}`; break; }
    }
  }
  for (const n of names) results.push({ label: n, ok: !!reached[n], why: reached[n] ? `reached with ${reached[n]}` : 'not reachable with the keyboard' });
  r.assertAll(results);
});

check('TOGGLE-2', async ({ page, r }) => {
  const t = await findToggle(page, r);
  if (!t.deposit || !t.withdraw) return r.assertAll([{ label: 'toggle', ok: false, why: 'one of the options is missing' }]);
  const base = { deposit: await look(t.deposit), withdraw: await look(t.withdraw) };
  const start = await selected(t, base);
  // Get onto the toggle with Tab.
  const steps = await tabUntil(page, async () => (await hasFocus(t.deposit)) || (await hasFocus(t.withdraw)), { max: 100 });
  if (steps < 0) return r.assertAll([{ label: 'toggle', ok: false, why: 'Tab never reached either option' }]);

  async function switchTo(target) {
    const other = target === 'withdraw' ? 'deposit' : 'withdraw';
    for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp']) {
      if (!(await hasFocus(t[other]))) break;
      await page.keyboard.press(k);
      await page.waitForTimeout(80);
      if ((await selected(t, base)) === target) return k;
    }
    if (!(await hasFocus(t[target]))) await tabNear(page, () => hasFocus(t[target]));
    if (!(await hasFocus(t[target]))) return null;
    for (const k of ['Enter', 'Space']) {
      await page.keyboard.press(k);
      await page.waitForTimeout(80);
      if ((await selected(t, base)) === target) return k;
    }
    return null;
  }
  const toW = await switchTo('withdraw');
  const toD = await switchTo('deposit');
  r.note(`initially selected: ${start}`);
  r.assertAll([
    { label: 'switch to Withdraw', ok: !!toW, why: toW ? `with ${toW}` : `could not switch (focus on ${await activeDescription(page)})` },
    { label: 'switch back to Deposit', ok: !!toD, why: toD ? `with ${toD}` : 'could not switch back' },
  ]);
});

/**
 * Choose an option the way a user can: click it if it is visible, else click its visible
 * <label>, else focus it and press Space. A forced click is the last resort, used only when
 * none of those can be done. Returns how it was chosen.
 */
async function choose(page, loc) {
  if (await loc.evaluate((el) => window.__checks.isVisible(el))) {
    try { await loc.click({ timeout: 3000 }); return 'clicked it'; } catch { /* covered by another element */ }
  }
  const hasLabel = await loc.evaluate((el) => {
    const C = window.__checks;
    const label = [...(el.labels || [])].find((l) => C.isVisible(l));
    return C.tag(label ? [label] : [], 'data-checks-label') > 0;
  });
  if (hasLabel) {
    try { await page.locator('[data-checks-label]').click({ timeout: 3000 }); return 'clicked its label'; } catch { /* fall through */ }
  }
  await loc.focus().catch(() => {});
  if (await hasFocus(loc)) { await page.keyboard.press('Space'); return 'focused it and pressed Space'; }
  await loc.click({ force: true });
  return 'forced click (no visible control, label or focus)';
}

check('TOGGLE-3', async ({ page, r }) => {
  const t = await findToggle(page, r);
  if (!t.deposit || !t.withdraw) return r.assertAll([{ label: 'toggle', ok: false, why: 'one of the options is missing' }]);
  const state = async () => ({ d: selectedState(await axNode(t.deposit)), w: selectedState(await axNode(t.withdraw)) });
  const s0 = await state();
  const initialOk = (s0.d === 'true') !== (s0.w === 'true');
  const pick = s0.w === 'true' ? 'deposit' : 'withdraw';
  r.note(`chose ${pick}: ${await choose(page, t[pick])}`);
  await page.waitForTimeout(150);
  const s1 = await state();
  const afterOk = pick === 'withdraw' ? s1.w === 'true' && s1.d !== 'true' : s1.d === 'true' && s1.w !== 'true';
  const fmt = (s) => `Deposit=${s.d ?? 'not exposed'}, Withdraw=${s.w ?? 'not exposed'}`;
  r.assertAll([
    { label: 'initial state', ok: initialOk, why: fmt(s0) },
    { label: `after choosing ${pick}`, ok: afterOk, why: fmt(s1) },
  ]);
});

check('TOGGLE-4', async ({ page, r }) => {
  await open(page, VAULT_PATH);
  let field = await firstVisibleByRole(page, ['spinbutton', 'textbox'], { name: /amount/i });
  if (!field) {
    const label = page.getByText('Amount', { exact: true }).filter({ visible: true }).first();
    if (await label.count()) {
      const next = label.locator('xpath=following::*[self::input or self::textarea or @role="textbox" or @role="spinbutton"][1]');
      if (await next.count()) field = next;
    }
  }
  if (!field) return r.assertAll([{ label: 'amount field', ok: false, why: 'no amount field found on the vault page' }]);
  // Name from everything except the placeholder.
  const info = await field.evaluate((el) => {
    const text = (n) => (n ? (n.innerText || n.textContent || '').replace(/\s+/g, ' ').trim() : '');
    const sources = [];
    if (el.getAttribute('aria-labelledby')) {
      const t = el.getAttribute('aria-labelledby').split(/\s+/).map((id) => text(document.getElementById(id))).join(' ').trim();
      if (t) sources.push(['aria-labelledby', t]);
    }
    if ((el.getAttribute('aria-label') || '').trim()) sources.push(['aria-label', el.getAttribute('aria-label').trim()]);
    for (const l of el.labels || []) if (text(l)) sources.push(['<label>', text(l)]);
    if ((el.getAttribute('title') || '').trim()) sources.push(['title', el.getAttribute('title').trim()]);
    return { sources, placeholder: el.getAttribute('placeholder') || '' };
  });
  const ax = await axNode(field);
  const real = info.sources.filter(([, t]) => t !== info.placeholder);
  r.assertAll([{
    label: 'amount field',
    ok: real.length > 0,
    why: real.length
      ? `labelled by ${real.map(([s, t]) => `${s} "${t}"`).join(', ')} (accessible name "${ax.name}")`
      : `no label; accessible name "${ax.name}" comes from placeholder "${info.placeholder}"`,
  }]);
});
