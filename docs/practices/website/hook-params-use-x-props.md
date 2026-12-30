---
id: hook-params-use-x-props
title: Type hook parameters as UseXProps
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.hook.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.hook.ts"
---

# Type hook parameters as UseXProps

## Rule

When a hook takes an object parameter, type it with a local `interface UseXProps {...}`.

## Rationale

The name ties the type to its hook the same way `XProps` ties props to a component.

## Examples

### Bad

```typescript
// apps/website/src/hooks/useGroupByConventions.hook.ts
interface HookType {
  conventions: Map<string, Convention>;
  talks: Talk[];
  talkSubjects: Map<string, TalkSubject>;
}
```

### Good

```typescript
// apps/website/src/components/features/header/languageMenu/useLanguage.hook.ts
interface UseLanguageProps {
  onChange: (newValue: string, oldValue: string) => void;
}

export function useLanguage({ onChange }: UseLanguageProps) {
```

## Enforcement

### Automated

- Linter rule: `none`: type names are not checked by oxlint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.hook.ts`, check for:

- [ ] A hook's object parameter typed with another name (`HookType`, `Params`, `Options`) or inline
- [ ] Do not flag hooks taking positional scalar parameters (`useSurveyPoll(talkSubjectId,
      conventionId)`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                  |
| -------- | ---------- | ------------------------------------------------------ |
| Standard | 2026-12-22 | Extracted from code                                    |
| Standard | 2026-12-30 | `interface`, not `type` (`interface-for-object-types`) |
