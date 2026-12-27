# Slide decks

Applies to: `apps/website/src/components/slideDecks/**`, `apps/website/src/components/slide/**`, `apps/website/src/data/talks/**`.

Reference deck: `permissionsMysteries` (newest); copy its patterns, not the older decks'. Where existing code disagrees with the rules below, the rules win.

Read the practices relevant to your change.

| Practice                                                        | Rule                                                                                                                                                     |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [deck-folder-layout](deck-folder-layout.md)                     | A deck is `slideDecks/<deckCamel>/{index.ts, metadata.ts, contents/{index.ts, slides.ts, stories/, <section>/}}`                                         |
| [one-folder-per-section](one-folder-per-section.md)             | One camelCase folder per section; its `index.ts` default-exports `[...] satisfies Slide[]`, title slide first                                            |
| [section-title-slide-file](section-title-slide-file.md)         | The section title slide is `Title.tsx`                                                                                                                   |
| [numbered-section-subfolders](numbered-section-subfolders.md)   | Split a big section into number-prefixed sub-folders (`1_mvpVersion`), each with an `index.ts` spread into the parent                                    |
| [slide-visuals-location](slide-visuals-location.md)             | Section visuals in `<section>/components/` (one named `React.FC` per file); deck helpers in `<deck>/components/`; cross-deck in `slideDecks/components/` |
| [get-slides-spread](get-slides-spread.md)                       | `contents/slides.ts` starts with `'use client'` and exports `getSlides = () => [...A, ...B] satisfies Slide[]`                                           |
| [one-slide-per-file](one-slide-per-file.md)                     | One slide per `<Section><n>.tsx` (letter only for reveal steps), exporting `content` and `note`, ending with `export default slide`                      |
| [every-slide-has-note](every-slide-has-note.md)                 | Every slide has a `note`, even `<SlideNote></SlideNote>`                                                                                                 |
| [slide-layout-type](slide-layout-type.md)                       | Pick the layout with `SlideContent`'s `type`; don't build a custom layout in a slide                                                                     |
| [reveal-steps-sibling-slides](reveal-steps-sibling-slides.md)   | Reveals are lettered sibling slides; hidden elements stay in place with `opacity={0}` / `shown: false`                                                   |
| [lazy-load-slide-visuals](lazy-load-slide-visuals.md)           | Lazy-load heavy visuals with `React.lazy` inside `<React.Suspense fallback={<Loading />}>`                                                               |
| [react-namespace-import](../website/react-namespace-import.md)  | `import * as React from 'react'`; call `React.useState`, `React.lazy`…                                                                                   |
| [slide-loading-import](slide-loading-import.md)                 | Import `Loading` from `src/components/features`                                                                                                          |
| [slide-text-in-french](slide-text-in-french.md)                 | Slide text and notes in French, with typographic apostrophes (’)                                                                                         |
| [section-title-timing](section-title-timing.md)                 | `<SlideNote minutes={n}>` only on section title slides                                                                                                   |
| [deck-print-stories](deck-print-stories.md)                     | `contents/stories/Contents.stories.tsx` (print) and `Notes.stories.tsx` (printNotes): `AllSlides` + one story per section                                |
| [section-updates-both-stories](section-updates-both-stories.md) | Adding a section updates both story files                                                                                                                |
| [register-new-deck](register-new-deck.md)                       | New deck: kebab-case key in `slideDecks/index.ts`, a `<TalkPresenter>` entry, talk data exported as `<deckCamel>TalkFr`                                  |
| [add-new-section](add-new-section.md)                           | New section: `Title.tsx` + `index.ts`, entry in `slides.ts`, story in both files, commit `<Deck name> - Add <Section>`                                   |
| [new-slide-layout](new-slide-layout.md)                         | New layout: `SlideContent<Layout>.tsx` + stories + `index.ts`, then enum, zod schema, union and `switch`                                                 |
