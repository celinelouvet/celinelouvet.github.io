---
id: section-title-timing
title: Put planned cumulative timing only on section title slides
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Put planned cumulative timing only on section title slides

## Rule

Set the planned cumulative time with `<SlideNote minutes={n}>` on section title slides only.

## Rationale

Only the newest deck, `permissionsMysteries`, uses timing, and it puts it on section title slides:
one checkpoint per section is enough to pace the talk.

## Examples

### Bad

```tsx
// a regular content slide
export const note = (
  <SlideNote minutes={7}>
    <Text>Dans l’exemple du MVP.</Text>
  </SlideNote>
);
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Title.tsx
export const note = (
  <SlideNote minutes={15}>
    <Text>On va maintenant regarder comment architecturer tout ça.</Text>
  </SlideNote>
);
```

## Enforcement

### Automated

- Linter rule: `none`: no rule knows which slide is a section title

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**/*.tsx`, check for:

- [ ] `minutes` (or `seconds`) on the `SlideNote` of a slide that is not a section or sub-section title (`SlideContentTypes.sectionTitle` / `sectionTitleWithThinColumn`)
- [ ] Do not flag section title slides without timing

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
