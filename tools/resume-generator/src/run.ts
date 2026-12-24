import { argv } from 'node:process';

import { type ResumeArgs, readResumeArgs } from './args.ts';
import { printPdf } from './generate.ts';

function readResumeArgsOrExit(): ResumeArgs {
  try {
    return readResumeArgs(argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

const { pageUrl, outFolder } = readResumeArgsOrExit();

try {
  await printPdf(pageUrl, outFolder);
} catch (error) {
  console.error('Error while generating the resume', { error });
  process.exit(1);
}
