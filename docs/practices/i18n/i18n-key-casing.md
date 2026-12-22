---
id: i18n-key-casing
title: Name i18n keys nested camelCase, with _one/_other plurals
stage: standard
applies_to: [json]
file_patterns: ["apps/website/src/locales/**/*.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/locales/**/*.json"
---

# Name i18n keys nested camelCase, with _one/_other plurals

## Rule

Keys are nested camelCase objects (`talk.surveys.allResults`). Plurals use `_one` / `_other` suffixes.
Keys that mirror enum values keep the value's UPPERCASE (`remoteType.FULLTIME`).

## Rationale

Nesting matches the `keyPrefix` sections components use. `_one` / `_other` is the suffix i18next picks
from `count`. Keeping enum-mirroring keys identical to the value lets code build the key directly:
`` t(`remoteType.${type}`) ``.

## Examples

### Bad

```json
{
  "talk_surveys_all_results": "All results",
  "years": "{{count}} years",
  "remoteType": { "fullTime": "Full-time remote" }
}
```

### Good

```json
// apps/website/src/locales/en/resume.json
"experience": {
  "project_one": "Project",
  "project_other": "Projects",
  "years_one": "{{count}} year",
  "years_other": "{{count}} years",
  "remoteType": {
    "FULLTIME": "Full-time remote",
    "HYBRID": "Part-time remote (2-3 days / week)"
  }
}
```

## Enforcement

### Automated

- Linter rule: `none`: no lint runs on locale JSON keys

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/locales/**/*.json`, check for:

- [ ] Flat dotted, snake_case or kebab-case keys instead of nested camelCase objects
- [ ] A count-dependent string without `_one` / `_other` variants (in a language that inflects)
- [ ] An enum-mirroring key re-cased (`fullTime`) so it no longer matches the value (`FULLTIME`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
