---
id: every-slide-has-note
title: Give every slide a note, even an empty one
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Give every slide a note, even an empty one

## Rule

Every slide exports a `note`. When there is nothing to say, use `<SlideNote></SlideNote>`.

## Rationale

The `notes` and `printNotes` views render a note for every slide, and a `Slide` is always
`{ content, note }`. All existing slides have one.

## Examples

### Bad

```tsx
export const content = <SlideContent type={SlideContentTypes.titleWithContent} title="Pourquoi ?">…</SlideContent>;

const slide = { content };
export default slide;
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/why/Why1a.tsx
export const note = <SlideNote></SlideNote>;

const slide = { content, note };
export default slide;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks slide exports

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] A slide file without `export const note`, or a `slide` object without `note`
- [ ] Do not flag files under `components/` or `stories/`, nor `index.ts`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
