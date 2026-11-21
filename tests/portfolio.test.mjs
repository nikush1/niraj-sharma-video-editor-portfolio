import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJ, projectSlug } from '../lib/data.js';
import { SERVICE_PAGES } from '../lib/service-pages.js';

test('portfolio has 23 unique YouTube projects, seven featured, each with a unique page slug', () => {
  assert.equal(PROJ.length, 23);
  assert.equal(new Set(PROJ.map(project => project.y)).size, 23);
  assert.equal(new Set(PROJ.map(projectSlug)).size, 23);
  assert.equal(PROJ.filter(project => project.featured).length, 7);
});

test('every project has the fields its case-study page and video markup need', () => {
  for (const project of PROJ) {
    assert.ok(project.summary && project.purpose && project.contribution, `${project.y} text`);
    assert.ok(project.uploaded && project.seconds > 0, `${project.y} upload date and length`);
    assert.ok(project.story?.script?.length && project.story?.edit?.length, `${project.y} case study`);
  }
});

test('project category counts only include explicitly categorised work', () => {
  const count = category => PROJ.filter(project => project.categories?.includes(category)).length;
  assert.equal(count('d2c-meta'), 10);
  assert.equal(count('ugc'), 8);
  assert.equal(count('brand-stories'), 3);
  assert.equal(count('youtube-long'), 4);
  assert.equal(count('creator'), 6);
});

test('service page examples all point to existing portfolio projects', () => {
  const ids = new Set(PROJ.map(project => project.y));
  for (const service of SERVICE_PAGES) {
    for (const id of service.exampleProjectIds) assert.ok(ids.has(id), `${service.slug} references ${id}`);
  }
  assert.deepEqual(
    SERVICE_PAGES.find(service => service.slug === 'ugc-video-editing').exampleProjectIds,
    [],
    'do not present unverified portfolio work as UGC',
  );
});
