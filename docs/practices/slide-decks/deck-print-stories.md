---
id: deck-print-stories
title: Give each deck a Contents and a Notes story file
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/*/contents/stories/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: eslint-plugin-storybook
paths:
  - "apps/website/src/components/slideDecks/*/contents/stories/*.stories.tsx"
---

# Give each deck a Contents and a Notes story file

## Rule

Each deck has `contents/stories/Contents.stories.tsx` (`ViewTypes.print`) and `Notes.stories.tsx`
(`ViewTypes.printNotes`), titled `'Talks/<DeckPascal>/Contents'` / `'Talks/<DeckPascal>/Notes'`, with
one `AllSlides` story plus one story per section, importing the section as `<Section>Slides`.

## Rationale

Two files at deck level show the whole talk and each section in both print views, in one place.
The older deck put story files inside each section folder (`highwayToFail/contents/during`).

## Examples

### Bad

```tsx
// apps/website/src/components/slideDecks/highwayToFail/contents/during/Contents.stories.tsx
import { slides } from './slides';

const meta = {
  title: 'Talks/HighwayToFail/Contents',
  // …
};
export const During: Story = { /* … */ };
```

### Good

```tsx
// adapted from apps/website/src/components/slideDecks/permissionsMysteries/contents/stories/Contents.stories.tsx
import ArchitecturesSlides from '../architectures';
// …
const meta = {
  title: 'Talks/PermissionsMysteries/Contents',
  component: SlideDeck,
  args: { view: ViewTypes.print, slides: [] },
} satisfies Meta<typeof SlideDeck>;

export const AllSlides: Story = {
  render: () => <SlideDeck view={ViewTypes.print} slides={getSlides()} />,
};
```

## Enforcement

### Automated

- Linter rule: `eslint-plugin-storybook` (oxlint JS plugin, `packages/config-oxlint/src/storybook.config.ts`): checks story file basics, not their location, title or content

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**`, check for:

- [ ] A new deck without `contents/stories/Contents.stories.tsx` and `Notes.stories.tsx`
- [ ] Wrong view (`print` for Contents, `printNotes` for Notes) or a title not `'Talks/<DeckPascal>/Contents|Notes'`
- [ ] Missing `AllSlides` story, or a section imported under a name other than `<Section>Slides`
- [ ] New story files inside a section folder
- [ ] Do not flag `highwayToFail`'s existing per-section stories if the PR does not touch them

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
