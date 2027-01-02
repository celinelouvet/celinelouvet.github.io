---
id: lazy-load-slide-visuals
title: Lazy-load heavy slide visuals
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Lazy-load heavy slide visuals

## Rule

Load heavy visuals with `React.lazy(() => import('./components/X').then((m) => ({ default: m.X })))`
and render them inside `<React.Suspense fallback={<Loading withText />}>`. In `choiceMustGoOn` and
`highwayToFail`, the fallback is the bare spinner, `<Loading withText={false} />`.

## Rationale

A deck imports all its slides up front, so lazy-loading the SVG diagrams keeps them out of the initial
bundle. The `.then` maps the named export to the `default` that `React.lazy` expects.

## Examples

### Bad

```tsx
import { Monolith1 } from './components/Monolith1';
// …
<Center height="100%">
  <Monolith1 />
</Center>
```

### Good

```tsx
// adapted from apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
const Monolith1 = React.lazy(() =>
  import('./components/Monolith1').then((module) => ({
    default: module.Monolith1,
  })),
);
// …
<React.Suspense fallback={<Loading withText />}>
  <Monolith1 />
</React.Suspense>
```

## Enforcement

### Automated

- Linter rule: `none`: no rule tells heavy visuals from light ones

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] A slide statically importing an SVG diagram or other heavy visual from `./components/`
- [ ] A lazy component rendered without a `Suspense` boundary, or with a fallback other than `<Loading withText />` (`<Loading withText={false} />` in `choiceMustGoOn` and `highwayToFail`)
- [ ] Do not flag light shared helpers (`Tiles`, `ProgressiveList`, `PostIt`) imported from `src/components/slideDecks/components`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
