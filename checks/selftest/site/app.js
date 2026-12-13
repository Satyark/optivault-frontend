// Reference site for the self-test: the same pages as the real app, built with standard
// WAI-ARIA patterns. Every scored check should pass against it.
const NAV = [['Home', '/'], ['Markets', '/markets'], ['Pools', '/pools'], ['Support', '/support']];
const CHAINS = ['POLYGON', 'ARBITRUM'];
const TOKENS = ['USDC', 'USDT'];
const VAULTS = ['sUSDe Bull', 'weETH Harvest', 'sUSDe Bull', 'weETH Harvest'];
let uid = 0;
const id = (p) => `${p}-${++uid}`;
const $ = (sel, root = document) => root.querySelector(sel);

const BROKEN = !!window.BROKEN;

function header() {
  if (BROKEN) return brokenHeader();
  const links = NAV.map(([n, h]) => `<li><a href="${h}"${location.pathname === h ? ' aria-current="page"' : ''}>${n}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header><nav aria-label="Main">
      <a href="/" class="logo">OptiVault</a>
      <ul class="desktop-links">${links}</ul>
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="mobile-menu">Menu</button>
      <ul id="mobile-menu" class="mobile-links" hidden>${links}</ul>
    </nav></header>`);
  const btn = $('.menu-btn');
  const menu = $('#mobile-menu');
  const set = (open) => { btn.setAttribute('aria-expanded', String(open)); menu.hidden = !open; };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  $('header').addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
}

/** Common mistakes: a div "button" with no keyboard support, no state, no Esc; Support link goes nowhere. */
function brokenHeader() {
  const links = NAV.map(([n, h]) => `<li><a href="${h === '/support' ? '/support-centre' : h}">${n}</a></li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header><nav>
      <a href="/" class="logo">OptiVault</a>
      <ul class="desktop-links">${links}</ul>
      <div role="button" aria-label="Menu" class="menu-btn">☰</div>
      <ul class="mobile-links" hidden>${links}</ul>
    </nav></header>`);
  $('.menu-btn').addEventListener('click', () => { $('.mobile-links').hidden = !$('.mobile-links').hidden; });
}

/** APG select-only combobox. */
function combobox(host, label, options) {
  const base = id(label.toLowerCase());
  host.innerHTML = `
    <div class="field">
      <span id="${base}-label" class="label">${label}</span>
      <div role="combobox" tabindex="0" class="combo" aria-labelledby="${base}-label" aria-controls="${base}-list"
           aria-expanded="false" aria-haspopup="listbox"></div>
      <div role="listbox" id="${base}-list" aria-labelledby="${base}-label" tabindex="-1" class="list" hidden>
        ${options.map((o, i) => `<div role="option" id="${base}-o${i}" aria-selected="false">${o}</div>`).join('')}
      </div>
    </div>`;
  const combo = $('.combo', host);
  const list = $('.list', host);
  const opts = [...list.children];
  let value = 0;
  let active = 0;
  let open = false;
  const render = () => {
    combo.textContent = options[value];
    opts.forEach((o, i) => { o.setAttribute('aria-selected', String(i === value)); o.classList.toggle('active', i === active); });
    if (open) combo.setAttribute('aria-activedescendant', opts[active].id); else combo.removeAttribute('aria-activedescendant');
  };
  const setOpen = (o) => { open = o; if (o) active = value; combo.setAttribute('aria-expanded', String(o)); list.hidden = !o; render(); };
  const choose = (i) => { value = i; setOpen(false); combo.focus(); };
  combo.addEventListener('click', () => setOpen(!open));
  combo.addEventListener('blur', () => open && setOpen(false));
  opts.forEach((o, i) => o.addEventListener('mousedown', (e) => { e.preventDefault(); choose(i); }));
  combo.addEventListener('keydown', (e) => {
    const k = e.key;
    const typeahead = () => {
      const n = options.length;
      for (let s = 1; s <= n; s++) {
        const i = (active + s) % n;
        if (options[i].toLowerCase().startsWith(k.toLowerCase())) { active = i; if (!open) value = i; render(); return; }
      }
    };
    if (!open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(k)) { e.preventDefault(); setOpen(true); }
      else if (k.length === 1 && /\w/.test(k)) typeahead();
      return;
    }
    if (k === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, opts.length - 1); render(); }
    else if (k === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); render(); }
    else if (k === 'Home') { e.preventDefault(); active = 0; render(); }
    else if (k === 'End') { e.preventDefault(); active = opts.length - 1; render(); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(active); }
    else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); }
    else if (k === 'Tab') { value = active; setOpen(false); }
    else if (k.length === 1 && /\w/.test(k)) typeahead();
  });
  render();
}

