---
id: slide-text-in-french
title: Write slide text and notes in French with typographic apostrophes
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/slideDecks/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/slideDecks/**/*.tsx"
---

# Write slide text and notes in French with typographic apostrophes

## Rule

Slide text and speaker notes are in French and use the typographic apostrophe (`’`), not `'`.

## Rationale

The talks are given in French, and `’` is the correct French typography.

## Examples

### Bad

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/identityVsPermissions/IdentityVsPermissions4.tsx
<Text>Etablir l'identité de l'utilisateur.</Text>
```

### Good

```tsx
// apps/website/src/components/slideDecks/permissionsMysteries/contents/architectures/Architectures1a.tsx
<Text>Dans l’exemple du MVP.</Text>
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks the language or typography of JSX text

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/slideDecks/**/*.tsx`, check for:

- [ ] Straight apostrophes (`'`) in French slide or note text
- [ ] Slide or note text written in English
- [ ] Do not flag English technical terms or proper names used in French text (`MVP`, `Haskell`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
