---
id: inline-type-imports
title: Write type-only imports inline
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: "@typescript-eslint/consistent-type-imports"
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Write type-only imports inline

## Rule

Mark type-only imports inline, `import { type X } from '…'`, not with a separate
`import type { X } from '…'`.

## Rationale

`pnpm run lint:fix` rewrites type imports to the inline style (`fixStyle: 'inline-type-imports'`), and
most of the code already uses it (327 files inline vs 132 separate).

## Examples

### Bad

```tsx
// apps/website/src/components/features/home/conventions/parts/Header.tsx
import { H3Heading } from 'src/components/core';
import type { ConventionWithTalks } from 'src/data';
```

### Good

```tsx
// apps/website/src/components/features/home/Home.tsx
import { type Resume } from 'src/data';
```

## Enforcement

### Automated

- Linter rule: `@typescript-eslint/consistent-type-imports` (partial): its auto-fix produces the
  inline style, but separate `import type` statements are not reported

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] New `import type { X }` statements
- [ ] Type-only names imported without the `type` marker
- [ ] Do not flag `import type * as React from 'react'` (namespace imports cannot be inlined) or
      untouched older imports

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
