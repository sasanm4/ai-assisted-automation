// Crypto Support Desk PWA — dashboard, tickets, templates, checklist.
// All data stays in localStorage on this device.
(function () {
  'use strict';
  const { TEMPLATES, CHECKLIST, SAMPLE_TICKETS, summarize, filterTickets, checkAddressFormat, containsSecret } = window.SupportDesk;
  const KEY = 'crypto-support-desk-v1';
  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { tickets: [], checks: {} }; }
    catch { return { tickets: [], checks: {} }; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function toast(msg) { const el = document.createElement('div'); el.textContent = msg;
    el.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:12px 18px;border-radius:999px;z-index:99';
    document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }
  async function copy(text) { try { await navigator.clipboard.writeText(text); toast('Copied'); }
    catch { prompt('Copy this text:', text); } }

  // Tabs
  function showTab(name) {
    document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab').forEach(s => s.classList.toggle('active', s.id === 'tab-' + name));
  }
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
  document.querySelectorAll('[data-goto]').forEach(b => b.addEventListener('click', () => showTab(b.dataset.goto)));
  document.querySelectorAll('[data-template]').forEach(b => b.addEventListener('click', () => copy(TEMPLATES[b.dataset.template].body)));

  function ticketHtml(t, i) {
    return `<article class="ticket"><span class="badge ${esc(t.priority)}">${esc(t.priority)}</span>` +
      `<span class="badge ${esc(t.status)}">${esc(t.status)}</span><span class="badge">${esc(t.category)}</span>` +
      `<h3>${esc(t.title)}</h3><p class="meta">${esc(t.network || '')} ${esc(t.txhash || '')}<br>${esc(t.created || '')}</p>` +
      `<p>${esc(t.notes || '')}</p>` +
      `<button data-act="cycle" data-i="${i}" type="button">Advance status</button> ` +
      `<button data-act="copy" data-i="${i}" type="button">Copy summary</button> ` +
      `<button data-act="delete" data-i="${i}" type="button">Delete</button></article>`;
  }
  function render() {
    const s = summarize(state.tickets);
    $('stats').innerHTML = [[s.total,'Total tickets'],[s.open,'Open / pending'],[s.byStatus.closed||0,'Closed'],
      [(s.byPriority.high||0)+(s.byPriority.urgent||0),'High / urgent']]
      .map(([n,label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`).join('');
    $('recent').innerHTML = state.tickets.slice(-3).reverse().map(t => ticketHtml(t, state.tickets.indexOf(t))).join('') || '<p>No tickets yet. Add one or load samples in Tools.</p>';
    const list = filterTickets(state.tickets, $('search').value, $('filterStatus').value);
    $('ticketList').innerHTML = list.map(t => ticketHtml(t, state.tickets.indexOf(t))).join('') || '<p>No matching tickets.</p>';
    const done = CHECKLIST.filter((_, i) => state.checks[i]).length;
    $('checkProgress').textContent = done + ' / ' + CHECKLIST.length + ' checks complete' + (done === CHECKLIST.length ? ' — ready, with a test send first.' : '');
  }
  document.body.addEventListener('click', e => {
    const btn = e.target.closest('[data-act]'); if (!btn) return;
    const t = state.tickets[Number(btn.dataset.i)]; if (!t) return;
    if (btn.dataset.act === 'delete' && confirm('Delete this ticket?')) state.tickets.splice(Number(btn.dataset.i), 1);
    if (btn.dataset.act === 'cycle') t.status = t.status === 'open' ? 'pending' : t.status === 'pending' ? 'closed' : 'open';
    if (btn.dataset.act === 'copy') copy(`${t.title} [${t.category}/${t.priority}/${t.status}] ${t.network || ''} ${t.txhash || ''} ${t.notes || ''}`);
    save(); render();
  });
  $('ticketForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (containsSecret(data.notes) || containsSecret(data.title)) {
      alert('Stop: this looks like it may contain a seed phrase/private key. Never store or share secrets. Ticket not saved.'); return;
    }
    state.tickets.push({ ...data, created: new Date().toISOString().slice(0, 16).replace('T', ' ') });
    e.target.reset(); save(); render(); toast('Ticket added');
  });
  $('search').addEventListener('input', render);
  $('filterStatus').addEventListener('change', render);

  // Templates
  $('templateList').innerHTML = Object.entries(TEMPLATES).map(([key, t]) =>
    `<button class="card template" data-key="${key}" type="button"><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></button>`).join('');
  $('templateList').addEventListener('click', e => {
    const card = e.target.closest('[data-key]'); if (card) copy(TEMPLATES[card.dataset.key].body);
  });

  // Checklist
  $('checklist').innerHTML = CHECKLIST.map((item, i) =>
    `<label class="check"><input type="checkbox" data-check="${i}" ${state.checks[i] ? 'checked' : ''}><span>${esc(item)}</span></label>`).join('');
  $('checklist').addEventListener('change', e => { state.checks[e.target.dataset.check] = e.target.checked; save(); render(); });
  $('resetChecklist').addEventListener('click', () => { state.checks = {}; save(); location.reload(); });

  // Tools
  $('addrBtn').addEventListener('click', () => { $('addrResult').textContent = checkAddressFormat($('addrInput').value).message; });
  $('seedBtn').addEventListener('click', () => { state.tickets.push(...SAMPLE_TICKETS.map(t => ({ ...t, created: 'sample' }))); save(); render(); toast('Sample tickets loaded'); });
  $('wipeBtn').addEventListener('click', () => { if (confirm('Delete all local tickets and checklist data?')) { localStorage.removeItem(KEY); location.reload(); } });
  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.tickets, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'crypto-support-desk-tickets.json'; a.click(); URL.revokeObjectURL(a.href);
  });

  // Theme + PWA install + service worker
  if (localStorage.getItem('csd-theme') === 'dark') document.body.classList.add('dark');
  $('themeBtn').addEventListener('click', () => { document.body.classList.toggle('dark');
    localStorage.setItem('csd-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); });
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('installBtn').hidden = false; });
  $('installBtn').addEventListener('click', async () => { if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; } });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  render();
})();
