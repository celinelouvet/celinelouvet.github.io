---
id: i18n-constants-file
title: Keep i18n constants in lib/i18n/constants.ts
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

# Keep i18n constants in lib/i18n/constants.ts

## Rule

Language and namespace constants (`DEFAULT_LANGUAGE_KEY`, `AVAILABLE_LANGUAGES`, `DEFAULT_NAMESPACE`, the
`Languages` type) live in `apps/website/src/lib/i18n/constants.ts` and are imported from `src/lib/i18n`.

## Rationale

The i18next config, the language menu and the language hook all read the same list of languages and the
same default. One file keeps them in sync; adding a language is a change in one place.

## Examples

### Bad

```tsx
// LanguageMenuInner.tsx
const languages = [{ key: 'en' }, { key: 'fr' }];
```

### Good

```typescript
// apps/website/src/lib/i18n/constants.ts
export type Languages = 'en' | 'fr';
// …
export const AVAILABLE_LANGUAGES: Language[] = [{ key: 'en' }, { key: 'fr' }];
export const DEFAULT_LANGUAGE_KEY: Languages = 'fr';

export const DEFAULT_NAMESPACE = 'common';
```

```tsx
// apps/website/src/components/features/header/languageMenu/LanguageMenuInner.tsx
import { AVAILABLE_LANGUAGES } from 'src/lib/i18n';
```

## Enforcement

### Automated

- Linter rule: `none`: no rule detects duplicated constants

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or `apps/website/src/**/*.tsx`,
check for:

- [ ] A list of languages, a default language or a default namespace declared outside
      `lib/i18n/constants.ts`
- [ ] A new i18n constant added elsewhere in `lib/i18n` or in a component

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
