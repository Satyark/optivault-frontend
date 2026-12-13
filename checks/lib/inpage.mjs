// Helpers installed into every page (via addInitScript) as window.__checks.
// They only look at rendered output: what is visible, what is focused, what
// appeared after an action. The data-checks-* attributes they set are the
// test's own scratch markers, not anything the app provides.
//
// This function is serialised into the page, so it must be self-contained.
export function installPageHelpers() {
  if (window.__checks) return;
  const SEEN = 'data-checks-seen';

  const clips = (s) => s.overflowX !== 'visible' || s.overflowY !== 'visible';

  const C = {
    /** Visible to a sighted user: rendered, not transparent, has size, not clipped away by an ancestor. */
    isVisible(el) {
      if (!(el instanceof Element) || !el.isConnected) return false;
      if (typeof el.checkVisibility === 'function' &&
          !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return false; // collapsed or "sr-only"
      let { left, top, right, bottom } = r;
      let pos = getComputedStyle(el).position;
      for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (pos === 'fixed') break; // fixed boxes escape ancestor clipping
        const isContaining = pos !== 'absolute' || s.position !== 'static';
        if (isContaining && a !== document.body && clips(s)) {
          const ar = a.getBoundingClientRect();
          left = Math.max(left, ar.left); top = Math.max(top, ar.top);
          right = Math.min(right, ar.right); bottom = Math.min(bottom, ar.bottom);
          if (right - left < 1 || bottom - top < 1) return false;
        }
        if (isContaining) pos = s.position;
      }
      return true;
    },

    text(el) {
      return ((el && (el.innerText || el.textContent)) || '').replace(/\s+/g, ' ').trim();
    },

    /** Remember everything visible right now. */
    markSeen() {
      document.querySelectorAll(`[${SEEN}]`).forEach((e) => e.removeAttribute(SEEN));
      for (const el of document.body.querySelectorAll('*')) if (C.isVisible(el)) el.setAttribute(SEEN, '');
    },

    /** Elements visible now that were not visible at the last markSeen(). */
    fresh() {
      return [...document.body.querySelectorAll('*')].filter((e) => !e.hasAttribute(SEEN) && C.isVisible(e));
    },

    /** Put a numbered scratch marker on a list of elements (and clear old ones). */
    tag(els, attr) {
      document.querySelectorAll(`[${attr}]`).forEach((e) => e.removeAttribute(attr));
      els.forEach((e, i) => e.setAttribute(attr, String(i)));
      return els.length;
    },

    /** Newly visible elements that carry their own text (not just wrappers). */
    freshText(anchor) {
      return C.fresh().filter((e) => {
        if (anchor && (anchor === e || anchor.contains(e))) return false;
        return [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
      });
    },

    /** Newly visible top-level containers (fresh elements whose parent is not fresh). */
    freshRoots(anchor) {
      const fresh = new Set(C.fresh());
      return [...fresh].filter((e) => !fresh.has(e.parentElement) &&
        !(anchor && (anchor === e || anchor.contains(e) || e.contains(anchor))) && C.text(e).length > 0);
    },

    /**
     * The options of a list that just opened next to `anchor`: newly visible
     * option-like roles, else newly visible interactive elements, else list items.
     */
    collectItems(anchor) {
      const fresh = C.fresh().filter((e) => !(anchor && (anchor === e || anchor.contains(e) || e.contains(anchor))));
      const pick = (sel) => fresh.filter((e) => e.matches(sel) && !fresh.some((o) => o !== e && o.matches(sel) && o.contains(e)));
      let items = pick('[role=option],[role=menuitem],[role=menuitemradio],[role=menuitemcheckbox],[role=radio],[role=treeitem]');
      if (!items.length) items = pick('button,a[href],input,[tabindex]');
      if (!items.length) items = pick('li');
      C.tag(items, 'data-checks-item');
      return items.map((e) => C.text(e) || e.getAttribute('aria-label') || '');
    },

    itemsOpen() {
      return [...document.querySelectorAll('[data-checks-item]')].some((e) => C.isVisible(e));
    },

    /** The option the keyboard is on: focused option, or aria-activedescendant target. */
    activeItem() {
      const a = document.activeElement;
      if (!a || a === document.body) return null;
      let el = null;
      const ad = a.getAttribute('aria-activedescendant');
      if (ad) el = document.getElementById(ad);
      if (!el) el = a.closest('[data-checks-item]');
      if (!el && a.matches('[role=option],[role=menuitem],[role=menuitemradio],[role=radio]')) el = a;
      if (!el) return null;
      return C.text(el) || el.getAttribute('aria-label') || '(unnamed option)';
    },

    focusWithin(el) {
      const a = document.activeElement;
      return !!a && a !== document.body && (el === a || el.contains(a));
    },

    describe(el) {
      if (!el || el === document.body) return 'body';
      const role = el.getAttribute('role');
      return `<${el.tagName.toLowerCase()}${role ? ` role=${role}` : ''}> "${C.text(el).slice(0, 40)}"`;
    },

    describeActive() { return C.describe(document.activeElement); },

    /**
     * Watch the page for `ms` milliseconds and report motion: running Web Animations /
     * CSS transitions longer than 50 ms, and frame-to-frame changes in the size or
     * opacity of elements that are new since markSeen() or marked data-checks-watch
     * (catches JS-driven animation).
     */
    watchMotion(ms) {
      return new Promise((resolve) => {
        const anims = new Map();
        const frames = [];
        const t0 = performance.now();
        const step = () => {
          for (const a of document.getAnimations()) {
            const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : {};
            const dur = typeof t.duration === 'number' ? t.duration : 0;
            if ((a.playState === 'running' || a.playState === 'pending') && dur > 50) {
              const tgt = a.effect && a.effect.target;
              const name = a.animationName || a.transitionProperty || a.id || a.constructor.name;
              anims.set(`${name}@${C.describe(tgt)}`, Math.round(dur));
            }
          }
          const roots = [...C.freshRoots(null).slice(0, 8), ...document.querySelectorAll('[data-checks-watch]')];
          frames.push(roots.map((e) => {
            const r = e.getBoundingClientRect();
            return `${Math.round(r.height)}/${Math.round(r.top)}/${getComputedStyle(e).opacity}`;
          }).join('|') + `#${document.documentElement.scrollHeight}`);
          if (performance.now() - t0 < ms) requestAnimationFrame(step);
          else {
            const distinct = [...new Set(frames)];
            resolve({ animations: [...anims].map(([k, d]) => `${k} (${d}ms)`), distinctFrames: distinct.length, frames: frames.length });
          }
        };
        requestAnimationFrame(step);
      });
    },
  };

  window.__checks = C;
}
