---
id: tools-run-typescript-directly
title: Run tools as plain TypeScript with Node built-ins
stage: standard
applies_to: [typescript, json]
file_patterns: ["tools/*/src/**/*.ts", "tools/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "tools/*/src/**/*.ts"
  - "tools/*/package.json"
---

# Run tools as plain TypeScript with Node built-ins

## Rule

Tools run TypeScript directly (`node src/run.ts`, no build step), import local files with `.ts`
extensions and built-ins with the `node:` prefix, parse arguments with `parseArgs` from `node:util`,
and write their output to the gitignored `_generated/` folder.

## Rationale

Node 24 runs `.ts` files natively, which only resolves imports written with their real extension, so
tools need no tsup build. `parseArgs` is built into Node, which removes the `commander` dependency;
`_generated/` is listed in `.gitignore` so generated PDFs are never committed.

## Examples

### Bad

```typescript
// tools/slides-generator/src/run.ts (older: commander)
import { program } from 'commander';
import { printPdf } from './generate.ts';

program
  .option('--out [out]', 'The output folder for the generated slides', '_generated')
// …
```

### Good

```typescript
// tools/resume-generator/src/args.ts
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

// tools/resume-generator/src/run.ts (excerpt)
function readResumeArgsOrExit(): ResumeArgs {
  try {
    return readResumeArgs(argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
```

## Enforcement

### Automated

- Linter rule: `none`: tools have no ESLint config; `allowImportingTsExtensions` in their
  `tsconfig.json` only allows `.ts` imports

### AI Review Instructions

When reviewing a PR that touches files matching `tools/*/src/**/*.ts` or `tools/*/package.json`, check
for:

- [ ] A build step (tsup, tsc emit) added to a tool, or an entry point not run as
      `node src/<file>.ts`
- [ ] Local imports without the `.ts` extension, or Node built-ins without `node:` (`'path'`, `'fs'`)
- [ ] New argument parsing with `commander` or another library instead of `node:util` `parseArgs`
- [ ] Output written anywhere other than `_generated/` by default
- [ ] Do not flag the existing `commander` usage in `tools/slides-generator/src/run.ts` unless the PR
      touches that file

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
