---
id: one-slide-per-file
title: Write one slide per file exporting content and note
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Write one slide per file exporting content and note

## Rule

One slide per `.tsx` file, named `<Section><n>.tsx`, with a letter suffix only for reveal steps
(`Why1a`, `Why1b`). It exports `content` and `note`, then ends with
`const slide = { content, note }; export default slide;`.

## Rationale

All 626 slide files follow this shape, so sections can import slides by default and the views
(`content`, `notes`, `print`, `printNotes`) can pick either part. A bare number marks a slide with no
reveal steps (`DecisionEnforcement1.tsx`); older code lettered first slides inconsistently
(`KnowYourNeed10`, `KnowYourNeed10b`).

## Examples

### Bad

```text
// apps/website/src/components/slideDecks/choiceMustGoOn/contents/knowYourNeed
KnowYourNeed10.tsx    // first reveal step without a letter
KnowYourNeed10b.tsx
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
export const content = (
  <SlideContent type={SlideContentTypes.titleWithContent} title="Monolithe" /* … */>
    {/* … */}
  </SlideContent>
);

export const note = (
  <SlideNote>
    <Text>Dans l’exemple du MVP.</Text>
  </SlideNote>
);

const slide = { content, note };
export default slide;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks the slide file shape or name

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] A slide file that holds several slides or doesn't export `content` and `note`
- [ ] A slide file not ending with `const slide = { content, note }; export default slide;`
- [ ] A name not following `<Section><n>.tsx`, or a letter suffix on a slide that has no reveal steps (or a missing letter on the first step of a reveal)
- [ ] Do not flag files under `components/`, `stories/`, `index.ts`, or the `Title.tsx` section title slide

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
