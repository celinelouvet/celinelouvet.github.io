import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { readSlidesArgs } from './args.ts';

describe('readSlidesArgs', () => {
  it('reads the talk subject, page URL and output folder', () => {
    assert.deepEqual(
      readSlidesArgs([
        '--pageUrl',
        'http://localhost:4173',
        '--out',
        '_generated/highway-to-fail',
        'highway-to-fail',
      ]),
      {
        pageUrl: 'http://localhost:4173',
        outFolder: '_generated/highway-to-fail',
        talkSubjectId: 'highway-to-fail',
      },
    );
  });

  it('defaults to the Vite dev server and _generated', () => {
    assert.deepEqual(readSlidesArgs(['permissions-mysteries']), {
      pageUrl: 'http://localhost:5173',
      outFolder: '_generated',
      talkSubjectId: 'permissions-mysteries',
    });
  });

  it('requires a talk subject, showing the usage', () => {
    assert.throws(
      () => readSlidesArgs([]),
      /Please provide a talk subject id.*\nUsage: slides \[--pageUrl <url>\] \[--out <folder>\] <talkSubjectId>/s,
    );
  });

  it('accepts only one talk subject', () => {
    assert.throws(
      () => readSlidesArgs(['highway-to-fail', 'permissions-mysteries']),
      /Please provide only one talk subject id.*\nUsage: slides/s,
    );
  });

  it('rejects unknown options, showing the usage', () => {
    assert.throws(
      () => readSlidesArgs(['--outFolder', 'x', 'deck']),
      /Unknown option '--outFolder'.*\nUsage: slides/s,
    );
  });
});
