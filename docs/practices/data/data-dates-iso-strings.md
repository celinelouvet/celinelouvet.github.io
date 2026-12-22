---
id: data-dates-iso-strings
title: Write data dates as ISO strings
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts", "apps/website/src/**/fixtures.ts", "apps/website/src/**/fixtures/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
  - "apps/website/src/**/fixtures.ts"
  - "apps/website/src/**/fixtures/**/*.ts"
---

# Write data dates as ISO strings

## Rule

Dates in data are ISO 8601 strings: `'2018-10-29'`, or `'2021'` when only the year is known. Never `Date`
objects or locale formats.

## Rationale

The data is plain, serialisable values typed `string`; `date-fns` parses ISO strings directly, and they
sort correctly as text. Locale formats (`'29/10/2018'`) are ambiguous and parse differently by browser.

## Examples

### Bad

```typescript
{ name: 'Scala.io 2018', language: 'FR', start: new Date(2018, 9, 29) },
{ name: 'Codeurs en Seine 2018', language: 'FR', start: '22/11/2018' },
```

### Good

```typescript
// apps/website/src/data/parts/conventions.ts
{ name: 'SFEIR - Soirée NoSQL', language: 'FR', start: '2014-12-16' },
// …
{ name: 'Codeurs en Seine 2018', language: 'FR', start: '2018-11-22' },
```

## Enforcement

### Automated

- Linter rule: `none`: date fields are typed `string`, so no type or lint check applies

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`,
`apps/website/src/**/fixtures.ts` or `apps/website/src/**/fixtures/**/*.ts`, check for:

- [ ] A `new Date(...)` or a non-ISO string (`'2023/07/31'`, `'29/10/2018'`) in a date field
- [ ] Do not flag year-only strings (`'2021'`, as in `data/parts/trainings.ts`), which are valid ISO

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
