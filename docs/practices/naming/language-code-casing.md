---
id: language-code-casing
title: Lowercase locale codes, uppercase display languages
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Lowercase locale codes, uppercase display languages

## Rule

Use lowercase language codes for i18n and locales (`'fr'`, `'en'`). Use uppercase for display data, such as the language a talk is given in (`language: 'FR'`).

## Rationale

Locale codes must match i18next and the `locales/<lang>` folders; display data is shown as-is in the UI, where uppercase reads as a label.

## Examples

### Bad

```typescript
export const DEFAULT_LANGUAGE_KEY: Languages = 'FR';
{ name: 'SFEIR - Soirée NoSQL', language: 'fr', start: '2014-12-16' },
```

### Good

```typescript
// apps/website/src/lib/i18n/constants.ts
export const DEFAULT_LANGUAGE_KEY: Languages = 'fr';

// apps/website/src/data/parts/conventions.ts
{ name: 'SFEIR - Soirée NoSQL', language: 'FR', start: '2014-12-16' },
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks language codes

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`, check for:

- [ ] An uppercase code used as an i18n language or locale
- [ ] A lowercase code in display data such as a talk's `language`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
