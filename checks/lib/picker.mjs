// Finding and driving the network/token pickers, in the deposit modal and on a vault page.
import { VAULT_PATH } from './env.mjs';
import { hasFocus, markSeen, open, poll, short, tabUntil } from './fixtures.mjs';

export const PICKER_PLACES = [
  { where: 'deposit modal', label: 'Network', required: true },
  { where: 'deposit modal', label: 'Token', required: true },
  { where: 'vault page', label: 'Network', required: true },
  { where: 'vault page', label: 'Token', required: false },
];

/** Go to the place a picker lives. Returns the scope to search in. */
export async function goToPlace(page, where) {
  if (where === 'deposit modal') {
    await open(page, '/');
    const trigger = page.getByRole('button', { name: /deposit/i }).filter({ visible: true }).first();
    await trigger.click();
    await page.getByText(/^\s*(network|token)\s*$/i).filter({ visible: true }).first()
      .waitFor({ timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(700); // let the entrance animation finish
    const dialog = page.getByRole('dialog').filter({ visible: true });
    return (await dialog.count()) ? dialog.first() : page.locator('body');
  }
  await open(page, VAULT_PATH);
  return page.locator('body');
}

/**
 * The picker for `label`: a combobox/listbox/button whose accessible name contains the
 * label, or else the first form control that follows the visible label text.
 */
export async function findPicker(scope, label) {
  const re = new RegExp(`\\b${label}\\b`, 'i');
  for (const role of ['combobox', 'listbox', 'button']) {
    const loc = scope.getByRole(role, { name: re }).filter({ visible: true });
    if (await loc.count()) return { loc: loc.first(), how: `${role} named "${label}"` };
  }
  const text = scope.getByText(label, { exact: true }).filter({ visible: true }).first();
  if (!(await text.count())) return null;
  const loc = text.locator('xpath=following::*[self::button or self::select or self::input or @role="combobox" or @role="button" or @role="listbox"][1]');
  if (!(await loc.count())) return null;
  return { loc, how: `first control after the visible "${label}" text` };
}

export async function isNativeSelect(loc) {
  return loc.evaluate((el) => el.tagName === 'SELECT');
}

/** The value the picker shows, without its label. */
export async function shownValue(loc, label) {
  const v = await loc.evaluate((el) => {
    if (el.tagName === 'SELECT') return el.selectedOptions[0]?.textContent || '';
    if (el.tagName === 'INPUT') return el.value;
    return el.innerText || el.textContent || '';
  });
  return v.replace(new RegExp(`\\b${label}\\b:?`, 'i'), '').replace(/\s+/g, ' ').trim();
}

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
export const sameOption = (a, b) => {
  const x = norm(a);
  const y = norm(b);
  return !!x && !!y && (x.includes(y) || y.includes(x));
};

/** Do `action`, then collect the options that appeared. Returns their texts ([] if nothing opened). */
export async function openWith(page, picker, action) {
  await markSeen(page);
  await action();
  return poll(async () => {
    const h = await picker.elementHandle().catch(() => null);
    const items = await page.evaluate((a) => window.__checks.collectItems(a), h);
    return items.length ? items : null;
  }, { timeout: 800 }).then((v) => v || []);
}

export async function listOpen(page) {
  return page.evaluate(() => window.__checks.itemsOpen());
}

export async function activeItem(page) {
  return page.evaluate(() => window.__checks.activeItem());
}

/** Focus the picker and try Enter, Space, Down Arrow in turn. Returns { key, items } or null. */
export async function openWithKeyboard(page, picker) {
  for (const key of ['Enter', 'Space', 'ArrowDown']) {
    await picker.focus();
    if (!(await hasFocus(picker))) return null;
    const items = await openWith(page, picker, () => page.keyboard.press(key));
    if (items.length) return { key, items };
  }
  return null;
}

/**
 * Move the keyboard to an option other than `current`, with arrows, falling back to Tab.
 * Returns the option's text, or null.
 */
export async function moveToOtherOption(page, current) {
  for (const keys of [['ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp'], ['Tab', 'Tab', 'Tab']]) {
    for (const k of keys) {
      await page.keyboard.press(k);
      await page.waitForTimeout(60);
      const a = await activeItem(page);
      if (a && !sameOption(a, current)) return { option: a, via: k };
    }
    if (!(await listOpen(page))) return null;
  }
  return null;
}

/**
 * Run `fn` once per picker place; each place gets a fresh page load. Returns per-place
 * results for Recorder.assertAll. Calls r.notBuilt() when no picker exists anywhere.
 */
export async function eachPicker(page, r, fn) {
  const results = [];
  let found = 0;
  for (const place of PICKER_PLACES) {
    const label = `${place.where} › ${place.label}`;
    let scope;
    try {
      scope = await goToPlace(page, place.where);
    } catch (e) {
      results.push({ label, ok: false, why: `could not open the ${place.where}: ${short(e)}` });
      continue;
    }
    const p = await findPicker(scope, place.label);
    if (!p) {
      if (place.required) results.push({ label, ok: false, why: 'picker not found' });
      continue;
    }
    found++;
    try {
      const native = await isNativeSelect(p.loc);
      const res = await fn({ page, scope, picker: p.loc, how: p.how, native, label: place.label, where: place.where });
      results.push({ label, ...res });
    } catch (e) {
      results.push({ label, ok: false, why: `error: ${short(e)}` });
    }
  }
  if (!found) r.notBuilt('no Network or Token picker found in the deposit modal or on the vault page');
  return results;
}

/** Tab forward until the picker is focused. */
export async function tabToPicker(page, picker, max) {
  return tabUntil(page, () => hasFocus(picker), { max });
}
