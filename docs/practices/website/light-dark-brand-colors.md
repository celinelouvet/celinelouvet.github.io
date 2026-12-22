---
id: light-dark-brand-colors
title: Write colors as light/dark objects on brand tokens
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.ts", "apps/website/src/components/**/*.tsx", "apps/website/src/theme/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.ts"
  - "apps/website/src/components/**/*.tsx"
  - "apps/website/src/theme/**/*.ts"
---

# Write colors as light/dark objects on brand tokens

## Rule

Write colors as light/dark objects on the brand tokens: `{ base: 'brand.200', _dark: 'brand.800' }`,
using `brand.100`–`brand.900`.

## Rationale

The site supports light, dark and system color modes; pairing both values in one object keeps every
color readable in both modes, and the brand scale keeps the palette consistent.

## Examples

### Bad

```typescript
outline: {
  color: 'brand.200', // unreadable in dark mode
  borderColor: '#4a5568',
},
```

### Good

```typescript
// apps/website/src/components/core/override/button/Button.recipe.ts
outline: {
  color: { base: 'brand.200', _dark: 'brand.800' },
  borderColor: { base: 'brand.700', _dark: 'brand.400' },
  // …
},
```

## Enforcement

### Automated

- Linter rule: `none`: color values are not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**` or
`apps/website/src/theme/**/*.ts`, check for:

- [ ] Hex, `rgb()` or non-brand palette colors (`gray.200`) in recipes or style props
- [ ] A text, background or border color with only one value where the other mode would be unreadable
- [ ] Do not flag colors that read well in both modes (`white` on `brand.500`) or `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
