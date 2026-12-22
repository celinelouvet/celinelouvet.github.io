---
id: page-composition
title: Compose pages from Header, PageContainer and feature content
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/pages/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/pages/**/*.tsx"
---

# Compose pages from Header, PageContainer and feature content

## Rule

A page renders `<Header />`, then a `<PageContainer>` wrapping the feature component; the page itself
only gathers data (hooks, route params) and passes it down.

## Rationale

All pages share the same frame, and the feature content stays in `components/features` where it has
stories.

## Examples

### Bad

```tsx
export const Talks: React.FC = () => {
  const resume = useResume();

  return (
    <Box maxWidth="8xl" marginX="auto">
      <Heading>Talks</Heading>
      {/* … talk list markup written in the page */}
    </Box>
  );
};
```

### Good

```tsx
// apps/website/src/pages/Talks.tsx
export const Talks: React.FC = () => {
  const resume = useResume();

  return (
    <>
      <Header />
      <PageContainer>
        <TalksContent resume={resume} />
      </PageContainer>
    </>
  );
};
```

## Enforcement

### Automated

- Linter rule: `none`: page structure is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/pages/**/*.tsx`, check for:

- [ ] A page without `<Header />` or `<PageContainer>`
- [ ] Layout or content markup written in the page instead of a feature component
- [ ] Do not flag slide pages (`apps/website/src/pages/slides`) and print pages, which render full
      screen or print layouts

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
