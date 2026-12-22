---
id: story-real-resume-data
title: Use real resume data in feature stories
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/features/**/*.stories.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/features/**/*.stories.tsx"
---

# Use real resume data in feature stories

## Rule

Feed feature stories with the real data: `import resume from 'src/data/data.fr'` and pass it (or a part of
it) as args.

## Rationale

Real data shows the component with real lengths, counts and edge cases (long titles, missing optional
fields), and stays in sync when the data changes. Hand-written props drift from the real shape.

## Examples

### Bad

```tsx
const meta = {
  title: 'Features/Resume/Below MD',
  component: SummaryComponent,
  args: {
    resume: { firstname: 'Jane', lastname: 'Doe' /* … */ },
  },
} satisfies Meta<typeof SummaryComponent>;
```

### Good

```tsx
// apps/website/src/components/features/resume/belowMd/Summary.stories.tsx
import resume from 'src/data/data.fr';
// …
const meta = {
  title: 'Features/Resume/Below MD',
  component: SummaryComponent,
  args: {
    resume,
  },
  // …
} satisfies Meta<typeof SummaryComponent>;
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks where story args come from

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/features/**/*.stories.tsx`,
check for:

- [ ] A story of a page or page section that builds a whole `Resume` (or large part of it) by hand
      instead of importing `src/data/data.fr`
- [ ] Do not flag small parts that use fixtures (`fixtures.ts`, `fixtures/*.fixtures.ts`) to show specific
      cases such as missing optional fields

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
