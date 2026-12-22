---
id: route-param-and-segment-casing
title: Use camelCase route params and kebab-case URL segments
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/App.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/App.tsx"
---

# Use camelCase route params and kebab-case URL segments

## Rule

Name route params in camelCase (`:talkSubjectId`, `:conventionId`) and static URL segments in
kebab-case (`print-notes`).

## Rationale

Params become JavaScript identifiers through `useParams`, so camelCase matches the code; kebab-case is
the readable convention for URLs.

## Examples

### Bad

```tsx
<Route path=":talk_subject_id">
  <Route path="printNotes" element={/* … */} />
</Route>
```

### Good

```tsx
// apps/website/src/App.tsx
<Route path=":talkSubjectId">
  {/* … */}
  <Route
    path="print-notes"
```

## Enforcement

### Automated

- Linter rule: `none`: route paths are not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches `apps/website/src/App.tsx`, check for:

- [ ] Route params in snake_case, kebab-case or PascalCase
- [ ] Static segments in camelCase or snake_case
- [ ] Do not flag data id values used in URLs (they stay snake_case, e.g. `scala_io_2018`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
