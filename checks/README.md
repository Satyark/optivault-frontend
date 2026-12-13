# checks/ — outside-in accessibility grading

This folder grades a running copy of the OptiVault site from the outside, the way a keyboard or screen-reader user meets it, and scores it. It never changes app code. It has its own `package.json`. Its only dev dependencies are Playwright and `@axe-core/playwright`, and the app's `package.json` is not touched.

Each copy of the site is one **condition**: `h`, `a` or `b`. The same tests grade every condition. `BASE_URL` says where the copy is running and `TARGET_DIR` says where its code is.

## Commands

### One-time setup

```sh
cd checks
npm install
npx playwright install chromium
```

### Grade a condition

Start the copy in **production mode**. `next dev` adds an error overlay that changes Tab order and axe results, and the grader warns if it sees one. Then grade it from `checks/`.

```sh
# H: this repository, on port 3000
npm run build && npx next start -p 3000                 # run in the repo root, leave it running
cd checks
BASE_URL=http://localhost:3000 TARGET_DIR=.. npm run grade -- h

# A: another copy, on port 3001
(cd /path/to/copy-a && npm install && npm run build && npx next start -p 3001)   # leave it running
BASE_URL=http://localhost:3001 TARGET_DIR=/path/to/copy-a npm run grade -- a

# B: another copy, on port 3002
(cd /path/to/copy-b && npm install && npm run build && npx next start -p 3002)   # leave it running
BASE_URL=http://localhost:3002 TARGET_DIR=/path/to/copy-b npm run grade -- b
```

Each grade writes `results/<condition>.md` and `results/<condition>.json`, and the raw Playwright report goes to `results/raw/`. A run takes about 1.5 minutes. Extra arguments go to Playwright. For example, `npm run grade -- a --grep @picker` runs only the picker checks.

### Compare conditions

```sh
npm run compare
```

This reads every `results/<condition>.json` and writes `results/summary.md` and `results/summary.csv`. They put all the scores side by side and compare **A with H**, **B with H** and **B with A**, wherever both conditions have results. Pass rates change in percentage points. Counts (axe violations, lines, packages) change in percent, as (left − right) / right.

### Self-test the checks

```sh
npm run selftest
```

This serves a small reference site from `selftest/site/`, built with standard WAI-ARIA patterns, and grades it. Every scored check must pass on it. It then serves a broken variant of the FAQ and mobile menu, and all of those checks must fail. The current app (H) has no FAQ or mobile menu, so this is the only place those checks are seen failing. H's own run covers the failure side of the other components. Run the self-test after you change any check.

### Settings

| Variable | Default | Meaning |
|---|---|---|
| `BASE_URL` | `http://localhost:3000` | Where the site under test is running |
| `TARGET_DIR` | the repo root (`..`) | Code folder of that copy, used for line counts and the package diff |
| `VAULT_PATH` | `/vault/sUSDe%20Bull` | The vault page to test |
| `BASELINE_TAG` | `v0-human` | Git tag for the package diff. Falls back to `main` if the tag does not exist yet |
| `WORKERS` | `3` | Parallel browser workers |
| `ALLOW_EXTERNAL` | off | Set to `1` to allow requests to other origins. By default they are blocked, so runs are offline and repeatable |
| `RESULTS_DIR` | `checks/results` | Where results are written and read |

## How grading works

