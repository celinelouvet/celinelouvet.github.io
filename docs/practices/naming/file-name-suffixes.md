---
id: file-name-suffixes
title: Use the house file-name suffixes
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
---

# Use the house file-name suffixes

## Rule

Mark a file's role with its suffix: `.recipe.ts`, `.slot-recipe.ts`, `.override.tsx`, `.stories.tsx`, `.hook.ts`, `.config.ts`, `.fixtures.ts`, `.component.tsx` (lazy-loaded slide visuals), `data.<lang>.ts`, `talk.fr.ts`.

## Rationale

Suffixes let tooling and readers find every recipe, story, hook or fixture by glob. Most files follow them; the few exceptions (`.recipe.tsx` headings, `useQuestionResults.ts`) are the odd ones out.

## Examples

### Bad

```text
# from the repo (older exceptions)
apps/website/src/components/core/typography/headings/h2Heading/H2Heading.recipe.tsx
apps/website/src/components/core/survey/surveyResults/useQuestionResults.ts
```

### Good

```text
# from the repo
apps/website/src/components/core/list/List.slot-recipe.ts
apps/website/src/hooks/useLogger.hook.ts
apps/website/src/theme/semantic-tokens.config.ts
apps/website/src/components/features/resume/parts/experiences/fixtures/tasks.fixtures.ts
apps/website/src/components/slideDecks/choiceMustGoOn/contents/Title.component.tsx
apps/website/src/data/talks/permissionsMysteries/talk.fr.ts
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks file suffixes

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new recipe, slot recipe, override, story, hook, config, fixtures or lazy-loaded slide visual file without its suffix
- [ ] A new recipe file ending in `.recipe.tsx` instead of `.recipe.ts`
- [ ] Do not flag the existing `.recipe.tsx` headings, `TimeText.recipe.tsx` or `useQuestionResults.ts` unless the PR touches them

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
