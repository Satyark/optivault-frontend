# Build log

## Run: <condition> / <run> / <attempt>
- Date:
- Model and effort:
- MWG version: (B only)
- Prompt:
- Follow-ups used: 0 / 1
- Guides fetched: (B only)
- Check results:
- Lines / files touched / deps added:
- Unasked additions:
- What surprised me:

## Run: H / baseline / 1
- Date: 2026-12-13
- Model and effort: n/a (human baseline: current main at 085f8ff)
- MWG version: n/a
- Prompt: n/a
- Follow-ups used: n/a
- Guides fetched: n/a
- Check results: 6/24 scored checks (25%), graded with `npm run grade -- h` against the dev server on :3000 (details in checks/results/h.md)
  - Picker: 3/8 (37.5%)
  - Deposit/withdraw toggle and amount: 2/4 (50%)
  - Vault rows: 0/3 (0%)
  - Strategy tooltips: 0/4 (0%)
  - Markets view switch and pagination: 1/5 (20%)
  - Support page FAQ: not built
  - Mobile nav menu: not built
  - axe, violated rules (affected elements): critical 0 (0), serious 13 (85), moderate 10 (29), minor 2 (3); total 25 (117) across /, /markets, /pools, /vault/sUSDe Bull (/support not built)
- Lines / files touched / deps added: Dropdown 124, DepositWithdraw 122, Table 106, NavBar 32, markets/index 53, MarketTable 90, MarketsGrid 66, support.tsx not present / 0 / 0 (compared with main; tag v0-human not created yet)
- Unasked additions: n/a
- What surprised me:
