---
id: call-api-through-use-api
title: Call the API through useApi and validate responses with asX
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

# Call the API through useApi and validate responses with asX

## Rule

Call the API only through `useApi()` (`get` / `post`), and validate response bodies with the `asX`
helpers from `@repo/models` before using them.

## Rationale

`useApi` is the only place that knows `__API_BASE_URL__`, headers and cache settings; the `asX`
helpers are the same zod validators the API uses, so both sides agree on the data shape.

## Examples

### Bad

```typescript
const res = await fetch(`${__API_BASE_URL__}/survey/${surveyId}`);
const results = (await res.json()) as SurveyResult[];
```

### Good

```typescript
// apps/website/src/components/features/talkSurvey/useSurveyResults.hook.ts
const { get } = useApi();
// …
get(path)
  .then((res) => res.json())
  .then((data) => {
    const allSurveyResults = asSurveyResults(data);
    // …
  });
```

## Enforcement

### Automated

- Linter rule: `none`: no `no-restricted-globals` rule on `fetch`

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] `fetch(` or another HTTP client used outside `apps/website/src/hooks/useApi.hook.ts`
- [ ] A response body cast (`as X`) or used unchecked instead of passed through an `asX` helper
- [ ] A local zod schema or manual shape check duplicating one in `@repo/models`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
