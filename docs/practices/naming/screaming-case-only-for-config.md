---
id: screaming-case-only-for-config
title: Use SCREAMING_CASE only for config-like constants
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

# Use SCREAMING_CASE only for config-like constants

## Rule

Use SCREAMING_CASE only for config or env-like constants (`DEFAULT_NAMESPACE`, `KIND`). Other module-level constants are camelCase (`sections`, `modes`).

## Rationale

SCREAMING_CASE flags a value that configures behaviour; data lists and lookups stay camelCase like any other value.

## Examples

### Bad

```typescript
export const SECTIONS = [ /* … */ ];
export const defaultNamespace = 'common';
```

### Good

```typescript
// apps/website/src/lib/i18n/constants.ts
export const DEFAULT_NAMESPACE = 'common';

// apps/website/src/components/features/header/colorModeMenu/colorModes.tsx
export const modes: ColorMode[] = ['light', 'dark', 'system'];
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks constant casing

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A data constant (list, map, lookup) in SCREAMING_CASE
- [ ] A config or env-like constant (default, kind, key name) in camelCase

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
