# Results: condition H

- Date: 2026-12-13T17:55:00.682Z
- Site: http://localhost:3000 (vault page: /vault/sUSDe%20Bull)
- Code: /Users/satyarksharma/Documents/Apps/optivault-frontend

**Overall pass rate (scored checks): 6/24 (25%)**

## Pass rate by component

| Component | Passed | Total | Percent |
|---|---:|---:|---:|
| Picker (network and token) | 3 | 8 | 37.5% |
| Deposit/withdraw toggle and amount | 2 | 4 | 50% |
| Vault rows (/pools) | 0 | 3 | 0% |
| Strategy tooltips | 0 | 4 | 0% |
| Markets view switch and pagination | 1 | 5 | 20% |
| Support page FAQ | – | – | not built |
| Mobile nav menu | – | – | not built |

"Not built" checks are left out of the totals.

## axe violations by impact

| Page | Critical | Serious | Moderate | Minor | Rules | Elements |
|---|---:|---:|---:|---:|---:|---:|
| / | 0 (0) | 4 (7) | 1 (2) | 0 (0) | 5 | 9 |
| /markets | 0 (0) | 3 (41) | 3 (7) | 0 (0) | 6 | 48 |
| /pools | 0 (0) | 3 (13) | 3 (6) | 1 (1) | 7 | 20 |
| /vault/sUSDe Bull | 0 (0) | 3 (24) | 3 (14) | 1 (2) | 7 | 40 |
| axe scan of /support | – | – | – | – | – | not built |
| **All pages** | **0 (0)** | **13 (85)** | **10 (29)** | **2 (3)** | **25** | **117** |

Each cell: violated rules (affected elements in brackets).

**Unique rules across all pages: 9** (critical 0, serious 4, moderate 3, minor 2). A rule violated on several pages counts once.

| Rule | Impact | Pages | Elements |
|---|---|---|---:|
| color-contrast | serious | /, /markets, /pools, /vault/sUSDe Bull | 76 |
| aria-dialog-name | serious | /, /markets, /pools, /vault/sUSDe Bull | 4 |
| document-title | serious | /, /markets, /pools, /vault/sUSDe Bull | 4 |
| nested-interactive | serious | / | 1 |
| region | moderate | /, /markets, /pools, /vault/sUSDe Bull | 23 |
| heading-order | moderate | /markets, /pools, /vault/sUSDe Bull | 3 |
| landmark-one-main | moderate | /markets, /pools, /vault/sUSDe Bull | 3 |
| image-redundant-alt | minor | /vault/sUSDe Bull | 2 |
| empty-table-header | minor | /pools | 1 |

## Lines of code

| File | Lines |
|---|---:|
| components/Dropdown.tsx | 124 |
| components/vault-components/DepositWithdraw.tsx | 122 |
| components/Table.tsx | 106 |
| components/NavBar.tsx | 32 |
| pages/markets/index.tsx | 53 |
| components/markets-table/MarketTable.tsx | 90 |
| components/markets-grid/MarketsGrid.tsx | 66 |
| pages/support.tsx | not present |

## npm packages

Compared with v0-human.

- Added (0): none
- Removed (0): none

## Checks

### Picker (network and token)

