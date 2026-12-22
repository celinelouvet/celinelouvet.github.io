---
id: barrel-export-style
title: Use named re-exports in leaf barrels and export star in top-level barrels
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/index.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/index.ts"
---

# Use named re-exports in leaf barrels and export star in top-level barrels

## Rule

Leaf barrels (a component or `parts/` folder) re-export by name: `export { X } from './X'`.
Top-level barrels (a category or `components/features`) use `export * from './folder'`.

## Rationale

Named re-exports keep a component's public surface explicit where it is defined; the top-level barrels
then only aggregate folders that already chose what to expose.

## Examples

### Bad

```typescript
// apps/website/src/components/core/list/components/index.ts (leaf barrel)
export * from './LinkItem';
export * from './TextItem';
```

### Good

```typescript
// apps/website/src/components/features/home/conventions/parts/index.ts (leaf)
export { ConventionDetails } from './ConventionDetails';
```

```typescript
// apps/website/src/components/features/index.ts (top level)
export * from './header';
export * from './home';
// …
```

## Enforcement

### Automated

- Linter rule: `none`: no ESLint rule distinguishes leaf and top-level barrels

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/index.ts`, check for:

- [ ] `export *` in a component's or `parts/` folder's own `index.ts`
- [ ] Long lists of named re-exports in a category or top-level barrel that only aggregates folders
- [ ] Do not flag untouched older leaf barrels that already use `export *`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
