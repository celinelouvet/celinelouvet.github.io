import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PNG } from 'pngjs';

import { diff, isChanged } from './compare.ts';

function png(
  width: number,
  height: number,
  paint?: (x: number, y: number) => number,
): Buffer {
  const image = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const value = paint ? paint(x, y) : 255;
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
  }
  return PNG.sync.write(image);
}

describe('diff', () => {
  it('finds no change between identical images', () => {
    const result = diff(png(10, 10), png(10, 10));

    assert.equal(result.changedPixels, 0);
    assert.equal(result.diffPng, null);
  });

  it('counts a single changed pixel', () => {
    const changed = png(10, 10, (x, y) => (x === 3 && y === 4 ? 0 : 255));

    const result = diff(png(10, 10), changed);

    assert.equal(result.changedPixels, 1);
    assert.ok(result.diffPng);
  });

  it('counts every pixel as changed when sizes differ', () => {
    const result = diff(png(10, 10), png(10, 11));

    assert.equal(result.changedPixels, 110);
  });
});

describe('isChanged', () => {
  it('ignores anti-aliasing noise of a few pixels', () => {
    assert.equal(isChanged(2), false);
    assert.equal(isChanged(20), false);
  });

  it('reports visible changes', () => {
    assert.equal(isChanged(21), true);
  });
});
