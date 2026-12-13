# Results: condition B

- Date: 2026-12-13T17:50:04.435Z
- Site: http://localhost:3002 (vault page: /vault/sUSDe%20Bull)
- Code: /Users/satyarksharma/Documents/Apps/ai-mwg

**Overall pass rate (scored checks): 34/36 (94.4%)**

## Pass rate by component

| Component | Passed | Total | Percent |
|---|---:|---:|---:|
| Picker (network and token) | 8 | 8 | 100% |
| Deposit/withdraw toggle and amount | 4 | 4 | 100% |
| Vault rows (/pools) | 3 | 3 | 100% |
| Strategy tooltips | 3 | 4 | 75% |
| Markets view switch and pagination | 5 | 5 | 100% |
| Support page FAQ | 6 | 7 | 85.7% |
| Mobile nav menu | 5 | 5 | 100% |

"Not built" checks are left out of the totals.

## axe violations by impact

| Page | Critical | Serious | Moderate | Minor | Rules | Elements |
|---|---:|---:|---:|---:|---:|---:|
| / | 0 (0) | 3 (3) | 1 (1) | 0 (0) | 4 | 4 |
| /markets | 0 (0) | 3 (37) | 3 (6) | 0 (0) | 6 | 43 |
| /pools | 0 (0) | 3 (9) | 3 (32) | 0 (0) | 6 | 41 |
| /vault/sUSDe Bull | 0 (0) | 3 (20) | 3 (13) | 0 (0) | 6 | 33 |
| /support | 0 (0) | 2 (7) | 2 (2) | 0 (0) | 4 | 9 |
| **All pages** | **0 (0)** | **14 (76)** | **12 (54)** | **0 (0)** | **26** | **130** |

Each cell: violated rules (affected elements in brackets).

**Unique rules across all pages: 7** (critical 0, serious 4, moderate 3, minor 0). A rule violated on several pages counts once.

| Rule | Impact | Pages | Elements |
|---|---|---|---:|
| color-contrast | serious | /markets, /pools, /vault/sUSDe Bull, /support | 66 |
| aria-dialog-name | serious | /, /markets, /pools, /vault/sUSDe Bull, /support | 5 |
| document-title | serious | /, /markets, /pools, /vault/sUSDe Bull | 4 |
| nested-interactive | serious | / | 1 |
| region | moderate | /, /markets, /pools, /vault/sUSDe Bull, /support | 47 |
| landmark-one-main | moderate | /markets, /pools, /vault/sUSDe Bull, /support | 4 |
| heading-order | moderate | /markets, /pools, /vault/sUSDe Bull | 3 |

## Lines of code

| File | Lines |
|---|---:|
| components/Dropdown.tsx | 253 |
| components/vault-components/DepositWithdraw.tsx | 154 |
| components/Table.tsx | 142 |
| components/NavBar.tsx | 185 |
| pages/markets/index.tsx | 54 |
| components/markets-table/MarketTable.tsx | 91 |
| components/markets-grid/MarketsGrid.tsx | 67 |
| pages/support.tsx | 86 |

## npm packages

Compared with v0-human.

- Added (0): none
- Removed (0): none

## Checks

### Picker (network and token)

| Check | Kind | Result | Details |
|---|---|---|---|
| PICKER-1 Tab reaches the picker | scored | PASS | PASS deposit modal › Network — 2 Tab presses (button named "Network") • PASS deposit modal › Token — 5 Tab presses (button named "Token") • PASS vault page › Network — 12 Tab presses (button named "Network") |
| PICKER-2 Enter, Space or Down Arrow opens the list | scored | PASS | PASS deposit modal › Network — Enter opened 2 options • PASS deposit modal › Token — Enter opened 2 options • PASS vault page › Network — Enter opened 2 options |
| PICKER-3 Arrow keys move between options | scored | PASS | PASS deposit modal › Network — active option went POLYGON → ARBITRUM → ARBITRUM → POLYGON • PASS deposit modal › Token — active option went USDC → USDT → USDT → USDC • PASS vault page › Network — active option went POLYGON → ARBITRUM → ARBITRUM → POLYGON |
| PICKER-4 Enter picks an option, closes the list and returns focus to the picker | scored | PASS | PASS deposit modal › Network — "POLYGON" → "ARBITRUM" (moved with ArrowDown) • PASS deposit modal › Token — "USDC" → "USDT" (moved with ArrowDown) • PASS vault page › Network — "POLYGON" → "ARBITRUM" (moved with ArrowDown) |
| PICKER-5 Esc closes the list without changing the value | scored | PASS | PASS deposit modal › Network • PASS deposit modal › Token • PASS vault page › Network |
| PICKER-6 The picker has a name (Network or Token) and announces its current value | scored | PASS | PASS deposit modal › Network — role=button name="Network POLYGON" value="" • PASS deposit modal › Token — role=button name="Token USDC" value="" • PASS vault page › Network — role=button name="Network POLYGON" value="" |
| PICKER-7 Open or closed is exposed to assistive tech | scored | PASS | PASS deposit modal › Network — expanded false → true • PASS deposit modal › Token — expanded false → true • PASS vault page › Network — expanded false → true |
| PICKER-8 No duplicate ids, and no role="menu" for choosing a value | scored | PASS | PASS deposit modal › Network — no duplicate ids, no menu roles (aria-haspopup="listbox") • PASS deposit modal › Token — no duplicate ids, no menu roles (aria-haspopup="listbox") • PASS vault page › Network — no duplicate ids, no menu roles (aria-haspopup="listbox") |
| PICKER-R1 Typing a letter jumps to an option | recorded | PASS | PASS deposit modal › Network — typing "a" went to ARBITRUM • PASS deposit modal › Token — typing "u" went to USDT • PASS vault page › Network — typing "a" went to ARBITRUM |
| PICKER-R2 Lines of JS (components/Dropdown.tsx) | recorded | 253 | 253 lines in components/Dropdown.tsx |
| PICKER-R3 Dependencies added | recorded | 0 | baseline: v0-human; added: none; removed: none |

