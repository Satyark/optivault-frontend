// SUPPORT PAGE FAQ — on /support.
import { axNode, axTexts } from '../lib/ax.mjs';
import { check, hasFocus, markSeen, open, poll, tabUntil } from '../lib/fixtures.mjs';

/**
 * Load /support and tag its questions: disclosure controls (summary or anything with
 * aria-expanded) outside the site navigation; failing that, visible text ending in "?".
 * Returns [{ loc, label }].
 */
async function questions(page, r) {
  const resp = await open(page, '/support');
  if (!resp || resp.status() === 404) r.notBuilt('/support returns 404');
  const list = await page.evaluate(() => {
    const C = window.__checks;
    const outside = (e) => !e.closest('nav, header, footer, [role=navigation], [role=banner], [role=contentinfo], [role=dialog]');
    let qs = [...document.querySelectorAll('summary, [aria-expanded]')].filter((e) => C.isVisible(e) && outside(e));
    if (!qs.length) {
      const leaves = [...document.body.querySelectorAll('*')].filter((e) => C.isVisible(e) && outside(e) &&
        [...e.childNodes].some((c) => c.nodeType === 3 && /\?\s*$/.test(c.textContent.trim())));
      qs = [...new Set(leaves.map((e) => e.closest('button, summary, a[href], [tabindex], [role=button]') || e))];
    }
    C.tag(qs, 'data-checks-q');
    return qs.map((q) => C.text(q).slice(0, 50));
  });
  return list.map((label, i) => ({ loc: page.locator(`[data-checks-q="${i}"]`), label: `Q${i + 1} "${label}"` }));
}

function noQuestions(r) {
  r.assertAll([{ label: 'FAQ', ok: false, why: 'no questions found on /support' }]);
}

/** Press `key` on a question; returns the new text that appeared (handles one that starts open). */
async function openByKey(page, q, key) {
  for (let attempt = 0; attempt < 2; attempt++) {
    await markSeen(page);
    await page.keyboard.press(key);
    const shown = await poll(async () => {
      const h = await q.elementHandle();
      return page.evaluate((a) => window.__checks.freshText(a).map((e) => window.__checks.text(e)).join(' ').slice(0, 60), h);
    }, { timeout: 1500 });
    if (shown) return { shown, attempt };
    await page.waitForTimeout(400);
  }
  return null;
}

