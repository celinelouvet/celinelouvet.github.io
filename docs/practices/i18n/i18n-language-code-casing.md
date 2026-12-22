---
id: i18n-language-code-casing
title: Write locale codes lowercase and display languages uppercase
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

# Write locale codes lowercase and display languages uppercase

## Rule

i18n and locale codes are lowercase (`'fr'`, `'en'`). Display data, such as a convention's or podcast's
`language`, is uppercase (`'FR'`).

## Rationale

i18next, `date-fns` locales and `<html lang>` expect lowercase codes. The `language` field of conventions
and podcasts is display text, shown next to the date, and is written uppercase in
`data/parts/conventions.ts` and `data/parts/podcasts.ts`; fixtures and stories should match the data.

## Examples

### Bad

```tsx
// apps/website/src/components/features/talks/conventionDetails/ConventionDetails.stories.tsx
convention: {
  name: 'BreizhCamp 2023',
  // …
  language: 'fr',
```

### Good

```typescript
// apps/website/src/data/parts/conventions.ts
[
  'scala_io_2018',
  {
    name: 'Scala.io 2018',
    language: 'FR',
    // …
  },
],
```

```typescript
// apps/website/src/lib/i18n/constants.ts
export const AVAILABLE_LANGUAGES: Language[] = [{ key: 'en' }, { key: 'fr' }];
```

## Enforcement

### Automated

- Linter rule: `none`: `language` is typed `string`, so no type or lint check applies

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`,
check for:

- [ ] An uppercase code (`'FR'`, `'EN'`) passed to i18next, `date-fns`, `Languages` or a locale path
- [ ] A lowercase `language: 'fr'` in data, fixtures or stories for a convention, podcast or talk
- [ ] Do not flag older stories the PR does not touch

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
