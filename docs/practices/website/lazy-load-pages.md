---
id: lazy-load-pages
title: Lazy-load every page in App.tsx
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/App.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/App.tsx"
---

# Lazy-load every page in App.tsx

## Rule

Load every page lazily in `App.tsx`: `React.lazy(() => import('src/pages').then((module) => ({
default: module.X })))`, rendered inside `<React.Suspense fallback={pageFallback}>`, where
`pageFallback` is the full-page `<Loading width="100%" height="80vh" withText />` (see
[react-namespace-import](react-namespace-import.md); `App.tsx` still imports `lazy`/`Suspense` by name).

## Rationale

Each page becomes its own chunk, so visitors only download the page they open (slide decks are heavy);
the `.then` mapping keeps pages as named exports.

## Examples

### Bad

```tsx
import { Home, Talks } from 'src/pages';
// …
<Route index element={<Home />} />
```

### Good

```tsx
// apps/website/src/App.tsx
const HomePage = lazy(() =>
  import('src/pages').then((module) => ({
    default: module.Home,
  })),
);
// …
const pageFallback = <Loading width="100%" height="80vh" withText />;
// …
<Suspense fallback={pageFallback}>
  <ResumePage />
</Suspense>
```

## Enforcement

### Automated

- Linter rule: `none`: not expressible as an oxlint rule

### AI Review Instructions

When reviewing a PR that touches `apps/website/src/App.tsx`, check for:

- [ ] A page imported statically instead of through `lazy`
- [ ] A lazy page rendered without a `<Suspense fallback={pageFallback}>`
- [ ] A page made a default export to avoid the `.then((module) => ({ default: … }))` mapping

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
