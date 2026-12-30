---
id: bare-page-component-names
title: Give page components bare names
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/pages/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/pages/**/*.tsx"
---

# Give page components bare names

## Rule

Name page components after the page (`Home`, `Talks`), without a `Page` suffix; when the name collides
with the feature component, alias the import (`Home as HomeContent`).

## Rationale

The `pages` folder already says what the component is; aliasing the feature import keeps both names
short.

## Examples

### Bad

```tsx
// apps/website/src/pages/Resume.tsx
import { Header, Resume as ResumeContent } from 'src/components/features';
// …
export const ResumePage: React.FC<ResumePageProps> = function ResumePage(props) {
```

### Good

```tsx
// apps/website/src/pages/Home.tsx
import { Header, Home as HomeContent } from 'src/components/features';
import { useResume } from 'src/hooks';

export const Home: React.FC = () => {
```

## Enforcement

### Automated

- Linter rule: `none`: export names are not checked by oxlint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/pages/**/*.tsx`, check for:

- [ ] A new page component named with a `Page` suffix
- [ ] A feature component renamed to avoid a collision instead of aliasing the import in the page
- [ ] Do not flag the `XPage` aliases in `App.tsx` (`const HomePage = lazy(…)`) or untouched existing
      pages (`ResumePage`, `SlidesContentPage`…)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
