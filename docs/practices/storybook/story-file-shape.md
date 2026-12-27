---
id: story-file-shape
title: Shape story files with a typed meta and a Story type
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: eslint-plugin-storybook
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Shape story files with a typed meta and a Story type

## Rule

Declare `const meta = { title, component } satisfies Meta<typeof XComponent>;`, then `export default meta;`
and `type Story = StoryObj<typeof meta>;`, and type each story as `export const X: Story = {...}`.

## Rationale

All 107 story files follow this shape. `satisfies Meta<...>` checks the meta without widening it, so
`StoryObj<typeof meta>` knows which args are already provided and each story's `args` are type-checked.

## Examples

### Bad

```tsx
const meta: Meta<typeof PageContainerComponent> = {
  title: 'Core/Layout',
  component: PageContainerComponent,
};
export default meta;

export const PageContainer: StoryObj<typeof PageContainerComponent> = {};
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.stories.tsx
const meta = {
  title: 'Core/Layout',
  component: PageContainerComponent,
} satisfies Meta<typeof PageContainerComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PageContainer: Story = {
  // …
};
```

## Enforcement

### Automated

- Linter rule: `eslint-plugin-storybook` (its `flat/recommended` rules, run as an oxlint JS plugin in
  `packages/config-oxlint/src/storybook.config.ts`) partly covers it: it requires a default
  export with a meta, but not `satisfies` or the `Story` type

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] `const meta: Meta<...> = {...}` (type annotation) instead of `satisfies Meta<typeof XComponent>`
- [ ] Missing `type Story = StoryObj<typeof meta>;`, or stories typed `StoryObj<typeof XComponent>`
- [ ] Inline `export default { ... }` instead of a named `meta` constant

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
