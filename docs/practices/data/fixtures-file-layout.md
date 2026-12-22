---
id: fixtures-file-layout
title: Put fixtures in fixtures.ts or a fixtures folder with a barrel
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/fixtures.ts", "apps/website/src/**/fixtures/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/fixtures.ts"
  - "apps/website/src/**/fixtures/**/*.ts"
---

# Put fixtures in fixtures.ts or a fixtures folder with a barrel

## Rule

Story fixtures go in a `fixtures.ts` next to the stories or, when they grow, in a `fixtures/` folder of
`<topic>.fixtures.ts` files re-exported by `fixtures/index.ts`. Stories import from `./fixtures`.

## Rationale

Both layouts are imported the same way (`from './fixtures'`), so a `fixtures.ts` can grow into a folder
without touching the stories. The `.fixtures.ts` suffix tells each file's purpose apart from component
code.

## Examples

### Bad

```text
// apps/website/src/components/features/resume/parts/podcasts/fixtures/
fixtures/
├── fixtures.ts
└── index.ts
```

### Good

```text
// apps/website/src/components/features/resume/parts/experiences/fixtures/
fixtures/
├── common.fixtures.ts
├── index.ts
├── projects.fixtures.ts
├── stacks.fixtures.ts
└── tasks.fixtures.ts
```

```typescript
// apps/website/src/components/features/resume/parts/experiences/fixtures/index.ts
export * from './common.fixtures';
export * from './projects.fixtures';
export * from './stacks.fixtures';
export * from './tasks.fixtures';
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks file names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/fixtures.ts` or
`apps/website/src/**/fixtures/**/*.ts`, check for:

- [ ] Fixtures declared inline in a story file when they are shared by several stories
- [ ] A `fixtures/` folder whose files are not named `<topic>.fixtures.ts`, or with no `index.ts` barrel
- [ ] Stories importing a single fixture file by path (`./fixtures/projects.fixtures`) instead of `./fixtures`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
