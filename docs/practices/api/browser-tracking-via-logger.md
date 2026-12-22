---
id: browser-tracking-via-logger
title: Send browser tracking through useLogger and POST /logger
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts", "apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Send browser tracking through useLogger and POST /logger

## Rule

Track browser events only with `useLogger().log(message, metadata)`, which posts to `POST /logger`;
the API stores them in the Datastore kind `Tracking`.

## Rationale

`useLogger` adds the color mode and language to every entry and skips the request in dev
(`__DEV__`), so tracking stays consistent and out of local runs.

## Examples

### Bad

```tsx
const { post } = useApi();
await post('/logger', { message: 'Collapsible', metadata: content });
```

### Good

```tsx
// apps/website/src/components/core/disclosure/moreLessCollapsible/MoreLessCollapsible.tsx
const { log } = useLogger();
// …
await log('Collapsible', content);
```

## Enforcement

### Automated

- Linter rule: `none`: no rule restricts calls to `/logger`

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts` or `apps/website/src/**/*.{ts,tsx}`, check for:

- [ ] `post('/logger', …)` or `fetch` to `/logger` outside `apps/website/src/hooks/useLogger.hook.ts`
- [ ] Tracking sent to a new endpoint or stored in a Datastore kind other than `Tracking`
- [ ] Do not flag plain `console.log` debugging, which is not tracking

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
