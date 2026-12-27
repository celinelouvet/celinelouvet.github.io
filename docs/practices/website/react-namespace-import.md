---
id: react-namespace-import
title: Import React as a namespace and call hooks through it
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.tsx", "apps/website/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: eslint-js/no-restricted-syntax
paths:
  - "apps/website/src/**/*.tsx"
  - "apps/website/src/**/*.ts"
---

# Import React as a namespace and call hooks through it

## Rule

Write `import * as React from 'react'` and call `React.useState`, `React.useMemo`, `React.lazy`,
`React.Suspense`… instead of importing them by name or using a default `React` import.
When a file only uses React for types (`React.FC`, `React.ReactNode`…), write `import type * as React from 'react'`:
`typescript/consistent-type-imports` enforces it and `oxlint --fix` applies it.

## Rationale

164 website files already use the namespace import; one style makes React APIs recognisable at a
glance and avoids mixing default and named imports from `react`.

## Examples

### Bad

```tsx
// apps/website/src/App.tsx
import { Suspense, lazy } from 'react';
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.tsx
import * as React from 'react';
// …
const changeColorMode = React.useCallback(
```

## Enforcement

### Automated

- Linter rule: `eslint-js/no-restricted-syntax` (warn; ESLint's rule run through `oxlint-plugin-eslint`) on default and named value imports from `react` (type-only imports allowed), in `packages/config-oxlint/src/practices.config.ts`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.tsx` or
`apps/website/src/**/*.ts`, check for:

- [ ] `import { useState, … } from 'react'` or `import React, { … } from 'react'`
- [ ] `import React from 'react'` (default import)
- [ ] Do not flag `import type * as React from 'react'` in files that use React only for types

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
