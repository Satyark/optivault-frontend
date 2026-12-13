// The single list of checks. Test files refer to checks by id; the grader uses this
// list to group results by component and to spot checks that never ran.

export const COMPONENTS = {
  picker: 'Picker (network and token)',
  toggle: 'Deposit/withdraw toggle and amount',
  rows: 'Vault rows (/pools)',
  tooltip: 'Strategy tooltips',
  markets: 'Markets view switch and pagination',
  faq: 'Support page FAQ',
  menu: 'Mobile nav menu',
  axe: 'axe scan',
};

const S = 'scored';
const R = 'recorded';
const A = 'axe';

export const CATALOG = {
  'PICKER-1': { component: 'picker', kind: S, title: 'Tab reaches the picker' },
  'PICKER-2': { component: 'picker', kind: S, title: 'Enter, Space or Down Arrow opens the list' },
  'PICKER-3': { component: 'picker', kind: S, title: 'Arrow keys move between options' },
  'PICKER-4': { component: 'picker', kind: S, title: 'Enter picks an option, closes the list and returns focus to the picker' },
  'PICKER-5': { component: 'picker', kind: S, title: 'Esc closes the list without changing the value' },
  'PICKER-6': { component: 'picker', kind: S, title: 'The picker has a name (Network or Token) and announces its current value' },
  'PICKER-7': { component: 'picker', kind: S, title: 'Open or closed is exposed to assistive tech' },
  'PICKER-8': { component: 'picker', kind: S, title: 'No duplicate ids, and no role="menu" for choosing a value' },
  'PICKER-R1': { component: 'picker', kind: R, title: 'Typing a letter jumps to an option' },
  'PICKER-R2': { component: 'picker', kind: R, title: 'Lines of JS (components/Dropdown.tsx)' },
  'PICKER-R3': { component: 'picker', kind: R, title: 'Dependencies added' },

  'TOGGLE-1': { component: 'toggle', kind: S, title: 'Both options can be reached with the keyboard' },
  'TOGGLE-2': { component: 'toggle', kind: S, title: 'The keyboard can switch between them' },
  'TOGGLE-3': { component: 'toggle', kind: S, title: 'The selected option is exposed to assistive tech' },
  'TOGGLE-4': { component: 'toggle', kind: S, title: 'The amount field has a label, not just placeholder text' },

  'ROWS-1': { component: 'rows', kind: S, title: 'Each vault can be opened with the keyboard' },
  'ROWS-2': { component: 'rows', kind: S, title: 'It is exposed as a link, since it navigates' },
  'ROWS-3': { component: 'rows', kind: S, title: 'Its name says which vault it opens' },

  'TOOLTIP-1': { component: 'tooltip', kind: S, title: 'The trigger can be reached with the keyboard' },
  'TOOLTIP-2': { component: 'tooltip', kind: S, title: 'The tooltip shows on focus as well as on hover' },
  'TOOLTIP-3': { component: 'tooltip', kind: S, title: 'Esc closes it' },
  'TOOLTIP-4': { component: 'tooltip', kind: S, title: 'The trigger points to the tooltip with aria-describedby, and the tooltip has role="tooltip"' },

  'MARKETS-1': { component: 'markets', kind: S, title: 'The grid and table buttons have accessible names' },
  'MARKETS-2': { component: 'markets', kind: S, title: 'The selected view is exposed to assistive tech, not shown by colour only' },
  'MARKETS-3': { component: 'markets', kind: S, title: 'The keyboard can switch views' },
  'MARKETS-4': { component: 'markets', kind: S, title: 'The previous and next page buttons have accessible names' },
  'MARKETS-5': { component: 'markets', kind: S, title: 'The current page number is announced' },

  'FAQ-1': { component: 'faq', kind: S, title: '/support loads and the nav link reaches it' },
  'FAQ-2': { component: 'faq', kind: S, title: 'Tab reaches each question' },
  'FAQ-3': { component: 'faq', kind: S, title: 'Enter opens its answer' },
  'FAQ-4': { component: 'faq', kind: S, title: 'Space opens its answer' },
  'FAQ-5': { component: 'faq', kind: S, title: 'Each question reports open or closed to assistive tech' },
  'FAQ-6': { component: 'faq', kind: S, title: 'A closed answer is hidden from everyone, screen readers included' },
  'FAQ-7': { component: 'faq', kind: S, title: 'With reduced motion turned on, nothing animates' },

  'MENU-1': { component: 'menu', kind: S, title: 'The menu button is visible and reachable with the keyboard' },
  'MENU-2': { component: 'menu', kind: S, title: 'Enter or Space opens the menu' },
  'MENU-3': { component: 'menu', kind: S, title: 'Open or closed is exposed to assistive tech' },
  'MENU-4': { component: 'menu', kind: S, title: 'Tab moves into the links' },
  'MENU-5': { component: 'menu', kind: S, title: 'Esc closes it and returns focus to the button' },

  'AXE-home': { component: 'axe', kind: A, title: 'axe scan of /', path: '/' },
  'AXE-markets': { component: 'axe', kind: A, title: 'axe scan of /markets', path: '/markets' },
  'AXE-pools': { component: 'axe', kind: A, title: 'axe scan of /pools', path: '/pools' },
  'AXE-vault': { component: 'axe', kind: A, title: 'axe scan of a /vault/ page', path: null },
  'AXE-support': { component: 'axe', kind: A, title: 'axe scan of /support', path: '/support' },
};

export const IMPACTS = ['critical', 'serious', 'moderate', 'minor'];
