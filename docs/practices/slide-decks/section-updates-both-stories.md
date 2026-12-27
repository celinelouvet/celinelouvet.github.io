---
id: section-updates-both-stories
title: Add a story for each new section to both story files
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

# Add a story for each new section to both story files

## Rule

Adding a section adds a story for it in both `contents/stories/Contents.stories.tsx` and
`contents/stories/Notes.stories.tsx`.

## Rationale

Both files list the same sections, so the slides and their notes can each be checked section by
section.

## Examples

### Bad

```tsx
// Contents.stories.tsx gets the new section, Notes.stories.tsx does not
export const Architectures: Story = {
  render: () => <SlideDeck view={ViewTypes.print} slides={ArchitecturesSlides} />,
};
```

### Good

```tsx
// adapted from apps/website/src/components/slideDecks/permissionsMysteries/contents/stories/Contents.stories.tsx
export const Why: Story = {
  render: () => <SlideDeck view={ViewTypes.print} slides={WhySlides} />,
};

// adapted from apps/website/src/components/slideDecks/permissionsMysteries/contents/stories/Notes.stories.tsx
export const Why: Story = {
  render: () => <SlideDeck view={ViewTypes.printNotes} slides={WhySlides} />,
};
```

## Enforcement

### Automated

- Linter rule: `none`: no rule compares the two story files

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/*/contents/**`, check for:

- [ ] A new section folder with no matching story in `Contents.stories.tsx`, `Notes.stories.tsx`, or both
- [ ] The two story files listing different sections after the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
