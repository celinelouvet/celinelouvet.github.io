---
id: use-translation-namespace-key-prefix
title: Translate with a namespace and a key prefix
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.tsx", "apps/website/src/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.tsx"
  - "apps/website/src/**/*.ts"
---

# Translate with a namespace and a key prefix

## Rule

Call `useTranslation('<namespace>', { keyPrefix: '<section>' })` and use short keys (`t('toCome')`). One
namespace per JSON file: `common`, `components`, `header`, `home`, `resume`, `talks`, `blog`.

## Rationale

Naming the namespace loads the right JSON file and makes `t` type-check against it. The key prefix
scopes the component to its section, so keys stay short and a component cannot reach into another
section by accident.

## Examples

### Bad

```tsx
const { t } = useTranslation();

<ConventionList title={t('home:talks.toCome')} />
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/Conventions.tsx
const { t } = useTranslation('home', { keyPrefix: 'talks' });
// …
<ConventionList
  conventions={comingConventions}
  title={t('toCome')}
  maxShow={5}
/>
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks `useTranslation` arguments

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.tsx` or `apps/website/src/**/*.ts`,
check for:

- [ ] `useTranslation()` with no namespace when `t` is used (`useTranslation()` only to read `i18n` is fine)
- [ ] `ns:key` strings (`t('home:talks.toCome')`) or dotted keys (`t('talks.toCome')`) that a `keyPrefix`
      would shorten
- [ ] A new namespace that is not one JSON file in `apps/website/src/locales/<lang>/`
- [ ] Do not flag `useTranslation('<namespace>')` without `keyPrefix` when the keys used are top-level in
      the namespace (e.g. `useTranslation('talks')` with `t('toCome')`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