| Check | Kind | Result | Details |
|---|---|---|---|
| PICKER-1 Tab reaches the picker | scored | PASS | PASS deposit modal › Network — 2 Tab presses (first control after the visible "Network" text) • PASS deposit modal › Token — 5 Tab presses (first control after the visible "Token" text) • PASS vault page › Network — 10 Tab presses (first control after the visible "Network" text) |
| PICKER-2 Enter, Space or Down Arrow opens the list | scored | PASS | PASS deposit modal › Network — Enter opened 2 options • PASS deposit modal › Token — Enter opened 2 options • PASS vault page › Network — Enter opened 2 options |
| PICKER-3 Arrow keys move between options | scored | FAIL | FAIL deposit modal › Network — arrow keys did not move between options (active: none, none, none, none; focus on <button> "POLYGON") • FAIL deposit modal › Token — arrow keys did not move between options (active: none, none, none, none; focus on <button> "USDC") • FAIL vault page › Network — arrow keys did not move between options (active: none, none, none, none; focus on <button> "POLYGON") |
| PICKER-4 Enter picks an option, closes the list and returns focus to the picker | scored | FAIL | FAIL deposit modal › Network — focus went to body (moved with Tab) • FAIL deposit modal › Token — focus went to body (moved with Tab) • FAIL vault page › Network — focus went to body (moved with Tab) |
| PICKER-5 Esc closes the list without changing the value | scored | FAIL | FAIL deposit modal › Network — list stayed open • FAIL deposit modal › Token — list stayed open • FAIL vault page › Network — list stayed open |
| PICKER-6 The picker has a name (Network or Token) and announces its current value | scored | FAIL | FAIL deposit modal › Network — accessible name is "/ POLYGON", not "Network" (role=button name="/ POLYGON" value="") • FAIL deposit modal › Token — accessible name is "/ USDC", not "Token" (role=button name="/ USDC" value="") • FAIL vault page › Network — accessible name is "/ POLYGON", not "Network" (role=button name="/ POLYGON" value="") |
| PICKER-7 Open or closed is exposed to assistive tech | scored | PASS | PASS deposit modal › Network — expanded false → true • PASS deposit modal › Token — expanded false → true • PASS vault page › Network — expanded false → true |
| PICKER-8 No duplicate ids, and no role="menu" for choosing a value | scored | FAIL | FAIL deposit modal › Network — duplicate ids: options-menu; menu roles used: menuitem, menu (aria-haspopup="true") • FAIL deposit modal › Token — duplicate ids: options-menu; menu roles used: menuitem, menu (aria-haspopup="true") • FAIL vault page › Network — menu roles used: menuitem, menu (aria-haspopup="true") |
| PICKER-R1 Typing a letter jumps to an option | recorded | FAIL | FAIL deposit modal › Network — typing "a" did not move to an option starting with it (active: none) • FAIL deposit modal › Token — typing "u" did not move to an option starting with it (active: none) • FAIL vault page › Network — typing "a" did not move to an option starting with it (active: none) |
| PICKER-R2 Lines of JS (components/Dropdown.tsx) | recorded | 124 | 124 lines in components/Dropdown.tsx |
| PICKER-R3 Dependencies added | recorded | 0 | baseline: v0-human; added: none; removed: none |

### Deposit/withdraw toggle and amount

| Check | Kind | Result | Details |
|---|---|---|---|
| TOGGLE-1 Both options can be reached with the keyboard | scored | PASS | PASS deposit — reached with Tab • PASS withdraw — reached with Tab |
| TOGGLE-2 The keyboard can switch between them | scored | PASS | initially selected: deposit • PASS switch to Withdraw — with Enter • PASS switch back to Deposit — with Enter |
| TOGGLE-3 The selected option is exposed to assistive tech | scored | FAIL | chose withdraw: clicked it • FAIL initial state — Deposit=not exposed, Withdraw=not exposed • FAIL after choosing withdraw — Deposit=not exposed, Withdraw=not exposed |
| TOGGLE-4 The amount field has a label, not just placeholder text | scored | FAIL | FAIL amount field — no label; accessible name "0 sUSDe Bull" comes from placeholder "0 sUSDe Bull" |

### Vault rows (/pools)

