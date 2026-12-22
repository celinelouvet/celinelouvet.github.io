---
id: id-casing-by-place
title: Case ids by where they live
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Case ids by where they live

## Rule

- Data ids are snake_case (`scala_io_2018`, `permissions_mysteries`).
- Deck keys and URL segments are kebab-case (`permissions-mysteries`, `print-notes`).
- Route params are camelCase (`:talkSubjectId`).

## Rationale

All existing ids follow this split: data ids are stable identifiers in data files, URL-facing strings use the web's kebab-case, and route params match the camelCase variable they are read into.

## Examples

### Bad

```typescript
conventionId: 'scala-io-2018',
'permissions_mysteries': { slides, metadata },
<Route path=":talk_subject_id">
```

### Good

```tsx
// apps/website/src/data/parts/talks.ts
conventionId: 'scala_io_2018',

// apps/website/src/components/slideDecks/index.ts
'permissions-mysteries': {

// apps/website/src/App.tsx
<Route path=":talkSubjectId">
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks id casing

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`, check for:

- [ ] A new data id (talk subject, convention…) not in snake_case
- [ ] A new deck key or URL path segment not in kebab-case
- [ ] A new route param not in camelCase

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
