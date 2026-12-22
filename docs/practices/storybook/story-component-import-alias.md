---
id: story-component-import-alias
title: Import the component as XComponent in its story
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.stories.tsx"
---

# Import the component as XComponent in its story

## Rule

Import the component as `X as XComponent` so the story itself can be exported as `X`.

## Rationale

Storybook shows the export name as the story name. Aliasing the import frees `X` for the story, so the
sidebar reads `Core/Layout/PageContainer` instead of a generic `Default`. Most story files do this.

## Examples

### Bad

```tsx
// apps/website/src/components/core/typography/dateFormatter/DateFormatter.stories.tsx
import { DateFormatter } from './DateFormatter';

const meta = {
  title: 'Core/Typography',
  component: DateFormatter,
  // …
} satisfies Meta<typeof DateFormatter>;
```

### Good

```tsx
// apps/website/src/components/core/layout/pageContainer/PageContainer.stories.tsx
import { PageContainer as PageContainerComponent } from 'src/components/core';

const meta = {
  title: 'Core/Layout',
  component: PageContainerComponent,
} satisfies Meta<typeof PageContainerComponent>;
// …
export const PageContainer: Story = {
  // …
};
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks import aliases in story files

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.stories.tsx`, check for:

- [ ] A new story file that imports the component under its own name (`import { X } from './X'`) and so
      exports the story under another name
- [ ] Do not flag deck stories (`Contents.stories.tsx`, `Notes.stories.tsx`) or `SlideContent<Layout>`
      layout stories, which render several stories per file, nor older story files the PR does not touch

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
