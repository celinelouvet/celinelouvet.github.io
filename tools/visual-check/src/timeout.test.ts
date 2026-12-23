import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { withTimeout } from './timeout.ts';

describe('withTimeout', () => {
  it('resolves with the value when the promise settles in time', async () => {
    assert.equal(await withTimeout(Promise.resolve(42), 1000, 'quick'), 42);
  });

  it('rejects when the promise takes too long', async () => {
    await assert.rejects(
      withTimeout(new Promise(() => {}), 10, 'stuck page'),
      /stuck page timed out after 10 ms/,
    );
  });
});
