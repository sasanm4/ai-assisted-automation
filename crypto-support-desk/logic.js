// Shared logic for Crypto Support Desk. Works in browser and Node (tests).
(function (root) {
  'use strict';
  const TEMPLATES = {
    safety: { title: 'Safety opener', body: "Hi {{name}}, I can help in writing. Safety first: never share your seed phrase, private key, password, or one-time codes with anyone — including me." },
    intake: { title: 'Intake questions', body: 'Please send: wallet/exchange, coin + network, transaction hash, date/amount, exact error, and what you tried. No passwords or codes.' },
    missing: { title: 'Transaction not arriving', body: 'Let us verify before sending more: hash confirmed? Address exact? Receiving service supports that network/token? Send the hash and we will check together.' },
    wrongNetwork: { title: 'Wrong network sent', body: 'Please do not send more funds to fix it. Document hash, amount, source/destination networks and timestamps; recovery depends on who controls the receiving address.' },
    scam: { title: 'Suspicious message', body: 'Pause: urgency + DM support + a link is the classic scam pattern. Do not click or connect a wallet. Use only the official app/site you type yourself.' },
    testSend: { title: 'Before any send', body: 'Confirm network, paste the address, compare first/last characters, send a small test amount first, wait for arrival, then send the rest.' },
    closeout: { title: 'Close-out summary', body: 'Summary: {{steps}}. Result: {{result}}. Prevention tip: {{tip}}. Keep this thread to re-read every step.' }
  };
  const CHECKLIST = [
    'I am using the official app/website (typed by me, not a DM/search-ad link)',
    'Network matches on both sides (e.g. ERC-20 vs BEP-20 vs TRC-20)',
    'Address pasted, first/last characters compared',
    'Token/coin is supported by the receiver on that network',
    'Small test transaction sent and arrived first',
    'Amount and fees reviewed; this is not rushed by anyone',
    'No seed phrase, password, or code shared with anyone'
  ];
  const SAMPLE_TICKETS = [
    { title: 'SAMPLE: USDT deposit not arriving', category: 'crypto', priority: 'high', status: 'open', network: 'TRC-20', txhash: '', notes: 'Synthetic sample ticket.' },
    { title: 'SAMPLE: Excel duplicates cleanup', category: 'data', priority: 'medium', status: 'pending', network: '', txhash: '', notes: 'Synthetic sample ticket.' },
    { title: 'SAMPLE: Login verification question', category: 'account', priority: 'low', status: 'closed', network: '', txhash: '', notes: 'Synthetic sample ticket.' }
  ];
  function summarize(tickets) {
    const by = key => tickets.reduce((acc, t) => ((acc[t[key] || 'unspecified'] = (acc[t[key] || 'unspecified'] || 0) + 1), acc), {});
    return { total: tickets.length, byStatus: by('status'), byPriority: by('priority'), byCategory: by('category'),
             open: tickets.filter(t => t.status !== 'closed').length };
  }
  function filterTickets(tickets, query, status) {
    const q = (query || '').trim().toLowerCase();
    return tickets.filter(t => (!status || t.status === status) &&
      (!q || JSON.stringify(t).toLowerCase().includes(q)));
  }
  function checkAddressFormat(value) {
    const v = String(value || '').trim();
    if (!v) return { ok: false, kind: 'empty', message: 'Paste an address or hash first.' };
    if (/^0x[a-fA-F0-9]{40}$/.test(v)) return { ok: true, kind: 'evm-address', message: 'Looks like an EVM address (0x + 40 hex). Still verify network and first/last characters.' };
    if (/^0x[a-fA-F0-9]{64}$/.test(v)) return { ok: true, kind: 'evm-txhash', message: 'Looks like an EVM transaction hash.' };
    if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(v)) return { ok: true, kind: 'tron-address', message: 'Looks like a TRON address (starts with T, 34 chars).' };
    if (/^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,62}$/.test(v)) return { ok: true, kind: 'bitcoin-address', message: 'Looks like a Bitcoin address format.' };
    if (/^[a-fA-F0-9]{64}$/.test(v)) return { ok: true, kind: 'hash', message: 'Looks like a 64-character hex hash.' };
    return { ok: false, kind: 'unknown', message: 'Format not recognized. Double-check for missing/extra characters; do not send funds based on this check.' };
  }
  function containsSecret(text) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    return /seed phrase|private key|mnemonic/i.test(text || '') || (words.length >= 12 && words.every(w => /^[a-z]+$/.test(w)));
  }
  const api = { TEMPLATES, CHECKLIST, SAMPLE_TICKETS, summarize, filterTickets, checkAddressFormat, containsSecret };
  root.SupportDesk = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
