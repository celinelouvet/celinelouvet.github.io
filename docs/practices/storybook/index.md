# Storybook

Applies to: `apps/website/**/*.stories.tsx`. Slide deck stories: see also `docs/practices/slide-decks/`.

Read the practices relevant to your change.

| Practice                                                                | Rule                                                                                                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [component-has-colocated-story](component-has-colocated-story.md)       | Every component `X.tsx` has a `X.stories.tsx` next to it                                                               |
| [story-file-shape](story-file-shape.md)                                 | `const meta = {...} satisfies Meta<typeof XComponent>`, `export default meta`, `type Story = StoryObj<typeof meta>`    |
| [story-component-import-alias](story-component-import-alias.md)         | Import the component as `X as XComponent` so the story can be exported as `X`                                          |
| [story-title-hierarchy](story-title-hierarchy.md)                       | Titles: `'Core/<Category>'`, `'Features/<Feature>/Parts'`, `'SlideDeck/<Component>'`, `'Talks/<Deck>/Contents\|Notes'` |
| [breakpoint-story-viewport-suffix](breakpoint-story-viewport-suffix.md) | Breakpoint stories set the `viewport` global and use an `.aboveLg` / `.belowLg` file suffix                            |
| [story-page-container-decorator](story-page-container-decorator.md)     | Decorate page-level stories with `PageContainer`                                                                       |
| [story-fn-callbacks](story-fn-callbacks.md)                             | Pass `fn()` for callback args                                                                                          |
| [story-real-resume-data](story-real-resume-data.md)                     | Use real data: `import resume from 'src/data/data.fr'`                                                                 |
| [story-variant-grid-for-each](story-variant-grid-for-each.md)           | Variant grids loop `<For each={variants}>` over an `as const` array                                                    |
| [members-accept-undefined](../website/members-accept-undefined.md)      | A story that passes an optional arg back to the component spreads the args (`<X {...args} />`)                         |
