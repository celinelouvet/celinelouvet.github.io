---
id: hook-function-declaration
title: Declare hooks as exported functions
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.hook.ts"]
created: 2026-12-22
enforcement: review
lint: eslint-js/no-restricted-syntax
paths:
  - "apps/website/src/**/*.hook.ts"
---

# Declare hooks as exported functions

## Rule

Declare hooks as `export function useX() {...}`, not `export const useX = () => {...}`.

## Rationale

The newest hooks (e.g. `useSurveyPoll`) use function declarations; the arrow style in
`apps/website/src/hooks` is the older variant.

## Examples

### Bad

```typescript
// apps/website/src/hooks/useLogger.hook.ts (older variant)
export const useLogger = () => {
  const { post } = useApi();
  // …
};
```

### Good

```typescript
// apps/website/src/components/features/talkSurvey/useSurveyPoll.hook.ts
export function useSurveyPoll(
  talkSubjectId?: string | string[],
  conventionId?: string | string[],
) {
  const [surveyId, setSurveyId] = React.useState<string | null>(null);
  // …
}
```

## Enforcement

### Automated

- Linter rule: `eslint-js/no-restricted-syntax` (warn; ESLint's rule run through `oxlint-plugin-eslint`) on `const useX = () =>`, in `packages/config-oxlint/src/practices.config.ts`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.hook.ts`, check for:

- [ ] A new or rewritten hook declared as `const useX = () =>`
- [ ] Do not flag untouched older arrow hooks, nor non-hook helpers in the same file

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
