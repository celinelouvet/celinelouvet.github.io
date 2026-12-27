---
id: deck-folder-layout
title: Lay out each slide deck folder the same way
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.ts", "apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.ts"
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Lay out each slide deck folder the same way

## Rule

A deck lives in `slideDecks/<deckCamel>/` with `index.ts`, `metadata.ts` and
`contents/{index.ts, slides.ts, stories/, <section>/}`.

## Rationale

All decks share this layout, so registering, presenting and printing work the same way for each one.
Copy the newest deck, `permissionsMysteries`.

## Examples

### Bad

```text
slideDecks/myTalk/
  slides.ts          // no metadata.ts, no contents/ folder
  intro/
  stories.tsx
```

### Good

```text
// apps/website/src/components/slideDecks/permissionsMysteries
permissionsMysteries/
  index.ts           // export { getSlides } / export { metadata as talkMetadata }
  metadata.ts
  contents/
    index.ts
    slides.ts
    stories/
    architectures/
    why/
    // …
```

## Enforcement

### Automated

- Linter rule: `none`: ESLint does not check folder structure

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**`, check for:

- [ ] A new deck folder missing `index.ts`, `metadata.ts`, `contents/index.ts`, `contents/slides.ts` or `contents/stories/`
- [ ] Sections placed outside `contents/`
- [ ] Do not flag existing decks (`highwayToFail`, `choiceMustGoOn`) that the PR does not restructure

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