check('FAQ-1', async ({ page, r }) => {
  const direct = await open(page, '/support');
  if (!direct || direct.status() === 404) r.notBuilt('/support returns 404');
  const results = [{ label: 'direct load', ok: direct.status() < 400, why: `HTTP ${direct.status()}` }];
  await open(page, '/');
  const link = page.getByRole('link', { name: /support/i }).filter({ visible: true }).first();
  if (!(await link.count())) results.push({ label: 'nav link', ok: false, why: 'no visible link named Support' });
  else {
    await link.click();
    const reached = await page.waitForURL(/\/support\/?(\?|#|$)/, { timeout: 8000 }).then(() => true, () => false);
    await page.waitForLoadState('load');
    const notFound = await page.getByText(/could not be found|^404$/i).filter({ visible: true }).count();
    results.push({ label: 'nav link', ok: reached && !notFound, why: reached ? (notFound ? 'reached a 404 page' : 'reached /support') : `ended at ${page.url()}` });
  }
  r.assertAll(results);
});

check('FAQ-2', async ({ page, r }) => {
  const qs = await questions(page, r);
  if (!qs.length) return noQuestions(r);
  const reached = new Set();
  await tabUntil(page, async () => {
    const i = await page.evaluate(() => {
      const a = document.activeElement;
      if (!a || a === document.body || a === document.documentElement) return null;
      const q = a.closest('[data-checks-q]') || a.querySelector('[data-checks-q]');
      return q ? q.getAttribute('data-checks-q') : null;
    });
    if (i !== null) reached.add(Number(i));
    return reached.size === qs.length;
  }, { max: 150 });
  r.assertAll(qs.map((q, i) => ({ label: q.label, ok: reached.has(i), why: reached.has(i) ? 'reached' : 'Tab never reached it' })));
});

for (const [id, key] of [['FAQ-3', 'Enter'], ['FAQ-4', 'Space']]) {
  check(id, async ({ page, r }) => {
    const qs = await questions(page, r);
    if (!qs.length) return noQuestions(r);
    const results = [];
    for (const q of qs) {
      await q.loc.focus();
      if (!(await hasFocus(q.loc))) { results.push({ label: q.label, ok: false, why: 'cannot take focus' }); continue; }
      const res = await openByKey(page, q.loc, key);
      results.push({ label: q.label, ok: !!res, why: res ? `showed "${res.shown}"${res.attempt ? ' (it started open)' : ''}` : `${key} showed no answer` });
      if (res) { await page.keyboard.press(key); await page.waitForTimeout(500); }
    }
    r.assertAll(results);
  });
}

check('FAQ-5', async ({ page, r }) => {
  const qs = await questions(page, r);
  if (!qs.length) return noQuestions(r);
  const results = [];
  for (const q of qs) {
    const before = (await axNode(q.loc)).props.expanded;
    await q.loc.click();
    await page.waitForTimeout(400);
    const after = (await axNode(q.loc)).props.expanded;
    await q.loc.click();
    await page.waitForTimeout(400);
    const ok = new Set([before, after]).size === 2 && [before, after].every((v) => v === 'true' || v === 'false');
    results.push({ label: q.label, ok, why: `expanded ${before ?? 'not exposed'} → ${after ?? 'not exposed'}` });
  }
  r.assertAll(results);
});

check('FAQ-6', async ({ page, r }) => {
  const qs = await questions(page, r);
  if (!qs.length) return noQuestions(r);
  const results = [];
  for (const q of qs) {
    // Open it and remember what appeared.
    let answer = null;
    for (let attempt = 0; attempt < 2 && !answer; attempt++) {
      await markSeen(page);
      await q.loc.click();
      await page.waitForTimeout(700);
      const h = await q.loc.elementHandle();
      answer = await page.evaluate((a) => {
        const C = window.__checks;
        const roots = C.freshRoots(a);
        if (!roots.length) return null;
        C.tag(roots, 'data-checks-answer');
        const snippets = C.freshText(a).map((e) => [...e.childNodes].find((c) => c.nodeType === 3 && c.textContent.trim().length >= 8))
          .filter(Boolean).map((t) => t.textContent.replace(/\s+/g, ' ').trim().slice(0, 30));
        return { snippets };
      }, h);
    }
    if (!answer) { results.push({ label: q.label, ok: false, why: 'could not open it to find its answer' }); continue; }
    // Close it, then look for the answer on screen and in the accessibility tree.
    await q.loc.click();
    await page.waitForTimeout(900);
    const visible = await page.evaluate(() => [...document.querySelectorAll('[data-checks-answer]')].some((e) => window.__checks.isVisible(e)));
    const tree = await axTexts(page);
    const exposed = answer.snippets.filter((s) => tree.some((t) => t.includes(s)));
    const problems = [];
    if (visible) problems.push('still visible');
    if (exposed.length) problems.push(`still in the accessibility tree ("${exposed[0]}…")`);
    results.push({ label: q.label, ok: !problems.length, why: problems.join('; ') || 'hidden on screen and from assistive tech' });
  }
  r.assertAll(results);
});

check('FAQ-7', async ({ page, r }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const qs = await questions(page, r);
  if (!qs.length) return noQuestions(r);
  const watch = async (action) => {
    await page.evaluate(() => { window.__motion = window.__checks.watchMotion(900); });
    if (action) await action();
    return page.evaluate(() => window.__motion);
  };
  const verdict = (m) => (m.animations.length || m.distinctFrames > 3
    ? { ok: false, why: `${m.animations.length ? `animations: ${m.animations.slice(0, 3).join(', ')}` : ''}${m.distinctFrames > 3 ? ` ${m.distinctFrames} different frames in 0.9 s` : ''}`.trim() }
    : { ok: true, why: 'no motion' });
  const results = [];
  await markSeen(page);
  results.push({ label: 'page at rest', ...verdict(await watch(null)) });
  for (const q of qs.slice(0, 3)) {
    await markSeen(page);
    const opening = await watch(() => q.loc.click());
    results.push({ label: `${q.label} opening`, ...verdict(opening) });
    await page.evaluate(() => {
      const C = window.__checks;
      C.tag(C.freshRoots(null), 'data-checks-watch');
      C.markSeen();
    });
    const closing = await watch(() => q.loc.click());
    results.push({ label: `${q.label} closing`, ...verdict(closing) });
    await page.waitForTimeout(300);
  }
  r.assertAll(results);
});
