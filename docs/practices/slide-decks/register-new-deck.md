---
id: register-new-deck
title: Register a new deck in the deck index, the presenter and the talk data
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/index.ts", "apps/website/src/components/features/slides/Presenter.tsx", "apps/website/src/data/talks/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/index.ts"
  - "apps/website/src/components/features/slides/Presenter.tsx"
  - "apps/website/src/data/talks/**/*.ts"
---

# Register a new deck in the deck index, the presenter and the talk data

## Rule

A new deck takes three steps:

1. Register it under a kebab-case key in `apps/website/src/components/slideDecks/index.ts` as
   `{ slides, metadata }`.
2. Add a `<TalkPresenter>` entry in `apps/website/src/components/features/slides/Presenter.tsx`.
3. Add talk data in `data/talks/<deckCamel>/{index.ts, talk.fr.ts}`, exported as `<deckCamel>TalkFr`.

## Rationale

All three decks are registered this way. The kebab-case key is the talk subject id used in the slides
URL, so it must match across the deck index and the presenter.

## Examples

### Bad

```typescript
export const slideDecks = {
  permissionsMysteries: { getSlides, talkMetadata }, // camelCase key, wrong shape
};
```

### Good

```tsx
// apps/website/src/components/slideDecks/index.ts
'permissions-mysteries': {
  slides: permissionsMysteriesSlides,
  metadata: permissionsMysteriesMetadata,
},

// apps/website/src/components/features/slides/Presenter.tsx
<TalkPresenter title="Les mystères des permissions" talkId="permissions-mysteries" onClick={onClick} />

// apps/website/src/data/talks/permissionsMysteries/index.ts
export { talk as permissionsMysteriesTalkFr } from './talk.fr';
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks that a deck is registered everywhere

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**`, `apps/website/src/components/features/slides/Presenter.tsx` or `apps/website/src/data/talks/**`, check for:

- [ ] A new deck folder missing from `slideDecks/index.ts`, `Presenter.tsx` or `data/talks/`
- [ ] A deck key that is not kebab-case, or differs from the presenter's `talkId`
- [ ] A registry entry not shaped `{ slides, metadata }`
- [ ] Talk data not in `data/talks/<deckCamel>/{index.ts, talk.fr.ts}` or not exported as `<deckCamel>TalkFr`
- [ ] Do not flag the existing `talkId` prop name in `Presenter.tsx`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
