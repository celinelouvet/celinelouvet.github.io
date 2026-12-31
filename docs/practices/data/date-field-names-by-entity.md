---
id: date-field-names-by-entity
title: Name date fields by entity kind
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
---

# Name date fields by entity kind

## Rule

Date ranges are `Period` (`from` / `to`); conventions use `start` / `end`; talks, podcasts, trainings and
certifications use a single `when`.

## Rationale

Each name already has one meaning in `data/models.ts`, and components read them by name
(`DateFormatter` takes a `period` or a `when`). Reusing the existing name keeps a new entity working with
those components.

## Examples

### Bad

```typescript
export interface Workshop {
  topic: string;
  date: string;
}
```

### Good

```typescript
// apps/website/src/data/models.ts
export interface Convention {
  name: string;
  language: string;
  start: string;
  end?: string;
  // …
}

export interface Period {
  from: string;
  to?: string | undefined;
}
```

## Enforcement

### Automated

- Linter rule: `none`: no rule checks field names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`, check for:

- [ ] A new date field named other than `from` / `to`, `start` / `end` or `when` (`date`, `startDate`, `begin`)
- [ ] A date range declared with its own fields instead of extending `Period`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                        |
| -------- | ---------- | ------------------------------------------------------------ |
| Standard | 2026-12-22 | Extracted from code                                          |
| Standard | 2026-12-31 | `Period.to` accepts `undefined` (`members-accept-undefined`) |