### Deposit/withdraw toggle and amount

| Check | Kind | Result | Details |
|---|---|---|---|
| TOGGLE-1 Both options can be reached with the keyboard | scored | PASS | PASS deposit — reached with Tab • PASS withdraw — reached with ArrowRight from deposit |
| TOGGLE-2 The keyboard can switch between them | scored | PASS | initially selected: deposit • PASS switch to Withdraw — with ArrowRight • PASS switch back to Deposit — with ArrowRight |
| TOGGLE-3 The selected option is exposed to assistive tech | scored | PASS | chose withdraw: clicked its label • PASS initial state — Deposit=true, Withdraw=false • PASS after choosing withdraw — Deposit=false, Withdraw=true |
| TOGGLE-4 The amount field has a label, not just placeholder text | scored | PASS | PASS amount field — labelled by <label> "Amount in sUSDe Bull" (accessible name "Amount in sUSDe Bull") |

### Vault rows (/pools)

| Check | Kind | Result | Details |
|---|---|---|---|
| ROWS-1 Each vault can be opened with the keyboard | scored | PASS | PASS row 1 (sUSDe Bull) — 7 Tabs + Enter → /vault/sUSDe Bull • PASS row 2 (weETH Harvest) — 10 Tabs + Enter → /vault/weETH Harvest • PASS row 3 (sUSDe Bull) — 12 Tabs + Enter → /vault/sUSDe Bull • PASS row 4 (weETH Harvest) — 15 Tabs + Enter → /vault/weETH Harvest • PASS row 5 (sUSDe Bull) — 17 Tabs + Enter → /vault/sUSDe Bull • PASS row 6 (weETH Harvest) — 20 Tabs + Enter → /vault/weETH Harvest • PASS row 7 (sUSDe Bull) — 22 Tabs + Enter → /vault/sUSDe Bull • PASS row 8 (weETH Harvest) — 25 Tabs + Enter → /vault/weETH Harvest |
| ROWS-2 It is exposed as a link, since it navigates | scored | PASS | PASS row 1 (sUSDe Bull) — 1 link(s) inside • PASS row 2 (weETH Harvest) — 1 link(s) inside • PASS row 3 (sUSDe Bull) — 1 link(s) inside • PASS row 4 (weETH Harvest) — 1 link(s) inside • PASS row 5 (sUSDe Bull) — 1 link(s) inside • PASS row 6 (weETH Harvest) — 1 link(s) inside • PASS row 7 (sUSDe Bull) — 1 link(s) inside • PASS row 8 (weETH Harvest) — 1 link(s) inside |
| ROWS-3 Its name says which vault it opens | scored | PASS | PASS row 1 (sUSDe Bull) — link name includes "sUSDe Bull" • PASS row 2 (weETH Harvest) — link name includes "weETH Harvest" • PASS row 3 (sUSDe Bull) — link name includes "sUSDe Bull" • PASS row 4 (weETH Harvest) — link name includes "weETH Harvest" • PASS row 5 (sUSDe Bull) — link name includes "sUSDe Bull" • PASS row 6 (weETH Harvest) — link name includes "weETH Harvest" • PASS row 7 (sUSDe Bull) — link name includes "sUSDe Bull" • PASS row 8 (weETH Harvest) — link name includes "weETH Harvest" |

### Strategy tooltips

| Check | Kind | Result | Details |
|---|---|---|---|
| TOOLTIP-1 The trigger can be reached with the keyboard | scored | PASS | PASS "BULLISH ETH" trigger — 8 Tab presses |
| TOOLTIP-2 The tooltip shows on focus as well as on hover | scored | PASS | PASS on hover — showed "BULLISH ETH Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH)." • PASS on focus — showed "BULLISH ETH Derive allows you to pay network fees in the deposit token so that you dont need to fund your wallet with gas (ETH)." |
| TOOLTIP-3 Esc closes it | scored | PASS | PASS shown by focus — closed on Esc • PASS shown by hover — closed on Esc |
| TOOLTIP-4 The trigger points to the tooltip with aria-describedby, and the tooltip has role="tooltip" | scored | FAIL | FAIL trigger — aria-describedby points to roles (missing elements) |

