---
id: slide-loading-import
title: Import Loading from src/components/features
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Import Loading from src/components/features

## Rule

Import the Suspense fallback with `import { Loading } from 'src/components/features'`, not from the
relative `../../../components/loading`.

## Rationale

The code used two `Loading` components (about 182 files use the deck-shared copy, 41 the features
one); the features one was chosen so every slide uses the same fallback through the `src/` alias.

## Examples

### Bad

```tsx
// apps/website/src/components/slideDecks/choiceMustGoOn/contents/choiceIsMade/ChoiceIsMade2c.tsx
import { Loading } from '../../../components/loading';
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
import { Loading } from 'src/components/features';
```

## Enforcement

### Automated

- Linter rule: `none`: no restricted-import rule covers this path

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] `Loading` imported from a relative `components/loading` path or from `src/components/slideDecks/components`
- [ ] Do not flag older slides whose imports the PR does not touch

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes              |
|----------|------------|--------------------|
| Standard | 2026-12-22 | Extracted from code |
