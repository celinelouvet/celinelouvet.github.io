---
id: story-page-container-decorator
title: Decorate page-level stories with PageContainer
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/features/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/features/**/*.stories.tsx"
---

# Decorate page-level stories with PageContainer

## Rule

Wrap feature stories that render page content in a `PageContainer` decorator, so they render inside the
same container as the real page.

## Rationale

`PageContainer` sets the page width, padding and colours the pages use. Rendering inside it shows the
component as it appears on the site; the global `preview.tsx` decorators only add the theme, colour mode
and router.

## Examples

### Bad

```tsx
const meta = {
  title: 'Features/Resume/Below MD',
  component: SummaryComponent,
  args: { resume },
} satisfies Meta<typeof SummaryComponent>;
```

### Good

```tsx
// apps/website/src/components/features/resume/belowMd/Summary.stories.tsx
const meta = {
  title: 'Features/Resume/Below MD',
  component: SummaryComponent,
  args: { resume },
  decorators: [
    (Story) => (
      <PageContainer>
        <Story />
      </PageContainer>
    ),
  ],
} satisfies Meta<typeof SummaryComponent>;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks story decorators

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/features/**/*.stories.tsx`,
check for:

- [ ] A new story of a page or page section (resume, home, talks, talk) with no `PageContainer` decorator
- [ ] A hand-made wrapper (`Box`/`Flex` with width and padding) used where `PageContainer` fits
- [ ] Do not flag small parts that need a specific frame (e.g. a menu inside a `Flex`), core components,
      or slide stories, which use a fixed-size `Box`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
