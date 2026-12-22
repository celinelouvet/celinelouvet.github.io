---
id: i18n-date-format-keys
title: Store date formats as translation keys
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/website/src/locales/**/*.json", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/locales/**/*.json"
  - "apps/website/src/**/*.tsx"
---

# Store date formats as translation keys

## Rule

Store full date formats as a `"date"` key in the locale JSON (`"date": "MMM d yyyy"`) and pass
`dateFormat={t('date')}`; do not hard-code a day-month-year format in a component.

## Rationale

Date order differs by language (`MMM d yyyy` in English, `d MMM yyyy` in French). A format in the locale
file switches with the language like any other string.

## Examples

### Bad

```tsx
<DateFormatter type="date" when={start} dateFormat="MMM d yyyy" />
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/parts/DateLanguage.tsx
<DateFormatter type="date" when={start} dateFormat={t('date')} />
```

```json
// apps/website/src/locales/en/talks.json (fr: "d MMM yyyy")
"talk": {
  "date": "MMM d yyyy",
  // …
}
```

## Enforcement

### Automated

- Linter rule: `none`: no rule detects hard-coded date format strings

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/locales/**/*.json` or
`apps/website/src/**/*.tsx`, check for:

- [ ] A literal day-month-year format (`'MMM d yyyy'`, `'d MMM yyyy'`…) passed to `DateFormatter` or
      `format()` in a website component
- [ ] A new `date` key added in one locale only
- [ ] Do not flag formats whose order does not depend on the language (`yyyy`, `MMM yyyy`, `dd`, `h:mm`),
      slide components under `components/slide` and `components/slideDecks` (each deck is in one
      language), or stories, which may pass a fixed `dateFormat` as an arg

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