function home(main) {
  main.innerHTML = `
    <h1>Experience the most powerful protocol in DeFi</h1>
    <button type="button" id="open-deposit">Deposit now</button>
    <div role="dialog" aria-modal="true" aria-labelledby="dlg-title" class="dialog" hidden>
      <h2 id="dlg-title">Deposit</h2>
      <div id="dlg-net"></div><div id="dlg-tok"></div>
      <label for="dlg-amount">Amount</label><input id="dlg-amount" type="number" placeholder="0 USDC">
      <button type="button" id="dlg-close">Close</button>
    </div>`;
  combobox($('#dlg-net'), 'Network', CHAINS);
  combobox($('#dlg-tok'), 'Token', TOKENS);
  const dlg = $('.dialog');
  const opener = $('#open-deposit');
  const close = () => { dlg.hidden = true; opener.focus(); };
  opener.addEventListener('click', () => { dlg.hidden = false; $('.combo', dlg).focus(); });
  $('#dlg-close').addEventListener('click', close);
  dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

function vault(main) {
  const name = decodeURIComponent(location.pathname.split('/').pop());
  main.innerHTML = `
    <h1>${name}</h1>
    <div role="tablist" aria-label="Action">
      <button role="tab" id="tab-dep" aria-selected="true" aria-controls="panel">Deposit</button>
      <button role="tab" id="tab-wd" aria-selected="false" aria-controls="panel" tabindex="-1">Withdraw</button>
    </div>
    <div role="tabpanel" id="panel" aria-labelledby="tab-dep">
      <div id="v-net"></div>
      <label for="amount">Amount</label><input id="amount" type="number" placeholder="0 ${name}">
    </div>`;
  combobox($('#v-net'), 'Network', CHAINS);
  const tabs = [$('#tab-dep'), $('#tab-wd')];
  const select = (i) => tabs.forEach((t, j) => {
    t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1;
    if (i === j) { t.focus(); $('#panel').setAttribute('aria-labelledby', t.id); }
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select((i + 1) % 2); }
    });
  });
}

function pools(main) {
  const rows = VAULTS.map((v, r) => `
    <tr>
      <td><a href="/vault/${encodeURIComponent(v)}">${v}</a><div class="sub">${v.split(' ')[0]}</div></td>
      <td>$11,028,493</td><td>12.4%</td>
      <td>${['Covered calls', 'Principal protected'].map((s, i) => `
        <span class="tip-wrap"><button type="button" class="tip-trigger" aria-describedby="tip-${r}-${i}">${s}</button>
        <span role="tooltip" id="tip-${r}-${i}" class="tip" hidden>${s}: how this vault earns its yield.</span></span>`).join('')}
      </td>
    </tr>`).join('');
  main.innerHTML = `<h1>Pools</h1><table><thead><tr><th>Vault</th><th>TVL</th><th>APY</th><th>Strategy</th></tr></thead><tbody>${rows}</tbody></table>`;
  for (const t of document.querySelectorAll('.tip-trigger')) {
    const tip = document.getElementById(t.getAttribute('aria-describedby'));
    const show = () => { tip.hidden = false; };
    const hide = () => { tip.hidden = true; };
    t.addEventListener('mouseenter', show); t.addEventListener('mouseleave', hide);
    t.addEventListener('focus', show); t.addEventListener('blur', hide);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.tip').forEach((t) => { t.hidden = true; });
  });
}

