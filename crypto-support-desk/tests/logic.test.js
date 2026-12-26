// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const { summarize, filterTickets, checkAddressFormat, containsSecret, TEMPLATES, CHECKLIST } = require('../logic.js');

test('summarize counts statuses and open tickets', () => {
  const s = summarize([
    { status: 'open', priority: 'high', category: 'crypto' },
    { status: 'closed', priority: 'low', category: 'data' }
  ]);
  assert.equal(s.total, 2);
  assert.equal(s.open, 1);
  assert.equal(s.byCategory.crypto, 1);
});

test('filterTickets searches and filters by status', () => {
  const tickets = [{ title: 'USDT missing', status: 'open' }, { title: 'Excel cleanup', status: 'closed' }];
  assert.equal(filterTickets(tickets, 'usdt', '').length, 1);
  assert.equal(filterTickets(tickets, '', 'closed').length, 1);
});

test('checkAddressFormat recognizes common formats', () => {
  assert.equal(checkAddressFormat('0x' + 'a'.repeat(40)).kind, 'evm-address');
  assert.equal(checkAddressFormat('T' + '1'.repeat(33)).kind, 'tron-address');
  assert.equal(checkAddressFormat('not an address').ok, false);
  assert.equal(checkAddressFormat('').ok, false);
});

test('containsSecret flags seed-phrase-like text', () => {
  assert.equal(containsSecret('my seed phrase is ...'), true);
  assert.equal(containsSecret('deposit not arriving on TRC-20'), false);
});

test('templates and checklist are present and safe', () => {
  assert.ok(TEMPLATES.safety.body.includes('never share'));
  assert.ok(CHECKLIST.length >= 5);
});
