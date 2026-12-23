import { parseArgs } from 'node:util';

export type SlidesArgs = {
  pageUrl: string;
  outFolder: string;
  talkSubjectId: string;
};

const USAGE =
  'Usage: slides [--pageUrl <url>] [--out <folder>] <talkSubjectId>';

export class SlidesArgsError extends Error {
  constructor(reason: string) {
    super(`${reason}\n${USAGE}`);
  }
}

function parseSlidesArgs(args: string[]) {
  try {
    return parseArgs({
      args,
      options: {
        pageUrl: { type: 'string', default: 'http://localhost:5173' },
        out: { type: 'string', default: '_generated' },
      },
      strict: true,
      allowPositionals: true,
    });
  } catch (error) {
    throw new SlidesArgsError(
      error instanceof Error ? error.message : String(error),
    );
  }
}

export function readSlidesArgs(args: string[]): SlidesArgs {
  const { values, positionals } = parseSlidesArgs(args);

  if (positionals.length > 1) {
    throw new SlidesArgsError(
      `Please provide only one talk subject id, got: ${positionals.join(' ')}`,
    );
  }
  const [talkSubjectId] = positionals;
  if (!talkSubjectId) {
    throw new SlidesArgsError(
      'Please provide a talk subject id, e.g. highway-to-fail',
    );
  }

  return { pageUrl: values.pageUrl, outFolder: values.out, talkSubjectId };
}
