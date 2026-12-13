// PICKER: network and token — run in the deposit modal (Network, Token) and on a vault page.
import { axNode } from '../lib/ax.mjs';
import { activeDescription, check, hasFocus, poll } from '../lib/fixtures.mjs';
import { lineCounts, packageDiff } from '../lib/metrics.mjs';
import {
  activeItem, eachPicker, listOpen, moveToOtherOption, openWith, openWithKeyboard,
  sameOption, shownValue, tabToPicker,
} from '../lib/picker.mjs';

const NATIVE = { ok: true, why: 'native <select>: the browser provides this behaviour' };

check('PICKER-1', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, where, how }) => {
    // In the modal, start from wherever focus is after opening it; on the page, from the top.
    const steps = await tabToPicker(page, picker, where === 'deposit modal' ? 40 : 100);
    return steps > 0
      ? { ok: true, why: `${steps} Tab presses (${how})` }
      : { ok: false, why: `Tab never reached it; focus was on ${await activeDescription(page)}` };
  }));
});

check('PICKER-2', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native }) => {
    if (native) return NATIVE;
    const opened = await openWithKeyboard(page, picker);
    return opened
      ? { ok: true, why: `${opened.key} opened ${opened.items.length} options` }
      : { ok: false, why: 'none of Enter, Space, Down Arrow showed a list of options' };
  }));
});

check('PICKER-3', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native }) => {
    if (native) return NATIVE;
    const opened = await openWithKeyboard(page, picker);
    if (!opened) return { ok: false, why: 'list did not open from the keyboard' };
    const seen = [await activeItem(page)];
    for (const k of ['ArrowDown', 'ArrowDown', 'ArrowUp']) {
      await page.keyboard.press(k);
      await page.waitForTimeout(60);
      seen.push(await activeItem(page));
    }
    const distinct = [...new Set(seen.filter(Boolean))];
    return distinct.length >= 2
      ? { ok: true, why: `active option went ${seen.map((s) => s || '–').join(' → ')}` }
      : { ok: false, why: `arrow keys did not move between options (active: ${seen.map((s) => s || 'none').join(', ')}; focus on ${await activeDescription(page)})` };
  }));
});

check('PICKER-4', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native, label }) => {
    if (native) return NATIVE;
    const before = await shownValue(picker, label);
    const opened = await openWithKeyboard(page, picker);
    if (!opened) return { ok: false, why: 'list did not open from the keyboard' };
    const target = await moveToOtherOption(page, before);
    if (!target) return { ok: false, why: `could not move the keyboard to an option other than "${before}"` };
    await page.keyboard.press('Enter');
    await page.waitForTimeout(250);
    const after = await shownValue(picker, label).catch(() => '');
    const closed = !(await listOpen(page));
    const focused = await poll(() => hasFocus(picker), { timeout: 600 });
    const problems = [];
    if (!sameOption(after, target.option)) problems.push(`value is "${after}", expected "${target.option}"`);
    if (!closed) problems.push('list stayed open');
    if (!focused) problems.push(`focus went to ${await activeDescription(page)}`);
    return problems.length
      ? { ok: false, why: problems.join('; ') + ` (moved with ${target.via})` }
      : { ok: true, why: `"${before}" → "${after}" (moved with ${target.via})` };
  }));
});

check('PICKER-5', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native, label }) => {
    if (native) return NATIVE;
    const before = await shownValue(picker, label);
    const items = await openWith(page, picker, () => picker.click());
    if (!items.length) return { ok: false, why: 'list did not open on click' };
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    const closed = !(await listOpen(page));
    const after = await shownValue(picker, label).catch(() => '');
    const problems = [];
    if (!closed) problems.push('list stayed open');
    if (!sameOption(after, before)) problems.push(`value changed "${before}" → "${after}"`);
    return problems.length ? { ok: false, why: problems.join('; ') } : { ok: true };
  }));
});

check('PICKER-6', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, label }) => {
    const ax = await axNode(picker);
    const value = await shownValue(picker, label);
    const exposed = `${ax.name} ${ax.value} ${ax.description}`;
    const problems = [];
    if (!new RegExp(`\\b${label}\\b`, 'i').test(ax.name)) problems.push(`accessible name is "${ax.name}", not "${label}"`);
    if (!value) problems.push('no visible current value');
    else if (!exposed.toLowerCase().includes(value.toLowerCase())) problems.push(`current value "${value}" is not announced`);
    const desc = `role=${ax.role} name="${ax.name}" value="${ax.value}"`;
    return problems.length ? { ok: false, why: `${problems.join('; ')} (${desc})` } : { ok: true, why: desc };
  }));
});

