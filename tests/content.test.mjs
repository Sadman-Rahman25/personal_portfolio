import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as content from '../src/constants/index.js';

const publicPath = (p) => new URL(`../public/${p.replace(/^\//, '')}`, import.meta.url);
const { projectData, projectGroups, groupOrderByView, sectionOrderByView, publications } = content;
const sorted = (xs) => [...xs].sort();

test('no pasted AI citation artefacts in content', () => {
  const raw = readFileSync(new URL('../src/constants/index.js', import.meta.url), 'utf8');
  assert.ok(!raw.includes('contentReference'));
});

test('every project has named tags whose logos exist', () => {
  for (const p of projectData) {
    assert.ok(p.tags.length > 0, `${p.title} has no tags`);
    for (const t of p.tags) {
      assert.ok(t.name, `${p.title} has a tag without a name`);
      if (t.path) assert.ok(existsSync(publicPath(t.path)), `missing logo ${t.path}`);
    }
  }
});

test('every project image exists', () => {
  for (const p of projectData) assert.ok(existsSync(publicPath(p.image)), `missing image ${p.image}`);
});

test('every project is in exactly one group', () => {
  const ids = projectGroups.flatMap((g) => g.projectIds);
  assert.deepEqual(sorted(ids), sorted(projectData.map((p) => p.id)));
});

test('each view orders every group exactly once', () => {
  const groupIds = sorted(projectGroups.map((g) => g.id));
  for (const view of ['research', 'industry']) assert.deepEqual(sorted(groupOrderByView[view]), groupIds);
});

test('each view shows every section exactly once', () => {
  assert.deepEqual(sorted(sectionOrderByView.research), sorted(sectionOrderByView.industry));
  assert.equal(new Set(sectionOrderByView.research).size, sectionOrderByView.research.length);
});

test('views lead with different sections after About', () => {
  assert.equal(sectionOrderByView.research[2], 'research');
  assert.equal(sectionOrderByView.industry[2], 'experience');
});

test('journal paper links to ScienceDirect', () => {
  assert.match(publications[0].href, /^https:\/\/www\.sciencedirect\.com\//);
});

test('each view links its own CV', () => {
  assert.equal(content.cvHrefByView.research, '/Sadman_Rahman_CV.pdf');
  assert.equal(content.cvHrefByView.industry, '/Sadman_Rahman_CV_Industry.pdf');
});

test('industry experience bullets follow the industry CV order', () => {
  const { research, industry } = content.experiences[0].contentsByView;
  assert.match(industry[0], /RAG-based FAQ assistant/);
  assert.match(industry[1], /LSP Tracker/);
  assert.deepEqual([...research].sort(), [...industry].sort());
});

test('industry about text uses the CV profile statement', () => {
  assert.match(content.aboutCopyByView.industry, /data analytics, generative AI, retrieval-augmented generation \(RAG\) and machine learning/);
});

test('each view has its own tech stack', () => {
  assert.ok(content.techStackByView.research.length >= 4);
  assert.ok(content.techStackByView.industry.some((g) => /Flask, MERN Stack/.test(g.items)));
});

test('research statement is present', () => {
  assert.ok(content.researchStatement.paragraphs.length >= 2);
  assert.ok(content.researchStatement.directions.length >= 2);
});

test('experience is the BRAC role, not template data', () => {
  assert.match(content.experiences[0].title, /BRAC BRIDGE/);
  const raw = JSON.stringify(content.experiences);
  assert.ok(!raw.includes('Passive Defense'));
});

test('live LSP Tracker app is not linked', () => {
  const raw = readFileSync(new URL('../src/constants/index.js', import.meta.url), 'utf8');
  assert.ok(!raw.includes('script.google.com'));
});

for (const view of ['research', 'industry']) {
  test(`published ${view} CV exists and carries no third-party contact details`, async () => {
    const { execFileSync } = await import('node:child_process');
    const file = publicPath(content.cvHrefByView[view]);
    assert.ok(existsSync(file), 'CV file missing');
    const text = execFileSync('pdftotext', [file.pathname, '-']).toString();
    assert.ok(!text.includes('jannatun@'), 'referee email present');
    assert.ok(!text.includes('01711084402'), 'referee phone present');
    assert.ok(!text.includes('01580527850'), 'emergency contact present');
    assert.match(text, /References available on request/);
    assert.match(text, /S\. M\. Sadman Rahman/);
  });
}

test('footer social icons are white so they show on the dark footer', () => {
  for (const s of content.mySocials) {
    const svg = readFileSync(publicPath(s.icon), 'utf8');
    assert.match(svg, /fill="(white|#fff|#ffffff)"/i, `${s.name} icon is not white`);
  }
});

test('research statement no longer states plans to return to Bangladesh', () => {
  const text = JSON.stringify(content.researchStatement);
  assert.ok(!/bring this work back/i.test(text));
  assert.ok(!('closing' in content.researchStatement));
});

test('index.html carries link-preview tags with an existing absolute image', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const meta = (attr, key) => html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]+)"`))?.[1];
  assert.ok(meta('name', 'description')?.length > 50, 'meta description');
  assert.equal(meta('property', 'og:title'), 'S.M. Sadman Rahman');
  assert.ok(meta('property', 'og:description')?.length > 50, 'og:description');
  assert.equal(meta('property', 'og:url'), 'https://personalportfolio-rho-gules.vercel.app/');
  const image = meta('property', 'og:image');
  assert.match(image, /^https:\/\/personalportfolio-rho-gules\.vercel\.app\/og-image\.jpg$/);
  assert.ok(existsSync(publicPath('/og-image.jpg')), 'og image file missing');
  assert.equal(meta('name', 'twitter:card'), 'summary_large_image');
});
