// Everything the pipeline reads from the environment lives here.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const CHECKS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Where the site under test is running. */
export const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/+$/, '');

/** The code folder of the copy of the site under test (for line counts and package diffs). */
export const TARGET_DIR = path.resolve(process.env.TARGET_DIR || path.join(CHECKS_DIR, '..'));

/** A vault detail page to test. Both vaults in data/tokenData.ts work. */
export const VAULT_PATH = process.env.VAULT_PATH || '/vault/sUSDe%20Bull';

/** Requests to other origins (WalletConnect, RPCs, analytics) are blocked unless this is set. */
export const ALLOW_EXTERNAL = process.env.ALLOW_EXTERNAL === '1';

/** Git ref the package diff is taken against; falls back to main when the tag is missing. */
export const BASELINE_TAG = process.env.BASELINE_TAG || 'v0-human';

export const PHONE_VIEWPORT = { width: 390, height: 844 };
export const DESKTOP_VIEWPORT = { width: 1440, height: 900 };

export function url(p) {
  return new URL(p, BASE_URL + '/').toString();
}
