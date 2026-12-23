import { argv } from 'node:process';

import { type SlidesArgs, readSlidesArgs } from './args.ts';
import { printPdf } from './generate.ts';

function readSlidesArgsOrExit(): SlidesArgs {
  try {
    return readSlidesArgs(argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

const { pageUrl, outFolder, talkSubjectId } = readSlidesArgsOrExit();

try {
  await printPdf(pageUrl, talkSubjectId, outFolder);
} catch (error) {
  console.error('Error while generating slides', { error });
  process.exit(1);
}
