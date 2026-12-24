import { parseArgs } from 'node:util';

export type ResumeArgs = {
  pageUrl: string;
  outFolder: string;
};

const USAGE = 'Usage: resume [--pageUrl <url>] [--out <folder>]';

export class ResumeArgsError extends Error {
  constructor(reason: string) {
    super(`${reason}\n${USAGE}`);
  }
}

function parseResumeArgs(args: string[]) {
  try {
    return parseArgs({
      args,
      options: {
        pageUrl: { type: 'string', default: 'http://localhost:5173' },
        out: { type: 'string', default: '_generated' },
      },
      strict: true,
    });
  } catch (error) {
    throw new ResumeArgsError(
      error instanceof Error ? error.message : String(error),
    );
  }
}

export function readResumeArgs(args: string[]): ResumeArgs {
  const { values } = parseResumeArgs(args);

  return { pageUrl: values.pageUrl, outFolder: values.out };
}