function markets(main) {
  const data = Array.from({ length: 16 }, (_, i) => ({ coin: ['BITCOIN', 'ETHEREUM', 'SOLANA', 'HYPE'][i % 4], pool: `$${(i + 1) * 3}k` }));
  let view = 'grid';
  let page = 0;
  const size = 4;
  main.innerHTML = `
    <h1>Markets</h1>
    <div role="group" aria-label="View">
      <button type="button" data-view="grid" aria-pressed="true" aria-label="Grid view">▦</button>
      <button type="button" data-view="table" aria-pressed="false" aria-label="Table view">☰</button>
    </div>
    <div id="content"></div>
    <nav aria-label="Pagination">
      <button type="button" id="prev" aria-label="Previous page">‹</button>
      <span id="page-status" aria-live="polite"></span>
      <button type="button" id="next" aria-label="Next page">›</button>
    </nav>`;
  const render = () => {
    const items = data.slice(page * size, page * size + size);
    $('#content').innerHTML = view === 'grid'
      ? `<ul class="cards">${items.map((d) => `<li class="card"><strong>${d.coin}</strong> ${d.pool}</li>`).join('')}</ul>`
      : `<table><thead><tr><th>Coin</th><th>Pool</th></tr></thead><tbody>${items.map((d) => `<tr><td>${d.coin}</td><td>${d.pool}</td></tr>`).join('')}</tbody></table>`;
    $('#page-status').textContent = `Page ${page + 1} of ${data.length / size}`;
    $('#prev').disabled = page === 0;
    $('#next').disabled = page === data.length / size - 1;
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  };
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; render(); }));
  $('#prev').addEventListener('click', () => { page--; render(); });
  $('#next').addEventListener('click', () => { page++; render(); });
  render();
}

/** Common mistakes: clickable divs, no state, answers collapsed with max-height, motion ignoring the user setting. */
function brokenSupport(main, faq) {
  main.innerHTML = `<h1>Support</h1>${faq.map(([q, a]) => `
    <div class="bq">${q}</div>
    <div class="banswer" style="max-height:0;overflow:hidden;transition:max-height .4s"><p>${a}</p></div>`).join('')}`;
  for (const q of document.querySelectorAll('.bq')) {
    q.addEventListener('click', () => {
      const a = q.nextElementSibling;
      a.style.maxHeight = a.style.maxHeight === '0px' ? '200px' : '0px';
    });
  }
}

function support(main) {
  const faq = [
    ['What is a vault?', 'A vault pools deposits and runs one options strategy on them.'],
    ['Is my deposit safe?', 'Principal protected vaults only put the yield at risk.'],
    ['How are fees charged?', 'Fees are taken from the yield when a vault settles each week.'],
    ['Can I withdraw at any time?', 'Withdrawals are processed at the end of the weekly round.'],
  ];
  if (BROKEN) return brokenSupport(main, faq);
  main.innerHTML = `<h1>Support</h1><h2>Frequently asked questions</h2>
    ${faq.slice(0, 2).map(([q, a], i) => `
      <h3><button type="button" class="q" id="q${i}" aria-expanded="false" aria-controls="a${i}">${q}</button></h3>
      <div id="a${i}" role="region" aria-labelledby="q${i}" class="answer" hidden><p>${a}</p></div>`).join('')}
    ${faq.slice(2).map(([q, a]) => `<details><summary>${q}</summary><p class="answer">${a}</p></details>`).join('')}`;
  for (const b of document.querySelectorAll('.q')) {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
    });
  }
}

header();
const main = document.createElement('main');
document.body.append(main);
const p = location.pathname;
if (p === '/') home(main);
else if (p.startsWith('/vault/')) vault(main);
else if (p === '/pools') pools(main);
else if (p === '/markets') markets(main);
else if (p === '/support') support(main);
