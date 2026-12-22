---
id: satisfies-for-literal-data
title: Use satisfies rather than type annotations for literal data and configs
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

# Use satisfies rather than type annotations for literal data and configs

## Rule

Check literal data and config objects with `satisfies` (`] satisfies Talk[]`,
`satisfies Meta<typeof X>`) instead of annotating the variable (`const x: Talk[] = [...]`).

## Rationale

`satisfies` validates the literal against the type while keeping its precise inferred type (literal
keys and values), which annotations widen away.

## Examples

### Bad

```typescript
// apps/website/src/lib/i18n/constants.ts
export const AVAILABLE_LANGUAGES: Language[] = [{ key: 'en' }, { key: 'fr' }];
```

### Good

```typescript
// apps/website/src/theme/conditions.config.ts
export const conditions = {
  print: '@media print',
} satisfies SystemConfig['conditions'];
```

```typescript
// apps/website/src/data/parts/talks.ts
export const talks = [
  // …
] satisfies Talk[];
```

## Enforcement

### Automated

- Linter rule: `none`: no ESLint rule prefers `satisfies` over annotations

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] `const x: T = { … }` or `const x: T[] = [ … ]` for literal data, configs or story `meta`
- [ ] Do not flag annotations on variables built at runtime (`const data: DataNode[] = []` filled
      later), function parameters or return types

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
