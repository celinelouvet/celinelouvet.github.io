---
id: story-fn-callbacks
title: Pass fn() for callback args in stories
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Pass fn() for callback args in stories

## Rule

Give callback props (`onSubmit`, `onAnswer`, `toggle`, `log`…) a `fn()` from `@storybook/test` in the
story `args`.

## Rationale

`fn()` is a spy: calls show up in the Storybook Actions panel and can be asserted in play functions. An
empty arrow function hides whether the component called it, and with what.

## Examples

### Bad

```tsx
export const ColorModeMenu: Story = {
  args: {
    log: () => {},
  },
};
```

### Good

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenuInner.aboveLg.stories.tsx
import { fn } from '@storybook/test';
// …
export const ColorModeMenu: Story = {
  args: {
    log: fn(),
  },
  // …
};
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks callback args

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] A callback arg set to `() => {}`, `console.log` or a hand-written stub instead of `fn()`
- [ ] A presentational `XInner` story that omits a required callback prop (e.g. `log`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
