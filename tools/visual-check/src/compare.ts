import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

export type DiffResult = { changedPixels: number; diffPng: Buffer | null };

export function diff(a: Buffer, b: Buffer): DiffResult {
  const before = PNG.sync.read(a);
  const after = PNG.sync.read(b);

  if (before.width !== after.width || before.height !== after.height) {
    const width = Math.max(before.width, after.width);
    const height = Math.max(before.height, after.height);
    return { changedPixels: width * height, diffPng: null };
  }

  const { width, height } = before;
  const output = new PNG({ width, height });
  const changedPixels = pixelmatch(
    before.data,
    after.data,
    output.data,
    width,
    height,
    {
      threshold: 0.1,
    },
  );

  return {
    changedPixels,
    diffPng: changedPixels > 0 ? PNG.sync.write(output) : null,
  };
}

// Font anti-aliasing flips a few pixels between identical renders of tall pages.
const NOISE_PIXELS = 20;

export function isChanged(changedPixels: number): boolean {
  return changedPixels > NOISE_PIXELS;
}
