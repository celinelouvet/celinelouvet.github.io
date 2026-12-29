---
id: type-only-imports
title: Import and export types with import type and export type
stage: standard
applies_to: [typescript]
file_patterns: ["**/*.ts", "**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: typescript/consistent-type-imports, import/consistent-type-specifier-style, typescript/consistent-type-exports, eslint-js/no-restricted-syntax
paths:
  - "**/*.ts"
  - "**/*.tsx"
---

# Import and export types with import type and export type

## Rule

Import types with a top-level `import type { A } from '…'`, never with an inline `type` marker. When
a module provides both types and values, write two imports: `import type { A } from '…'` and
`import { b } from '…'`.

Exports follow the same rule: `export type { A } from '…'`, never `export { type A }`; a mixed
re-export becomes `export type { A } from '…'` and `export { b } from '…'`.

## Rationale

With `verbatimModuleSyntax`, TypeScript removes only what is marked as a type:
`import { type A } from 'x'` leaves a bare `import 'x'` at runtime and `export { type A } from 'x'`
leaves `export {} from 'x'`, while `import type` and `export type` remove the whole statement. One
style for every type import and export keeps them easy to read and to fix: `pnpm run lint:fix`
writes it in one pass.

## Examples

### Bad

```tsx
import { type Resume } from 'src/data';
import { Collapsible, type CollapsibleRootProps, useCollapsible } from '@chakra-ui/react';
export { type Resume } from './models';
```

### Good

```tsx
// apps/website/src/components/features/home/Home.tsx
import type { Resume } from 'src/data';
```

```tsx
// apps/website/src/components/core/disclosure/moreLessCollapsible/MoreLessCollapsible.tsx
import { Collapsible, useCollapsible } from '@chakra-ui/react';
import type { CollapsibleRootProps } from '@chakra-ui/react';
```

```tsx
// apps/website/src/data/index.ts
export { default as enResume } from './data.en';
export { default as frResume } from './data.fr';
export type * from './models';
```

## Enforcement

### Automated

- Linter rule: `typescript/consistent-type-imports`: reports types imported without `type`;
  `pnpm run lint:fix` moves them to `import type { … }` (`fixStyle: 'separate-type-imports'`)
- Linter rule: `import/consistent-type-specifier-style` (`prefer-top-level`): reports inline `type`
  markers; `pnpm run lint:fix` moves them to `import type { … }`
- Linter rule: `typescript/consistent-type-exports`: reports types exported without `type`;
  `pnpm run lint:fix` moves them to `export type { … }` (`fixMixedExportsWithInlineTypeSpecifier:
  false`)
- Linter rule: `eslint-js/no-restricted-syntax` (warning): reports inline `type` markers in
  exports (`ExportSpecifier[exportKind='type']`); fix them by hand

### AI Review Instructions

When reviewing a PR that touches TypeScript files, check for:

- [ ] Inline `type` markers in imports or exports (`import { type A, b }`, `export { type A }`)
- [ ] Types imported without `type`
- [ ] Do not flag `import type * as React from 'react'` (the namespace import for types)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                                                   |
| -------- | ---------- | ------------------------------------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                                                     |
| Standard | 2026-12-29 | Renamed from inline-type-imports; always top-level `import type` / `export type` (verbatimModuleSyntax) |
