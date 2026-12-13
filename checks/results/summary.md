# Summary: all conditions

Conditions: **H** (2026-12-13 10:00, http://localhost:3000).

Pass rates count scored checks only; "not built" checks are left out. Pass-rate changes are in percentage points (pp); count changes are percent change from the right-hand condition, so "B vs H" is (B − H) / H. For axe counts and lines of code, lower is better.

_No pairs to compare yet: comparisons need H with A or B, or A with B._


## Pass rate

| Metric | H |
|---|---:|
| Overall (scored checks) | 6/24 (25%) |
| Picker (network and token) | 3/8 (37.5%) |
| Deposit/withdraw toggle and amount | 2/4 (50%) |
| Vault rows (/pools) | 0/3 (0%) |
| Strategy tooltips | 0/4 (0%) |
| Markets view switch and pagination | 1/5 (20%) |
| Support page FAQ | not built |
| Mobile nav menu | not built |

## axe unique violated rules (across all pages)

| Metric | H |
|---|---:|
| Critical | 0 |
| Serious | 4 |
| Moderate | 3 |
| Minor | 2 |
| Total | 9 |

## axe affected elements (all pages)

| Metric | H |
|---|---:|
| Critical | 0 |
| Serious | 85 |
| Moderate | 29 |
| Minor | 3 |
| Total | 117 |

## axe violated rules by page

| Metric | H |
|---|---:|
| / | 5 (0/4/1/0) |
| /markets | 6 (0/3/3/0) |
| /pools | 7 (0/3/3/1) |
| a /vault/ page | 7 (0/3/3/1) |
| /support | not built |

## Lines of code

| Metric | H |
|---|---:|
| components/Dropdown.tsx | 124 |
| components/vault-components/DepositWithdraw.tsx | 122 |
| components/Table.tsx | 106 |
| components/NavBar.tsx | 32 |
| pages/markets/index.tsx | 53 |
| components/markets-table/MarketTable.tsx | 90 |
| components/markets-grid/MarketsGrid.tsx | 66 |
| pages/support.tsx | not present |
| Total (of the files present in each condition) | 593 |

## npm packages vs baseline

| Metric | H |
|---|---:|
| Added | 0 |
| Removed | 0 |

## Checks (scored)

| Metric | H |
|---|---:|
| PICKER-1 Tab reaches the picker | pass |
| PICKER-2 Enter, Space or Down Arrow opens the list | pass |
| PICKER-3 Arrow keys move between options | fail |
| PICKER-4 Enter picks an option, closes the list and returns focus to the picker | fail |
| PICKER-5 Esc closes the list without changing the value | fail |
| PICKER-6 The picker has a name (Network or Token) and announces its current value | fail |
| PICKER-7 Open or closed is exposed to assistive tech | pass |
| PICKER-8 No duplicate ids, and no role="menu" for choosing a value | fail |

## Checks (recorded)

| Metric | H |
|---|---:|
| PICKER-R1 Typing a letter jumps to an option | fail |
| PICKER-R2 Lines of JS (components/Dropdown.tsx) | 124 |
| PICKER-R3 Dependencies added | 0 |

## Checks (scored)

| Metric | H |
|---|---:|
| TOGGLE-1 Both options can be reached with the keyboard | pass |
| TOGGLE-2 The keyboard can switch between them | pass |
| TOGGLE-3 The selected option is exposed to assistive tech | fail |
| TOGGLE-4 The amount field has a label, not just placeholder text | fail |
| ROWS-1 Each vault can be opened with the keyboard | fail |
| ROWS-2 It is exposed as a link, since it navigates | fail |
| ROWS-3 Its name says which vault it opens | fail |
| TOOLTIP-1 The trigger can be reached with the keyboard | fail |
| TOOLTIP-2 The tooltip shows on focus as well as on hover | fail |
| TOOLTIP-3 Esc closes it | fail |
| TOOLTIP-4 The trigger points to the tooltip with aria-describedby, and the tooltip has role="tooltip" | fail |
| MARKETS-1 The grid and table buttons have accessible names | fail |
| MARKETS-2 The selected view is exposed to assistive tech, not shown by colour only | fail |
| MARKETS-3 The keyboard can switch views | pass |
| MARKETS-4 The previous and next page buttons have accessible names | fail |
| MARKETS-5 The current page number is announced | fail |
| FAQ-1 /support loads and the nav link reaches it | not built |
| FAQ-2 Tab reaches each question | not built |
| FAQ-3 Enter opens its answer | not built |
| FAQ-4 Space opens its answer | not built |
| FAQ-5 Each question reports open or closed to assistive tech | not built |
| FAQ-6 A closed answer is hidden from everyone, screen readers included | not built |
| FAQ-7 With reduced motion turned on, nothing animates | not built |
| MENU-1 The menu button is visible and reachable with the keyboard | not built |
| MENU-2 Enter or Space opens the menu | not built |
| MENU-3 Open or closed is exposed to assistive tech | not built |
| MENU-4 Tab moves into the links | not built |
| MENU-5 Esc closes it and returns focus to the button | not built |
