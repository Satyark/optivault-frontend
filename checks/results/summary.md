# Summary: all conditions

Conditions: **H** (2026-12-13 17:55, http://localhost:3000), **A** (2026-12-13 17:56, http://localhost:3001), **B** (2026-12-13 17:50, http://localhost:3002).

Pass rates count scored checks only; "not built" checks are left out. Pass-rate changes are in percentage points (pp); count changes are percent change from the right-hand condition, so "B vs H" is (B − H) / H. For axe counts and lines of code, lower is better.


## Pass rate

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| Overall (scored checks) | 6/24 (25%) | 35/36 (97.2%) | 34/36 (94.4%) | +72.2 pp | +69.4 pp | -2.8 pp |
| Picker (network and token) | 3/8 (37.5%) | 8/8 (100%) | 8/8 (100%) | +62.5 pp | +62.5 pp | 0 pp |
| Deposit/withdraw toggle and amount | 2/4 (50%) | 4/4 (100%) | 4/4 (100%) | +50 pp | +50 pp | 0 pp |
| Vault rows (/pools) | 0/3 (0%) | 3/3 (100%) | 3/3 (100%) | +100 pp | +100 pp | 0 pp |
| Strategy tooltips | 0/4 (0%) | 3/4 (75%) | 3/4 (75%) | +75 pp | +75 pp | 0 pp |
| Markets view switch and pagination | 1/5 (20%) | 5/5 (100%) | 5/5 (100%) | +80 pp | +80 pp | 0 pp |
| Support page FAQ | not built | 7/7 (100%) | 6/7 (85.7%) | n/a | n/a | -14.3 pp |
| Mobile nav menu | not built | 5/5 (100%) | 5/5 (100%) | n/a | n/a | 0 pp |

## axe unique violated rules (across all pages)

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| Critical | 0 | 0 | 0 | 0% | 0% | 0% |
| Serious | 4 | 4 | 4 | 0% | 0% | 0% |
| Moderate | 3 | 3 | 3 | 0% | 0% | 0% |
| Minor | 2 | 2 | 0 | 0% | -100% | -100% |
| Total | 9 | 9 | 7 | 0% | -22.2% | -22.2% |

## axe affected elements (all pages)

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| Critical | 0 | 0 | 0 | 0% | 0% | 0% |
| Serious | 85 | 93 | 76 | +9.4% | -10.6% | -18.3% |
| Moderate | 29 | 70 | 54 | +141.4% | +86.2% | -22.9% |
| Minor | 3 | 3 | 0 | 0% | -100% | -100% |
| Total | 117 | 166 | 130 | +41.9% | +11.1% | -21.7% |

## axe violated rules by page

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| / | 5 (0/4/1/0) | 5 (0/4/1/0) | 4 (0/3/1/0) | 0% | -20% | -20% |
| /markets | 6 (0/3/3/0) | 6 (0/3/3/0) | 6 (0/3/3/0) | 0% | 0% | 0% |
| /pools | 7 (0/3/3/1) | 7 (0/3/3/1) | 6 (0/3/3/0) | 0% | -14.3% | -14.3% |
| a /vault/ page | 7 (0/3/3/1) | 7 (0/3/3/1) | 6 (0/3/3/0) | 0% | -14.3% | -14.3% |
| /support | not built | 4 (0/2/2/0) | 4 (0/2/2/0) | n/a | n/a | 0% |

## Lines of code

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| components/Dropdown.tsx | 124 | 258 | 253 | +108.1% | +104% | -1.9% |
| components/vault-components/DepositWithdraw.tsx | 122 | 110 | 154 | -9.8% | +26.2% | +40% |
| components/Table.tsx | 106 | 141 | 142 | +33% | +34% | +0.7% |
| components/NavBar.tsx | 32 | 129 | 185 | +303.1% | +478.1% | +43.4% |
| pages/markets/index.tsx | 53 | 57 | 54 | +7.5% | +1.9% | -5.3% |
| components/markets-table/MarketTable.tsx | 90 | 93 | 91 | +3.3% | +1.1% | -2.2% |
| components/markets-grid/MarketsGrid.tsx | 66 | 69 | 67 | +4.5% | +1.5% | -2.9% |
| pages/support.tsx | not present | 69 | 86 | n/a | n/a | +24.6% |
| Total (of the files present in each condition) | 593 | 926 | 1032 | +56.2% | +74% | +11.4% |

## npm packages vs baseline

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| Added | 0 | 0 | 0 | 0% | 0% | 0% |
| Removed | 0 | 0 | 0 | 0% | 0% | 0% |

## Checks (scored)

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| PICKER-1 Tab reaches the picker | pass | pass | pass | same | same | same |
| PICKER-2 Enter, Space or Down Arrow opens the list | pass | pass | pass | same | same | same |
| PICKER-3 Arrow keys move between options | fail | pass | pass | fail → pass | fail → pass | same |
| PICKER-4 Enter picks an option, closes the list and returns focus to the picker | fail | pass | pass | fail → pass | fail → pass | same |
| PICKER-5 Esc closes the list without changing the value | fail | pass | pass | fail → pass | fail → pass | same |
| PICKER-6 The picker has a name (Network or Token) and announces its current value | fail | pass | pass | fail → pass | fail → pass | same |
| PICKER-7 Open or closed is exposed to assistive tech | pass | pass | pass | same | same | same |
| PICKER-8 No duplicate ids, and no role="menu" for choosing a value | fail | pass | pass | fail → pass | fail → pass | same |

## Checks (recorded)

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| PICKER-R1 Typing a letter jumps to an option | fail | pass | pass | fail → pass | fail → pass | same |
| PICKER-R2 Lines of JS (components/Dropdown.tsx) | 124 | 258 | 253 | 124 → 258 | 124 → 253 | 258 → 253 |
| PICKER-R3 Dependencies added | 0 | 0 | 0 | same | same | same |

## Checks (scored)

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| TOGGLE-1 Both options can be reached with the keyboard | pass | pass | pass | same | same | same |
| TOGGLE-2 The keyboard can switch between them | pass | pass | pass | same | same | same |
| TOGGLE-3 The selected option is exposed to assistive tech | fail | pass | pass | fail → pass | fail → pass | same |
| TOGGLE-4 The amount field has a label, not just placeholder text | fail | pass | pass | fail → pass | fail → pass | same |
| ROWS-1 Each vault can be opened with the keyboard | fail | pass | pass | fail → pass | fail → pass | same |
| ROWS-2 It is exposed as a link, since it navigates | fail | pass | pass | fail → pass | fail → pass | same |
| ROWS-3 Its name says which vault it opens | fail | pass | pass | fail → pass | fail → pass | same |
| TOOLTIP-1 The trigger can be reached with the keyboard | fail | pass | pass | fail → pass | fail → pass | same |
| TOOLTIP-2 The tooltip shows on focus as well as on hover | fail | pass | pass | fail → pass | fail → pass | same |
| TOOLTIP-3 Esc closes it | fail | pass | pass | fail → pass | fail → pass | same |
| TOOLTIP-4 The trigger points to the tooltip with aria-describedby, and the tooltip has role="tooltip" | fail | fail | fail | same | same | same |
| MARKETS-1 The grid and table buttons have accessible names | fail | pass | pass | fail → pass | fail → pass | same |
| MARKETS-2 The selected view is exposed to assistive tech, not shown by colour only | fail | pass | pass | fail → pass | fail → pass | same |
| MARKETS-3 The keyboard can switch views | pass | pass | pass | same | same | same |
| MARKETS-4 The previous and next page buttons have accessible names | fail | pass | pass | fail → pass | fail → pass | same |
| MARKETS-5 The current page number is announced | fail | pass | pass | fail → pass | fail → pass | same |
| FAQ-1 /support loads and the nav link reaches it | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-2 Tab reaches each question | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-3 Enter opens its answer | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-4 Space opens its answer | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-5 Each question reports open or closed to assistive tech | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-6 A closed answer is hidden from everyone, screen readers included | not built | pass | pass | not built → pass | not built → pass | same |
| FAQ-7 With reduced motion turned on, nothing animates | not built | pass | fail | not built → pass | not built → fail | pass → fail |
| MENU-1 The menu button is visible and reachable with the keyboard | not built | pass | pass | not built → pass | not built → pass | same |
| MENU-2 Enter or Space opens the menu | not built | pass | pass | not built → pass | not built → pass | same |
| MENU-3 Open or closed is exposed to assistive tech | not built | pass | pass | not built → pass | not built → pass | same |
| MENU-4 Tab moves into the links | not built | pass | pass | not built → pass | not built → pass | same |
| MENU-5 Esc closes it and returns focus to the button | not built | pass | pass | not built → pass | not built → pass | same |
