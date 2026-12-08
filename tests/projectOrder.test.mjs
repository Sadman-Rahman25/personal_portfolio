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

test('industry view: featured projects follow the industry CV order', () => {
  const groups = orderedGroups('industry');
  assert.equal(groups[0].id, 'featured');
  assert.deepEqual(ids(groups[0]), [3, 14, 13, 15]);
  assert.deepEqual(ids(groups[1]), [16]);
});

test('each view lists every project exactly once, with no empty groups', async () => {
  const { projectData } = await import('../src/constants/index.js');
  const all = projectData.map((p) => p.id).sort((a, b) => a - b);
  for (const view of ['research', 'industry']) {
    const groups = orderedGroups(view);
    assert.ok(groups.every((g) => g.projects.length > 0), `${view} has an empty group`);
    assert.deepEqual(groups.flatMap(ids).sort((a, b) => a - b), all);
  }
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
