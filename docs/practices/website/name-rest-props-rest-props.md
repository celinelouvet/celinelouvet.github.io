---
id: name-rest-props-rest-props
title: Name rest props restProps
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: no-restricted-syntax
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Name rest props restProps

## Rule

Name the rest of destructured props `restProps`, never `rest`.

## Rationale

`restProps` is used across the core and feature components; the only `rest` left are copies of Chakra
snippets, so one name makes props forwarding easy to spot and search.

## Examples

### Bad

```tsx
// apps/website/src/components/core/overlay/tooltip/Tooltip.tsx (copied from a Chakra snippet)
const { children, disabled, portalled, label, labelProps, portalRef, ...rest } = props;
// …
<ChakraTooltip.Root {...rest}>
```

### Good

```tsx
// apps/website/src/components/core/feedback/failure/Failure.tsx
const { title, children, ...restProps } = props;
// …
<Alert.Root css={styles.root} status="error" ref={ref} {...restProps}>
```

## Enforcement

### Automated

- Linter rule: `no-restricted-syntax` (warn) on destructured object rest named `rest` (`{ a, ...rest }`), off in `src/components/ui`, in `packages/config-eslint/src/practices.config.mjs`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] `...rest`, `...others`, `...props2` or similar instead of `...restProps` in a props destructuring
- [ ] Do not flag the vendored `apps/website/src/components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
