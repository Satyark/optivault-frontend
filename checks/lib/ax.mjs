// What assistive tech is told: read straight from Chromium's accessibility tree
// over the DevTools protocol, rather than from attributes in the markup.

let counter = 0;

async function withCdp(page, fn) {
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('Accessibility.enable');
    return await fn(cdp);
  } finally {
    await cdp.detach().catch(() => {});
  }
}

function normProps(list = []) {
  const props = {};
  for (const p of list) {
    const v = p.value && 'value' in p.value ? p.value.value : undefined;
    props[p.name] = typeof v === 'boolean' ? String(v) : v;
  }
  return props;
}

/**
 * The accessibility node for the element a locator points at:
 * { role, name, value, description, ignored, props: { expanded, selected, pressed, checked, ... } }
 */
export async function axNode(locator) {
  const page = locator.page();
  const token = `ax${++counter}`;
  await locator.evaluate((el, t) => el.setAttribute('data-checks-ax', t), token);
  try {
    return await withCdp(page, async (cdp) => {
      const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-checks-ax="${token}"]` });
      if (!nodeId) throw new Error('element vanished before it could be inspected');
      const { node } = await cdp.send('DOM.describeNode', { nodeId });
      const { nodes } = await cdp.send('Accessibility.getPartialAXTree', { nodeId, fetchRelatives: false });
      const n = nodes.find((x) => x.backendDOMNodeId === node.backendNodeId) || nodes[0] || {};
      return {
        role: n.role?.value ?? '',
        name: String(n.name?.value ?? '').replace(/\s+/g, ' ').trim(),
        value: String(n.value?.value ?? '').replace(/\s+/g, ' ').trim(),
        description: String(n.description?.value ?? '').replace(/\s+/g, ' ').trim(),
        ignored: !!n.ignored,
        props: normProps(n.properties),
      };
    });
  } finally {
    await locator.evaluate((el) => el.removeAttribute('data-checks-ax')).catch(() => {});
  }
}

/** All text that is exposed in the accessibility tree right now (ignored nodes left out). */
export async function axTexts(page) {
  return withCdp(page, async (cdp) => {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    return nodes
      .filter((n) => !n.ignored)
      .map((n) => String(n.name?.value ?? '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  });
}

/** 'true' | 'false' | undefined for the state that matters to toggles. */
export function selectedState(ax) {
  const p = ax.props;
  for (const k of ['selected', 'pressed', 'checked']) if (p[k] === 'true') return 'true';
  for (const k of ['selected', 'pressed', 'checked']) if (k in p) return 'false';
  return undefined;
}
