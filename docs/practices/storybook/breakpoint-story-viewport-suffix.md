---
id: breakpoint-story-viewport-suffix
title: Set the viewport and a file suffix on breakpoint stories
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Set the viewport and a file suffix on breakpoint stories

## Rule

A story for a given breakpoint sets the `viewport` global (`globals: { viewport: { value: 'desktop' } }`;
`desktop`, `tablet`, `mobile1`, `mobile2`) and lives in a suffixed file: `X.aboveLg.stories.tsx`,
`X.belowLg.stories.tsx`.

## Rationale

Without a default viewport the story renders at the Storybook window width, so a below-`lg` layout may
never show. The suffix keeps one story file per breakpoint, each with its own `Features/.../AboveLg` or
`BelowLg` title.

## Examples

### Bad

```tsx
// ColorModeMenuInner.stories.tsx: one file, no viewport, breakpoint left to the window size
export const ColorModeMenu: Story = {
  args: {
    log: fn(),
  },
};
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.aboveLg.stories.tsx
export const ColorModeMenu: Story = {
  args: {
    log: fn(),
  },

  globals: { viewport: { value: 'desktop' } },
};
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks viewport globals or file names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] A story for a breakpoint-specific component (`aboveLg`, `belowLg`, `belowMd`…) without
      `globals.viewport`
- [ ] A `parameters.viewport.defaultViewport` (removed in Storybook 9; Storybook ignores it)
- [ ] A `globals.viewport.value` other than `desktop`, `tablet`, `mobile1`, `mobile2`
- [ ] Breakpoint stories for the same component added in an unsuffixed file instead of
      `X.aboveLg.stories.tsx` / `X.belowLg.stories.tsx`
- [ ] Do not flag components already split by breakpoint folder (`features/resume/aboveLg`, `belowMd`,
      `betweenMdAndLg`), whose stories sit in that folder without a suffix

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                                     |
| -------- | ---------- | ------------------------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                                       |
| Standard | 2026-12-26 | `parameters.viewport.defaultViewport` → `globals.viewport` (Storybook 11) |
