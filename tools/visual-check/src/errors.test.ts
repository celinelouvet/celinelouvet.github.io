import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { newErrors } from './errors.ts';

describe('newErrors', () => {
  it('ignores errors already present in the baseline', () => {
    assert.deepEqual(newErrors(['console: boom'], ['console: boom']), []);
  });

  it('reports errors missing from the baseline', () => {
    assert.deepEqual(
      newErrors(['console: boom'], ['console: boom', 'pageerror: new']),
      ['pageerror: new'],
    );
  });

  it('treats errors differing only by numbers as the same', () => {
    assert.deepEqual(
      newErrors(
        ['console: path "M890,NaNC1023.3"'],
        ['console: path "M370,NaNC307.7"'],
      ),
      [],
    );
  });

  it('reports every error when there is no baseline', () => {
    assert.deepEqual(newErrors(null, ['console: boom']), ['console: boom']);
  });
});
