---
id: dotted-semantic-tokens
title: Name semantic theme tokens with dots
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/theme/**/*.ts", "apps/website/src/components/**/*.ts", "apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/theme/**/*.ts"
  - "apps/website/src/components/**/*.ts"
  - "apps/website/src/components/**/*.tsx"
---

# Name semantic theme tokens with dots

## Rule

Name semantic theme tokens as dotted lowercase paths from general to specific (`summary.space`, `picture.size.half`).

## Rationale

Dotted names group related tokens (`picture.size`, `picture.size.half`) and match how Chakra resolves token paths.

## Examples

### Bad

```typescript
'pictureSizeHalf': { value: `${halfPictureInPx}px` },
'summary-space': { value: `${summarySize}px` },
```

### Good

```typescript
// apps/website/src/theme/semantic-tokens.config.ts
'picture.size': { value: `${pictureInPx}px` },
'picture.size.half': { value: `${halfPictureInPx}px` },
// …
'summary.space': { value: `${summarySize}px` },
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks token names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/theme/**/*.ts` or `apps/website/src/components/**/*.ts` or `apps/website/src/components/**/*.tsx`, check for:

- [ ] A new semantic token in camelCase or kebab-case instead of a dotted path

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