check('PICKER-7', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native }) => {
    if (native) return NATIVE;
    const closed = (await axNode(picker)).props.expanded;
    let items = await openWith(page, picker, () => picker.click());
    if (!items.length) items = (await openWithKeyboard(page, picker))?.items || [];
    if (!items.length) return { ok: false, why: 'list could not be opened' };
    const opened = (await axNode(picker)).props.expanded;
    return closed === 'false' && opened === 'true'
      ? { ok: true, why: 'expanded false → true' }
      : { ok: false, why: `expanded state closed=${closed ?? 'not exposed'}, open=${opened ?? 'not exposed'}` };
  }));
});

check('PICKER-8', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native }) => {
    if (!native) {
      let items = await openWith(page, picker, () => picker.click());
      if (!items.length) items = (await openWithKeyboard(page, picker))?.items || [];
    }
    // Ids on the picker, its open list and anything they reference, checked against the whole page.
    const found = await picker.evaluate((p) => {
      const els = new Set([p, ...p.querySelectorAll('*')]);
      for (const item of document.querySelectorAll('[data-checks-item]')) {
        for (let a = item; a && !a.contains(p); a = a.parentElement) { els.add(a); a.querySelectorAll('*').forEach((d) => els.add(d)); }
      }
      const ids = new Set();
      const refs = ['aria-labelledby', 'aria-describedby', 'aria-controls', 'aria-activedescendant', 'aria-owns'];
      for (const el of els) {
        if (el.id) ids.add(el.id);
        for (const at of refs) (el.getAttribute(at) || '').split(/\s+/).filter(Boolean).forEach((i) => ids.add(i));
      }
      const dupes = [...ids].filter((id) => document.querySelectorAll(`[id="${CSS.escape(id)}"]`).length > 1);
      const menuRoles = [...els].map((el) => el.getAttribute('role')).filter((role) => /^(menu|menubar|menuitem|menuitemradio|menuitemcheckbox)$/.test(role || ''));
      return { dupes, menuRoles: [...new Set(menuRoles)], haspopup: p.getAttribute('aria-haspopup') };
    });
    const problems = [];
    if (found.dupes.length) problems.push(`duplicate ids: ${found.dupes.join(', ')}`);
    if (found.menuRoles.length) problems.push(`menu roles used: ${found.menuRoles.join(', ')}`);
    const extra = found.haspopup ? ` (aria-haspopup="${found.haspopup}")` : '';
    return problems.length ? { ok: false, why: problems.join('; ') + extra } : { ok: true, why: `no duplicate ids, no menu roles${extra}` };
  }));
});

// ------------------------------------------------------------------ recorded only

check('PICKER-R1', async ({ page, r }) => {
  r.assertAll(await eachPicker(page, r, async ({ picker, native, label }) => {
    if (native) return { ok: true, why: 'native <select> (browser type-ahead)' };
    const current = await shownValue(picker, label);
    let items = await openWith(page, picker, () => picker.click());
    if (!items.length) items = (await openWithKeyboard(page, picker))?.items || [];
    if (!items.length) return { ok: false, why: 'list could not be opened' };
    const target = items.find((t) => /^[a-z]/i.test(t.trim()) && !sameOption(t, current));
    if (!target) return { ok: false, why: `no other option starting with a letter among ${items.join(', ')}` };
    await page.keyboard.press(target.trim()[0].toLowerCase());
    await page.waitForTimeout(200);
    const active = await activeItem(page);
    const value = await shownValue(picker, label).catch(() => '');
    // Type-ahead goes to the next option starting with the letter, so any such option other than the current one counts.
    const letter = target.trim()[0].toLowerCase();
    const landed = [active, value].find((x) => x && x.trim().toLowerCase().startsWith(letter) && !sameOption(x, current));
    return landed
      ? { ok: true, why: `typing "${letter}" went to ${landed}` }
      : { ok: false, why: `typing "${letter}" did not move to an option starting with it (active: ${active || 'none'})` };
  }));
});

check('PICKER-R2', async ({ r }) => {
  const n = lineCounts()['components/Dropdown.tsx'];
  r.value(n);
  r.note(n == null ? 'components/Dropdown.tsx not present' : `${n} lines in components/Dropdown.tsx`);
});

check('PICKER-R3', async ({ r }) => {
  const d = packageDiff();
  r.value(d.added.length);
  r.note(`baseline: ${d.baselineRef}; added: ${d.added.join(', ') || 'none'}; removed: ${d.removed.join(', ') || 'none'}`);
});
