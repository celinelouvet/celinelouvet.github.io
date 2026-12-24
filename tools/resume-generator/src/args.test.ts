import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { readResumeArgs } from './args.ts';

describe('readResumeArgs', () => {
  it('reads the page URL and output folder', () => {
    assert.deepEqual(
      readResumeArgs(['--pageUrl', 'http://localhost:4173', '--out', 'pdfs']),
      { pageUrl: 'http://localhost:4173', outFolder: 'pdfs' },
    );
  });

  it('defaults to the Vite dev server and _generated', () => {
    assert.deepEqual(readResumeArgs([]), {
      pageUrl: 'http://localhost:5173',
      outFolder: '_generated',
    });
  });

  it('rejects positional arguments, showing the usage', () => {
    assert.throws(
      () => readResumeArgs(['resume']),
      /Unexpected argument 'resume'.*\nUsage: resume \[--pageUrl <url>\] \[--out <folder>\]/s,
    );
  });

  it('rejects unknown options, showing the usage', () => {
    assert.throws(
      () => readResumeArgs(['--help']),
      /Unknown option '--help'.*\nUsage: resume/s,
    );
  });
});
