---
id: section-title-slide-file
title: Name the section title slide Title.tsx
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Name the section title slide Title.tsx

## Rule

The title slide of a section is `<section>/Title.tsx`, not `<Section>Title.tsx` or
`<Section>SectionTitle.tsx`.

## Rationale

The folder already gives the context, so the plain name is enough. It was chosen over the other
variants found in the code.

## Examples

### Bad

```text
// apps/website/src/components/slideDecks/permissionsMysteries/contents/why
why/WhyTitle.tsx
// apps/website/src/components/slideDecks/highwayToFail/contents/during
during/DuringSectionTitle.tsx
```

### Good

```text
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures
architectures/Title.tsx
```

## Enforcement

### Automated

- Linter rule: `none`: ESLint does not check file names here

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] A new section title slide named `<Section>Title.tsx` or `<Section>SectionTitle.tsx`
- [ ] Do not flag existing title slides the PR does not rename

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
