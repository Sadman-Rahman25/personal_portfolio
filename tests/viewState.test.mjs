import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseView, withView, DEFAULT_VIEW, VIEWS } from '../src/view/viewState.js';

test('default view is research', () => {
  assert.equal(DEFAULT_VIEW, 'research');
  assert.deepEqual(VIEWS, ['research', 'industry']);
  assert.equal(parseView(''), 'research');
});

test('parses industry, case-insensitive', () => {
  assert.equal(parseView('?view=industry'), 'industry');
  assert.equal(parseView('?view=INDUSTRY'), 'industry');
});

test('unknown view falls back to research', () => {
  assert.equal(parseView('?view=foo'), 'research');
});

test('withView keeps other params', () => {
  assert.equal(withView('?utm_source=li', 'industry'), '?utm_source=li&view=industry');
});

test('withView drops the param for the default view', () => {
  assert.equal(withView('?view=industry&a=1', 'research'), '?a=1');
  assert.equal(withView('?view=industry', 'research'), '');
});
