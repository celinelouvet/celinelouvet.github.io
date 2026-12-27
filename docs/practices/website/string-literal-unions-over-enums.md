---
id: string-literal-unions-over-enums
title: Use string-literal unions and a type guard, not enums
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: eslint-js/no-restricted-syntax
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Use string-literal unions and a type guard, not enums

## Rule

In the website, model a closed set of values as a string-literal union, with a list of values and an
`isX(value): value is X` type guard when strings from outside must be narrowed. Don't declare enums.

## Rationale

No enum is declared in the website: unions need no runtime object, accept plain strings from Chakra or
the router, and the type guard narrows them safely. Enums stay in `@repo/models` (`SurveyState`).

## Examples

### Bad

```typescript
export enum ColorMode {
  Light = 'light',
  Dark = 'dark',
  System = 'system',
}
```

### Good

```typescript
// apps/website/src/components/features/header/colorModeMenu/colorModes.tsx
export type ColorMode = 'light' | 'dark' | 'system';

export const modes: ColorMode[] = ['light', 'dark', 'system'];

export function isColorMode(value: string): value is ColorMode {
  return modes.includes(value as ColorMode);
}
```

## Enforcement

### Automated

- Linter rule: `eslint-js/no-restricted-syntax` (warn; ESLint's rule run through `oxlint-plugin-eslint`) on `enum` declarations in `apps/website/src`, in `packages/config-oxlint/src/practices.config.ts`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] An `enum` declared in the website
- [ ] A string narrowed to a union with a cast (`value as ColorMode`) instead of a type guard
- [ ] Do not flag enums imported from `@repo/models` (`SurveyState`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