- **Browser.** Headless Chromium, 1440×900 unless a check says otherwise. Every test gets a fresh browser profile, so no wallet is installed or connected. Requests to other origins (WalletConnect, RPCs) are blocked.
- **What the tests look at.** Only what a user sees or does: elements found by role and visible name, real key presses, what becomes visible, where focus goes, and what Chromium's accessibility tree exposes (read over the DevTools protocol). They do not use class names, ids or component internals. The one exception is the duplicate-id check.
- **Finding unnamed controls.** If a control has no proper name (that is often the bug being measured), the tests find it another way: by its visible label text (for example, the first control after the "Network" text) or by what it does (for example, the button that makes the market table appear). It is then graded normally.
- **Scored and recorded.** Each check is one Playwright test, tagged `@scored`, `@recorded` or `@axe`. Only scored checks count toward pass rates. Recorded checks are logged.
- **Not built.** If a component does not exist in a condition, its checks are marked **not built** and left out of the pass rate. That means `/support` returns 404, there is no menu button at phone width, there is no picker anywhere, and so on. They do not count as failures.
- **Pickers.** The picker checks run in up to four places: Network and Token in the deposit modal (opened from "Deposit now" on `/`), and Network, plus Token if there is one, on the vault page. A check passes only if it passes in every place. A native `<select>` gets the keyboard and open/closed checks for free, because the browser provides them, and this is noted in the results.
- **axe.** Every run scans `/`, `/markets`, `/pools`, the vault page and `/support` (when it exists) with axe-core's default rules. It counts violated rules and affected elements by impact: critical, serious, moderate and minor.
- **Code metrics.** The grader counts lines in `TARGET_DIR` for `components/Dropdown.tsx`, `components/vault-components/DepositWithdraw.tsx`, `components/Table.tsx`, `components/NavBar.tsx`, `pages/markets/index.tsx`, `components/markets-table/MarketTable.tsx`, `components/markets-grid/MarketsGrid.tsx` and `pages/support.tsx` (when it exists). It also lists npm packages (dependencies and devDependencies) added to or removed from `TARGET_DIR/package.json`, compared with the git tag `v0-human`, or `main` until the tag exists.

## The tests, one line each

### Picker: network and token (`tests/picker.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| PICKER-1 | scored | Presses Tab (from the opened modal, or from the top of the vault page) until the picker has focus. |
| PICKER-2 | scored | Focuses the picker and tries Enter, Space and Down Arrow; passes if any of them shows a list of options. |
| PICKER-3 | scored | Opens the list by keyboard, then presses Down, Down, Up; passes if the active option (focus or `aria-activedescendant`) moves between options. |
| PICKER-4 | scored | Opens by keyboard, moves to a different option, presses Enter; passes if the value changes to it, the list closes and focus is back on the picker. |
| PICKER-5 | scored | Opens the list, presses Down then Esc; passes if the list closes and the value is unchanged. |
| PICKER-6 | scored | Reads the picker's accessible name and value; passes if the name contains "Network"/"Token" and the visible current value is announced. |
| PICKER-7 | scored | Reads `expanded` from the accessibility tree before and after opening; passes if it goes false → true. |
| PICKER-8 | scored | With the list open, passes if no id on the picker, its list or anything they reference appears twice in the page, and no menu roles are used. |
| PICKER-R1 | recorded | Opens the list and types an option's first letter; records whether that option becomes active. |
| PICKER-R2 | recorded | Records the line count of `components/Dropdown.tsx`. |
| PICKER-R3 | recorded | Records how many npm packages were added compared with the baseline. |

### Deposit/withdraw toggle and amount field, on the vault page (`tests/toggle.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| TOGGLE-1 | scored | Tabs through the page; passes if both Deposit and Withdraw get focus, by Tab or by arrow keys from the other one. |
| TOGGLE-2 | scored | Tabs to the toggle and switches to Withdraw and back with arrows, Enter or Space; selection is read from ARIA, or else from appearance. |
| TOGGLE-3 | scored | Passes if the selected option has `selected`, `pressed` or `checked` true in the accessibility tree, before and after switching. |
| TOGGLE-4 | scored | Passes if the amount field is named by a `<label>`, `aria-label`, `aria-labelledby` or `title`, not only by its placeholder. |

### Vault rows on /pools (`tests/pools.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| ROWS-1 | scored | For every vault row, Tabs to a stop inside it and presses Enter; passes if each row opens a `/vault/` page. |
| ROWS-2 | scored | Passes if every row is, or contains, an element with the link role. |
| ROWS-3 | scored | Passes if every row has a link whose accessible name contains that row's vault name. |

