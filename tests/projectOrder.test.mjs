import { test } from 'node:test';
import assert from 'node:assert/strict';
import { orderedGroups, projectLinks } from '../src/view/projectOrder.js';

const ids = (g) => g.projects.map((p) => p.id);

test('research view: LLM group first, curated order', () => {
  const groups = orderedGroups('research');
  assert.equal(groups[0].id, 'llm-rag-nlp');
  assert.deepEqual(ids(groups[0]), [13, 14, 15, 16]);
  assert.equal(groups[1].id, 'computer-vision');
});

test('industry view: live demos lead, data analytics second', () => {
  const groups = orderedGroups('industry');
  assert.deepEqual(ids(groups[0]), [14, 16, 13, 15]);
  assert.equal(groups[1].id, 'data-analytics');
});

test('project with no links renders no link', () => {
  assert.deepEqual(projectLinks({ href: '', liveHref: undefined }), []);
});

test('live demo listed before code link', () => {
  assert.deepEqual(projectLinks({ href: 'https://g', liveHref: 'https://l' }), [
    { label: 'Live demo', href: 'https://l' },
    { label: 'View code', href: 'https://g' },
  ]);
});
