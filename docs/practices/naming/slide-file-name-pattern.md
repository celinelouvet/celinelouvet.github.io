---
id: slide-file-name-pattern
title: Name slide files Section plus number
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Name slide files Section plus number

## Rule

Name a slide `<Section><n>.tsx` (`DecisionEnforcement1.tsx`). Add a letter only when the slide has reveal steps (`Why1a`, `Why1b`). The section title slide is `Title.tsx`.

## Rationale

The newest deck uses a bare number for single slides and letters only for reveal steps, so a letter always means "same slide, next step". The folder already names the section, so the title slide is just `Title.tsx`.

## Examples

### Bad

```text
# from the repo (older decks)
permissionsMysteries/contents/example/ExampleTitle.tsx
permissionsMysteries/contents/example/ScopeYourNeed3.tsx
permissionsMysteries/contents/example/ScopeYourNeed3b.tsx   # first step bare, then b
highwayToFail/contents/during/DuringSectionTitle.tsx
```

### Good

```text
# from apps/website/src/components/slideDecks/permissionsMysteries/contents/decisionEnforcement
Title.tsx
DecisionEnforcement1.tsx
DecisionEnforcement2.tsx
DecisionEnforcement3a.tsx
DecisionEnforcement3b.tsx
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks slide file names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] A new slide file not named `<Section><n>.tsx`
- [ ] A letter suffix on a slide that has no reveal steps, or reveal steps where the first is bare (`X3`, `X3b`)
- [ ] A new section title slide not named `Title.tsx` (`<Section>Title.tsx`, `<Section>SectionTitle.tsx`)
- [ ] Do not rename slides in older decks untouched by the PR

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
