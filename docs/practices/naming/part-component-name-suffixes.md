---
id: part-component-name-suffixes
title: Suffix part components with their role
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Suffix part components with their role

## Rule

Name a component's parts `<Entity><Role>` with one of: `*Details`, `*Header`, `*Content`, `*Text`, `*Picture`, `*Link`, `*List`.

## Rationale

Feature parts already use this small vocabulary (`TalkDetails`, `PodcastPicture`, `ConventionList`), so a part's role is clear from its name.

## Examples

### Bad

```tsx
export const TalkInfo: React.FC<TalkInfoProps> = /* … */;
export const PodcastImage: React.FC<PodcastImageProps> = /* … */;
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/parts/
export const TalkDetails /* … */
export const ConventionDetails /* … */
export const ConventionList /* … */
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks component names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] A new part component using a role suffix outside the list (`*Info`, `*Image`, `*Block`, `*Section`) where one of the list fits
- [ ] Do not flag top-level components or `apps/website/src/components/ui` (vendored)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