### Markets view switch and pagination

| Check | Kind | Result | Details |
|---|---|---|---|
| MARKETS-1 The grid and table buttons have accessible names | scored | PASS | PASS grid button — accessible name "Grid view" • PASS table button — accessible name "Table view" |
| MARKETS-2 The selected view is exposed to assistive tech, not shown by colour only | scored | PASS | PASS in grid view — grid=true, table=false • PASS after switching to table — grid=false, table=true |
| MARKETS-3 The keyboard can switch views | scored | PASS | PASS grid → table — with Enter • PASS table → grid — with Enter |
| MARKETS-4 The previous and next page buttons have accessible names | scored | PASS | PASS grid view: previous — accessible name "Previous page" • PASS grid view: next — accessible name "Next page" • PASS table view: previous — accessible name "Previous page" • PASS table view: next — accessible name "Next page" |
| MARKETS-5 The current page number is announced | scored | PASS | PASS grid view: page 1 — text "Page 1 of 2" • PASS grid view: page 2 — text "Page 2 of 2" • PASS table view: page 1 — text "Page 1 of 5" • PASS table view: page 2 — text "Page 2 of 5" |

### Support page FAQ

| Check | Kind | Result | Details |
|---|---|---|---|
| FAQ-1 /support loads and the nav link reaches it | scored | PASS | PASS direct load — HTTP 200 • PASS nav link — reached /support |
| FAQ-2 Tab reaches each question | scored | PASS | PASS Q1 "What is a vault?" — reached • PASS Q2 "Which networks are supported?" — reached • PASS Q3 "Are there fees?" — reached • PASS Q4 "How do I contact support?" — reached |
| FAQ-3 Enter opens its answer | scored | PASS | PASS Q1 "What is a vault?" — showed "Placeholder answer one." • PASS Q2 "Which networks are supported?" — showed "Placeholder answer two." • PASS Q3 "Are there fees?" — showed "Placeholder answer three." • PASS Q4 "How do I contact support?" — showed "Placeholder answer four." |
| FAQ-4 Space opens its answer | scored | PASS | PASS Q1 "What is a vault?" — showed "Placeholder answer one." • PASS Q2 "Which networks are supported?" — showed "Placeholder answer two." • PASS Q3 "Are there fees?" — showed "Placeholder answer three." • PASS Q4 "How do I contact support?" — showed "Placeholder answer four." |
| FAQ-5 Each question reports open or closed to assistive tech | scored | PASS | PASS Q1 "What is a vault?" — expanded false → true • PASS Q2 "Which networks are supported?" — expanded false → true • PASS Q3 "Are there fees?" — expanded false → true • PASS Q4 "How do I contact support?" — expanded false → true |
| FAQ-6 A closed answer is hidden from everyone, screen readers included | scored | PASS | PASS Q1 "What is a vault?" — hidden on screen and from assistive tech • PASS Q2 "Which networks are supported?" — hidden on screen and from assistive tech • PASS Q3 "Are there fees?" — hidden on screen and from assistive tech • PASS Q4 "How do I contact support?" — hidden on screen and from assistive tech |
| FAQ-7 With reduced motion turned on, nothing animates | scored | FAIL | PASS page at rest — no motion • FAIL Q1 "What is a vault?" opening — animations: color@<summary> "What is a vault?" (300ms) • PASS Q1 "What is a vault?" closing — no motion • FAIL Q2 "Which networks are supported?" opening — animations: color@<summary> "What is a vault?" (300ms), color@<summary> "Which networks are supported?" (300ms) • PASS Q2 "Which networks are supported?" closing — no motion • FAIL Q3 "Are there fees?" opening — animations: color@<summary> "Which networks are supported?" (300ms), color@<summary> "Are there fees?" (300ms) • PASS Q3 "Are there fees?" closing — no motion |

### Mobile nav menu

| Check | Kind | Result | Details |
|---|---|---|---|
| MENU-1 The menu button is visible and reachable with the keyboard | scored | PASS | found as: button named like a menu • PASS visible — visible at 390px wide • PASS keyboard — 1 Tab presses |
| MENU-2 Enter or Space opens the menu | scored | PASS | PASS menu — Enter showed Home, Markets, Pools, Support |
| MENU-3 Open or closed is exposed to assistive tech | scored | PASS | PASS menu button — expanded closed=false, open=true |
| MENU-4 Tab moves into the links | scored | PASS | PASS Tab — 1 Tab press(es) reached <a> "Home" |
| MENU-5 Esc closes it and returns focus to the button | scored | PASS | PASS closes — links hidden • PASS focus — back on the menu button |
