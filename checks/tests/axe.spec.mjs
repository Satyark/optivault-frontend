// axe scan of each page; violations counted by impact. Not scored.
import AxeBuilder from '@axe-core/playwright';
import { CATALOG, IMPACTS } from '../lib/catalog.mjs';
import { VAULT_PATH } from '../lib/env.mjs';
import { check, open } from '../lib/fixtures.mjs';

for (const [id, c] of Object.entries(CATALOG).filter(([, c]) => c.kind === 'axe')) {
  check(id, async ({ page, r }) => {
    const path = c.path ?? VAULT_PATH;
    const resp = await open(page, path);
    if (id === 'AXE-support' && (!resp || resp.status() === 404)) r.notBuilt('/support returns 404');
    const res = await new AxeBuilder({ page }).analyze();
    const violations = Object.fromEntries(IMPACTS.map((k) => [k, 0]));
    const nodes = Object.fromEntries(IMPACTS.map((k) => [k, 0]));
    for (const v of res.violations) {
      const k = v.impact || 'minor';
      violations[k] += 1;
      nodes[k] += v.nodes.length;
    }
    violations.total = IMPACTS.reduce((a, k) => a + violations[k], 0);
    nodes.total = IMPACTS.reduce((a, k) => a + nodes[k], 0);
    r.value({
      url: decodeURIComponent(path),
      violations,
      nodes,
      rules: res.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length})`),
      ruleList: res.violations.map((v) => ({ id: v.id, impact: v.impact || 'minor', nodes: v.nodes.length })),
    });
    r.note(res.violations.map((v) => `${v.id} [${v.impact}] ×${v.nodes.length}`).join(', ') || 'no violations');
  });
}
