---
id: index-barrel-in-every-folder
title: Treat each folder's index.ts as its interface
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts"]
created: 2026-12-22
enforcement: lint
lint: folder-interface/no-index-bypass
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
---

# Treat each folder's index.ts as its interface

## Rule

Every folder of modules has an `index.ts` (or `index.tsx`), and that file is the folder's interface:

- code outside a folder imports only from the folder (its `index.ts`), never from a file inside it;
- the `index.ts` exports only what is used outside the folder;
- stories, tests and fixtures may import a folder's files directly.

The nearest index counts: code outside a folder may import a sub-folder's `index.ts` directly, past
the parent folder's index (`src/data/talks/highwayToFail` past `src/data/talks`).

## Rationale

Each folder has a visible public API, so a refactor inside a folder stays inside it: files can be
renamed, split or merged without touching their callers.

## Examples

### Bad

```typescript
// apps/website/src/components/features/slides/surveyResults/components/SurveyResultsChoice.tsx
import { useQuestionResults } from 'src/components/core/survey/surveyResults/useQuestionResults';
```

### Good

```typescript
// apps/website/src/components/core/survey/surveyResults/index.ts
export { useQuestionResults } from './useQuestionResults.hook';

// apps/website/src/components/features/slides/surveyResults/components/SurveyResultsChoice.tsx
import { useQuestionResults } from 'src/components/core';
```

## Enforcement

### Automated

- Linter rule: `folder-interface/no-index-bypass` (error), a local plugin in
  `packages/config-oxlint/src/folderInterface.plugin.ts`, on every linted package. It reports an
  import, `export … from`, `import()` or side-effect import (stylesheets included) that reaches a
  file past the nearest `index.ts` of a folder that doesn't contain the importer. It resolves `./`,
  `../` and the `src/` alias, and ignores a `?query` suffix. Off for stories, tests and fixtures.
- knip (`pnpm run knip`) reports index exports that nothing uses, in every workspace. It counts
  stories, tests and the folder's own files importing through the index as users. See
  `docs/practices/monorepo/check-unused-code-with-knip.md`.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new folder of modules with no `index.ts`
- [ ] An `index.ts` export that nothing outside the folder uses
- [ ] In `tools/`, which has no oxlint config, an import reaching into another folder's file when the folder has an index
- [ ] Do not flag slide-deck `components/` and `stories/` folders, which have no barrel in the current code, nor the root `apps/website/src` folder

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                      |
| -------- | ---------- | -------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                        |
| Standard | 2026-12-29 | The index is the folder's interface; bypasses checked by `no-index-bypass` |
