---
id: src-alias-imports
title: Import across modules with the src alias
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: no-restricted-imports
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Import across modules with the src alias

## Rule

Import from another module with the `src/...` alias; use `./` within a module; avoid `../`.

## Rationale

Most imports already use the alias (210 vs 37 relative parent imports); alias paths don't break when a
file moves deeper or shallower, and show at a glance which module a dependency comes from.

## Examples

### Bad

```tsx
// apps/website/src/components/slide/slideDeck/SlideDeckForNotes.tsx
import { SlideTimer } from '../slideTimer';
import { type Slide } from '../types';
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/parts/TalkDetails.tsx
import { Link } from 'src/components/core';
import { useLogger } from 'src/hooks';

import { TalkLink } from './TalkLink';
```

## Enforcement

### Automated

- Linter rule: `no-restricted-imports` (warn) on imports starting with `../` in `apps/website/src`, in `packages/config-eslint/src/practices.config.mjs`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] New imports starting with `../`
- [ ] Deep relative imports inside a module that could be `./`
- [ ] Do not flag `apps/website/src/components/ui` or untouched older imports

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
