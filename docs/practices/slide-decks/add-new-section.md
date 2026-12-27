---
id: add-new-section
title: Add a new section in one commit with its title, index, slides entry and stories
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/**/*.ts", "apps/website/src/components/slideDecks/*/contents/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/*/contents/**/*.ts"
  - "apps/website/src/components/slideDecks/*/contents/**/*.tsx"
---

# Add a new section in one commit with its title, index, slides entry and stories

## Rule

To add a section: create the folder with `Title.tsx` and `index.ts`, add it to `contents/slides.ts`,
add a story in both story files, and commit as `<Deck name> - Add <Section>`.

## Rationale

The newest deck’s sections were added this way (`Permissions mysteries - Add Architectures`), so
each section lands complete and is easy to find in the history. A section left out of `slides.ts`
silently disappears from the talk.

## Examples

### Bad

```text
contents/importantNotions/   // folder and stories exist…
contents/slides.ts           // …but the section is not spread into getSlides
```

### Good

```text
// git log: 2a15d0b Permissions mysteries - Add Architectures
contents/architectures/Title.tsx
contents/architectures/index.ts
contents/architectures/Architectures1a.tsx …
contents/slides.ts                   // + ...Architectures
contents/stories/Contents.stories.tsx  // + Architectures story
contents/stories/Notes.stories.tsx     // + Architectures story
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks that a section is wired everywhere

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**`, check for:

- [ ] A new section folder without `Title.tsx` or `index.ts`
- [ ] A new section not spread into `contents/slides.ts`
- [ ] A new section missing from `Contents.stories.tsx` or `Notes.stories.tsx`
- [ ] A commit adding a section whose message is not `<Deck name> - Add <Section>`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
