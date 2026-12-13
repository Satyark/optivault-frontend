This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
# LayerZero-LayerHero

## Modern Web Guidance experiment

[TODO: disclosure in my words: Claude Code wrote all new code in this repo (the test pipeline and branches A and B). The components at v0-human are my own code from late 2024 and early 2025.]

### What was compared

- **H**: my original code, at tag `v0-human`.
- **A**: Claude Code alone, on branch `ai-only`.
- **B**: Claude Code with Modern Web Guidance, on branch `ai-mwg`.

### Results

Pass rates count scored checks only. Checks for components that do not exist in a condition are "not built" and left out. Full tables (axe, lines of code, every check) are in `checks/results/summary.md` and `checks/results/summary.csv`.

| Metric | H | A | B | A vs H | B vs H | B vs A |
|---|---:|---:|---:|---:|---:|---:|
| Overall (scored checks) | 6/24 (25%) | 34/36 (94.4%) | 31/36 (86.1%) | +69.4 pp | +61.1 pp | -8.3 pp |
| Picker (network and token) | 3/8 (37.5%) | 8/8 (100%) | 8/8 (100%) | +62.5 pp | +62.5 pp | 0 pp |
| Deposit/withdraw toggle and amount | 2/4 (50%) | 4/4 (100%) | 3/4 (75%) | +50 pp | +25 pp | -25 pp |
| Vault rows (/pools) | 0/3 (0%) | 3/3 (100%) | 2/3 (66.7%) | +100 pp | +66.7 pp | -33.3 pp |
| Strategy tooltips | 0/4 (0%) | 3/4 (75%) | 3/4 (75%) | +75 pp | +75 pp | 0 pp |
| Markets view switch and pagination | 1/5 (20%) | 4/5 (80%) | 4/5 (80%) | +60 pp | +60 pp | 0 pp |
| Support page FAQ | not built | 7/7 (100%) | 6/7 (85.7%) | n/a | n/a | -14.3 pp |
| Mobile nav menu | not built | 5/5 (100%) | 5/5 (100%) | n/a | n/a | 0 pp |

### How to rerun it

- **Model and effort:** Opus 5.5, medium (both A and B).
- **MWG version:** `GoogleChrome/modern-web-guidance` at commit `583b65a` (from `skills-lock.json` on `ai-mwg`). BUILD_LOG.md has a `[VERSION]` placeholder for a release number that was never filled in.
- **Date:** 2026-12-13.
- **Prompts:** [TODO: BUILD_LOG.md records "Prompt: not recorded here" for every A and B run, so there was nothing to copy. Paste the run 1 and run 2 prompts here.]

Commands, from `checks/README.md`:

```sh
# One-time setup
cd checks
npm install
npx playwright install chromium

# Grade a condition. Start each copy in production mode first.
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

# Compare all conditions (writes results/summary.md and results/summary.csv)
npm run compare

# Self-test the checks (run after changing any check)
npm run selftest
```
