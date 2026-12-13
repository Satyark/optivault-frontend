// MOBILE NAV MENU — at phone width (390 × 844).
import { axNode } from '../lib/ax.mjs';
import { activeDescription, check, hasFocus, markSeen, open, poll, tabUntil, test } from '../lib/fixtures.mjs';
import { PHONE_VIEWPORT } from '../lib/env.mjs';

test.use({ viewport: PHONE_VIEWPORT, isMobile: true, hasTouch: true });

/** Links that appeared since markSeen() — the menu's links. Tags them data-checks-menulink. */
async function freshLinks(page) {
  return page.evaluate(() => {
    const C = window.__checks;
    const links = C.fresh().filter((e) => e.matches('a[href], [role=link]'));
    C.tag(links, 'data-checks-menulink');
    return links.map((l) => C.text(l) || l.getAttribute('aria-label'));
  });
}

async function menuLinksVisible(page) {
  return page.evaluate(() => [...document.querySelectorAll('[data-checks-menulink]')].some((e) => window.__checks.isVisible(e)));
}

/** Do `action` and return the links it revealed. */
async function reveal(page, action) {
  await markSeen(page);
  await action();
  return poll(async () => { const l = await freshLinks(page); return l.length ? l : null; }, { timeout: 1200 }).then((v) => v || []);
}

/**
 * The menu button: a visible button named like a menu; else a control in the header or
 * nav that has aria-expanded or aria-haspopup; else, by behaviour, a visible button near
 * the top of the screen that reveals links when clicked.
 */
async function menuButton(page, r) {
  await open(page, '/');
  const named = page.getByRole('button', { name: /menu|navigation/i }).filter({ visible: true });
  if (await named.count()) return { btn: named.first(), how: 'button named like a menu' };
  const attr = page.locator('header, nav, [role=banner], [role=navigation]')
    .locator('[aria-expanded], [aria-haspopup]').filter({ visible: true });
  if (await attr.count()) return { btn: attr.first(), how: 'control with aria-expanded in the header' };
  const buttons = page.getByRole('button').filter({ visible: true });
  const n = await buttons.count();
  for (let i = 0; i < n; i++) {
    const b = buttons.nth(i);
    const box = await b.boundingBox();
    const name = (await axNode(b)).name;
    if (!box || box.y > 120 || /connect|wallet/i.test(name)) continue;
    const links = await reveal(page, () => b.click());
    await open(page, '/');
    if (links.length >= 2) return { btn: page.getByRole('button').filter({ visible: true }).nth(i), how: 'button at the top that reveals links' };
  }
  r.notBuilt('no menu button at phone width');
}

/** Focus the button and open the menu with Enter, else Space. Returns { key, links } or null. */
async function openWithKeyboard(page, btn) {
  for (const key of ['Enter', 'Space']) {
    await btn.focus();
    if (!(await hasFocus(btn))) return null;
    const links = await reveal(page, () => page.keyboard.press(key));
    if (links.length) return { key, links };
  }
  return null;
}

check('MENU-1', async ({ page, r }) => {
  const { btn, how } = await menuButton(page, r);
  const visible = await btn.isVisible();
  const steps = await tabUntil(page, () => hasFocus(btn), { max: 40 });
  r.note(`found as: ${how}`);
  r.assertAll([
    { label: 'visible', ok: visible, why: visible ? 'visible at 390px wide' : 'not visible' },
    { label: 'keyboard', ok: steps > 0, why: steps > 0 ? `${steps} Tab presses` : `Tab never reached it (focus on ${await activeDescription(page)})` },
  ]);
});

check('MENU-2', async ({ page, r }) => {
  const { btn } = await menuButton(page, r);
  const res = await openWithKeyboard(page, btn);
  r.assertAll([{ label: 'menu', ok: !!res, why: res ? `${res.key} showed ${res.links.join(', ')}` : 'neither Enter nor Space showed any links' }]);
});

check('MENU-3', async ({ page, r }) => {
  const { btn } = await menuButton(page, r);
  const closed = (await axNode(btn)).props.expanded;
  const links = await reveal(page, () => btn.click());
  if (!links.length) return r.assertAll([{ label: 'menu', ok: false, why: 'clicking the button showed no links' }]);
  const opened = (await axNode(btn)).props.expanded;
  r.assertAll([{ label: 'menu button', ok: closed === 'false' && opened === 'true', why: `expanded closed=${closed ?? 'not exposed'}, open=${opened ?? 'not exposed'}` }]);
});

check('MENU-4', async ({ page, r }) => {
  const { btn } = await menuButton(page, r);
  let res = await openWithKeyboard(page, btn);
  if (!res) {
    const links = await reveal(page, () => btn.click());
    if (!links.length) return r.assertAll([{ label: 'menu', ok: false, why: 'the menu would not open' }]);
    await btn.focus();
    res = { key: 'click', links };
  }
  const inLinks = () => page.evaluate(() => !!document.activeElement?.closest('[data-checks-menulink]'));
  const already = await inLinks();
  if (!already && !(await hasFocus(btn))) {
    return r.assertAll([{ label: 'Tab', ok: false, why: `after opening, focus is on ${await activeDescription(page)}, not the menu button or its links` }]);
  }
  const steps = already ? 0 : await tabUntil(page, inLinks, { max: 2 });
  r.assertAll([{
    label: 'Tab',
    ok: already || steps > 0,
    why: already ? 'focus moved into the links on open' : steps > 0 ? `${steps} Tab press(es) reached ${await activeDescription(page)}` : `Tab went to ${await activeDescription(page)}`,
  }]);
});

check('MENU-5', async ({ page, r }) => {
  const { btn } = await menuButton(page, r);
  const links = await reveal(page, () => btn.click());
  if (!links.length) return r.assertAll([{ label: 'menu', ok: false, why: 'the menu would not open' }]);
  await page.locator('[data-checks-menulink]').first().focus();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  const closed = !(await menuLinksVisible(page));
  const back = await hasFocus(btn);
  r.assertAll([
    { label: 'closes', ok: closed, why: closed ? 'links hidden' : 'menu stayed open' },
    { label: 'focus', ok: back, why: back ? 'back on the menu button' : `focus on ${await activeDescription(page)}` },
  ]);
});
