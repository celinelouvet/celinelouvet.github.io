---
id: locale-namespaces-in-both-languages
title: Keep every namespace and key in both locales
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/website/src/locales/**/*.json", "apps/website/src/locales/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/locales/**/*.json"
  - "apps/website/src/locales/**/*.ts"
---

# Keep every namespace and key in both locales

## Rule

Every namespace exists in both `locales/en` and `locales/fr`, and every key is added to both. Each locale
`index.ts` imports its namespaces and ends with `as const`.

## Rationale

A key missing in one locale shows the fallback language (`fr`) or the raw key to the other language's
readers. `as const` keeps the resources as literal types, which react-i18next uses to type-check keys.

## Examples

### Bad

```json
// apps/website/src/locales/fr/header.json: `open` and `close` exist only in en/header.json
"nav": {
  "home": "Accueil",
  "resume": "CV",
  "talks": "Conférences",
  "blog": "Blog"
}
```

### Good

```typescript
// apps/website/src/locales/en/index.ts (same in locales/fr/index.ts)
import blog from './blog.json';
import common from './common.json';
// …
export default {
  blog,
  common,
  // …
  talks,
} as const;
```

## Enforcement

### Automated

- Linter rule: `none`: no check compares the en and fr key sets

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/locales/**/*.json` or
`apps/website/src/locales/**/*.ts`, check for:

- [ ] A key added, renamed or removed in one locale and not the other
- [ ] A new namespace JSON file in one locale only, or not imported in both `index.ts` files
- [ ] A locale `index.ts` without `as const`
- [ ] Do not flag `_one` / `_other` plural keys that one language does not need (French `"months"` is
      invariable, so `fr/common.json` has `months` where `en` has `months_one` / `months_other`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