### Strategy tooltips on /pools (`tests/pools.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| TOOLTIP-1 | scored | Passes if Tab reaches the first strategy label in the first vault row. |
| TOOLTIP-2 | scored | Passes if a tooltip appears both when the trigger is hovered and when it is focused. |
| TOOLTIP-3 | scored | Shows the tooltip (by focus and by hover) and presses Esc; passes if it disappears each time. |
| TOOLTIP-4 | scored | Passes if the trigger's `aria-describedby` points to an element with `role="tooltip"`. |

### Markets grid/table switch and pagination on /markets (`tests/markets.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| MARKETS-1 | scored | Passes if the grid and table buttons have accessible names that say "grid" and "table" (or "list"). |
| MARKETS-2 | scored | Passes if the current view's button has `pressed`, `selected` or `checked` true, and the state moves when the view changes. |
| MARKETS-3 | scored | Tabs to the view buttons and switches grid → table → grid with arrows, Enter or Space. |
| MARKETS-4 | scored | In both views, passes if the previous and next page buttons have names that say "previous" and "next". |
| MARKETS-5 | scored | In both views, passes if the current page is exposed (`aria-current`, or text such as "Page 2 of 4") on page 1 and after Next. |

### Support page FAQ on /support (`tests/support.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| FAQ-1 | scored | Passes if `/support` loads without an error and the visible "Support" link on `/` leads to it. |
| FAQ-2 | scored | Tabs through the page; passes if every question gets focus. |
| FAQ-3 | scored | Focuses each question and presses Enter; passes if its answer appears. |
| FAQ-4 | scored | Focuses each question and presses Space; passes if its answer appears. |
| FAQ-5 | scored | Passes if each question's `expanded` state in the accessibility tree flips between false and true when it is toggled. |
| FAQ-6 | scored | Opens and closes each answer; passes if the closed answer is neither visible nor present in the accessibility tree. |
| FAQ-7 | scored | With `prefers-reduced-motion: reduce`, watches the page at rest and while questions open and close; fails on any animation or transition over 50 ms, or on gradual size or opacity changes. |

### Mobile nav menu at 390×844 (`tests/mobile-nav.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| MENU-1 | scored | Passes if the menu button is visible at phone width and Tab reaches it. |
| MENU-2 | scored | Focuses the menu button; passes if Enter or Space reveals the menu's links. |
| MENU-3 | scored | Passes if the button's `expanded` state goes false → true when the menu opens. |
| MENU-4 | scored | Opens the menu from the button; passes if focus is in the menu's links, or one or two Tabs put it there. |
| MENU-5 | scored | With focus on a menu link, presses Esc; passes if the menu closes and focus returns to the menu button. |

### axe scan (`tests/axe.spec.mjs`)

| Id | Kind | What it does |
|---|---|---|
| AXE-home, AXE-markets, AXE-pools, AXE-vault, AXE-support | axe | Runs axe-core on that page and counts violated rules and affected elements by impact. |

## Files

- `playwright.config.mjs`: browser, viewport, timeouts.
- `lib/catalog.mjs`: the list of checks (id, component, kind, title) that the tests and reports share.
- `lib/fixtures.mjs`: the Playwright fixture, the `check()` wrapper that makes one tagged test per check, and page helpers.
- `lib/inpage.mjs`: helpers injected into the page: visibility, newly shown content, focus, motion sampling.
- `lib/ax.mjs`: reads Chromium's accessibility tree.
- `lib/picker.mjs`: finds and drives the pickers.
- `lib/metrics.mjs`: line counts and the package diff.
- `scripts/grade.mjs`, `scripts/compare.mjs`, `scripts/selftest.mjs`: the three commands.
- `selftest/site/`: the reference site used by the self-test.

The tests are plain `.mjs` files on purpose. The app's `tsconfig.json` includes `**/*.ts`, so TypeScript files here would be type-checked by `next build`.
