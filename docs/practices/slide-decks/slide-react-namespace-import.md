---
id: slide-react-namespace-import
title: Import React as a namespace in slides
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Import React as a namespace in slides

## Rule

Write `import * as React from 'react'` and use `React.lazy` / `React.Suspense`. Don't write
`import React, { Suspense } from 'react'`.

## Rationale

Slides follow the same rule as the rest of the website. Many existing slides, including the newest
deck, still use the default import: don't copy them.

## Examples

### Bad

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
import React, { Suspense } from 'react';
// …
<Suspense fallback={<Loading />}>
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/components/Monolith1.tsx
import * as React from 'react';
// …
<React.Suspense fallback={<Loading />}>
```

## Enforcement

### Automated

- Linter rule: `none`: no import-style rule for `react` is configured

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] `import React from 'react'` or `import React, { … } from 'react'` in new or changed files
- [ ] Named imports of `Suspense` / `lazy` from `react` instead of `React.Suspense` / `React.lazy`
- [ ] Do not flag older slides whose imports the PR does not touch

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes              |
|----------|------------|--------------------|
| Standard | 2026-12-22 | Extracted from code |
