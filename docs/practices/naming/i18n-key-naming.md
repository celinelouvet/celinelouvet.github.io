---
id: i18n-key-naming
title: Name i18n keys in nested camelCase
stage: standard
applies_to: [json]
file_patterns: ["apps/website/src/locales/**/*.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/locales/**/*.json"
---

# Name i18n keys in nested camelCase

## Rule

Name i18n keys in nested camelCase, write plurals as `_one` / `_other`, and keep keys that mirror enum values UPPERCASE (`remoteType.FULLTIME`).

## Rationale

`_one` / `_other` is the i18next plural format, and UPPERCASE keys let code look up `remoteType.${value}` straight from the data value.

## Examples

### Bad

```json
{
  "already-done": "Talks",
  "years": "{{count}} year(s)",
  "remoteType": { "fulltime": "Full-time remote" }
}
```

### Good

```json
// apps/website/src/locales/en/common.json
"years_one": "{{count}} year",
"years_other": "{{count}} years",
// …
"remoteType": {
  "FULLTIME": "Full-time remote",
  "HYBRID": "Part-time remote (3 days / week)"
}
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks i18n keys

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/locales/**/*.json`, check for:

- [ ] A new i18n key not in camelCase, or a flat dotted key where nesting fits
- [ ] A plural written without `_one` / `_other`
- [ ] A key mirroring an enum value not kept UPPERCASE

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