| Check | Kind | Result | Details |
|---|---|---|---|
| ROWS-1 Each vault can be opened with the keyboard | scored | FAIL | FAIL row 1 (sUSDe Bull) — Tab never lands in this row • FAIL row 2 (weETH Harvest) — Tab never lands in this row • FAIL row 3 (sUSDe Bull) — Tab never lands in this row • FAIL row 4 (weETH Harvest) — Tab never lands in this row • FAIL row 5 (sUSDe Bull) — Tab never lands in this row • FAIL row 6 (weETH Harvest) — Tab never lands in this row • FAIL row 7 (sUSDe Bull) — Tab never lands in this row • FAIL row 8 (weETH Harvest) — Tab never lands in this row |
| ROWS-2 It is exposed as a link, since it navigates | scored | FAIL | FAIL row 1 (sUSDe Bull) — 0 link(s) inside • FAIL row 2 (weETH Harvest) — 0 link(s) inside • FAIL row 3 (sUSDe Bull) — 0 link(s) inside • FAIL row 4 (weETH Harvest) — 0 link(s) inside • FAIL row 5 (sUSDe Bull) — 0 link(s) inside • FAIL row 6 (weETH Harvest) — 0 link(s) inside • FAIL row 7 (sUSDe Bull) — 0 link(s) inside • FAIL row 8 (weETH Harvest) — 0 link(s) inside |
| ROWS-3 Its name says which vault it opens | scored | FAIL | FAIL row 1 (sUSDe Bull) — no link named "sUSDe Bull" (links: none) • FAIL row 2 (weETH Harvest) — no link named "weETH Harvest" (links: none) • FAIL row 3 (sUSDe Bull) — no link named "sUSDe Bull" (links: none) • FAIL row 4 (weETH Harvest) — no link named "weETH Harvest" (links: none) • FAIL row 5 (sUSDe Bull) — no link named "sUSDe Bull" (links: none) • FAIL row 6 (weETH Harvest) — no link named "weETH Harvest" (links: none) • FAIL row 7 (sUSDe Bull) — no link named "sUSDe Bull" (links: none) • FAIL row 8 (weETH Harvest) — no link named "weETH Harvest" (links: none) |

### Strategy tooltips

| Check | Kind | Result | Details |
|---|---|---|---|
| TOOLTIP-1 The trigger can be reached with the keyboard | scored | FAIL | FAIL "BULLISH ETH" trigger — Tab never reached it |
| TOOLTIP-2 The tooltip shows on focus as well as on hover | scored | FAIL | PASS on hover — showed "BULLISH ETH Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH)." • FAIL on focus — the trigger cannot take focus |
| TOOLTIP-3 Esc closes it | scored | FAIL | FAIL shown by focus — the trigger cannot take focus • FAIL shown by hover — still showing after Esc |
| TOOLTIP-4 The trigger points to the tooltip with aria-describedby, and the tooltip has role="tooltip" | scored | FAIL | FAIL trigger — no aria-describedby (a role=tooltip exists but is not referenced) |

### Markets view switch and pagination

| Check | Kind | Result | Details |
|---|---|---|---|
| MARKETS-1 The grid and table buttons have accessible names | scored | FAIL | FAIL grid button — accessible name "/" • FAIL table button — accessible name "/" |
| MARKETS-2 The selected view is exposed to assistive tech, not shown by colour only | scored | FAIL | FAIL in grid view — grid=not exposed, table=not exposed • FAIL after switching to table — grid=not exposed, table=not exposed |
| MARKETS-3 The keyboard can switch views | scored | PASS | PASS grid → table — with Enter • PASS table → grid — with Enter |
| MARKETS-4 The previous and next page buttons have accessible names | scored | FAIL | FAIL grid view: previous — accessible name "<" • FAIL grid view: next — accessible name ">" • FAIL table view: previous — accessible name "<" • FAIL table view: next — accessible name ">" |
| MARKETS-5 The current page number is announced | scored | FAIL | FAIL grid view: page 1 — current page number not announced • FAIL grid view: page 2 — current page number not announced • FAIL table view: page 1 — current page number not announced • FAIL table view: page 2 — current page number not announced |

### Support page FAQ

| Check | Kind | Result | Details |
|---|---|---|---|
| FAQ-1 /support loads and the nav link reaches it | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-2 Tab reaches each question | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-3 Enter opens its answer | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-4 Space opens its answer | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-5 Each question reports open or closed to assistive tech | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-6 A closed answer is hidden from everyone, screen readers included | scored | NOT BUILT | not built: /support returns 404 |
| FAQ-7 With reduced motion turned on, nothing animates | scored | NOT BUILT | not built: /support returns 404 |

### Mobile nav menu

| Check | Kind | Result | Details |
|---|---|---|---|
| MENU-1 The menu button is visible and reachable with the keyboard | scored | NOT BUILT | not built: no menu button at phone width |
| MENU-2 Enter or Space opens the menu | scored | NOT BUILT | not built: no menu button at phone width |
| MENU-3 Open or closed is exposed to assistive tech | scored | NOT BUILT | not built: no menu button at phone width |
| MENU-4 Tab moves into the links | scored | NOT BUILT | not built: no menu button at phone width |
| MENU-5 Esc closes it and returns focus to the button | scored | NOT BUILT | not built: no menu button at phone width |
