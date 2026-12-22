import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { viewportFor, websiteRoutes } from './routes.ts';

describe('websiteRoutes', () => {
  const routes = websiteRoutes();

  it('covers home, resume, slides and talk survey pages', () => {
    for (const route of [
      '/',
      '/resume/print/en',
      '/slides/highway-to-fail/print',
      '/talks/highway_to_fail/lyoncraft_2024/results',
      '/slides/highway-to-fail/results/lyoncraft_2024',
    ]) {
      assert.ok(routes.includes(route), `missing ${route}`);
    }
  });

  it('has no duplicates', () => {
    assert.equal(new Set(routes).size, routes.length);
  });
});

describe('viewportFor', () => {
  it('uses the slide size for slide pages, like the PDF generator', () => {
    assert.deepEqual(viewportFor('/slides/highway-to-fail/print'), {
      width: 1600,
      height: 900,
    });
  });

  it('uses a laptop size for other pages', () => {
    assert.deepEqual(viewportFor('/resume'), { width: 1280, height: 800 });
  });
});
