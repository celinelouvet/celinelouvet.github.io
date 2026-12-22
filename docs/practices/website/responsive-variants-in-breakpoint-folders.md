---
id: responsive-variants-in-breakpoint-folders
title: Put responsive variants in breakpoint folders
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/features/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/features/**/*.tsx"
---

# Put responsive variants in breakpoint folders

## Rule

When a component needs a different layout per screen size, put each variant in a breakpoint folder
(`aboveLg/`, `belowMd/`, `betweenMdAndLg/`, `print/`) exporting the same name, and pick one with
`useBreakpointValue`.

## Rationale

Each layout stays readable on its own instead of being a tangle of responsive style props, and the
shared export name makes the variants interchangeable.

## Examples

### Bad

```tsx
<Box display={{ base: 'block', lg: 'none' }}>{/* mobile resume */}</Box>
<Box display={{ base: 'none', lg: 'block' }}>{/* desktop resume */}</Box>
```

### Good

```tsx
// apps/website/src/components/features/resume/Resume.tsx
import { ResumeContent as ResumeAboveLg } from './aboveLg';
import { ResumeContent as ResumeBelowMd } from './belowMd';
// …
const ResumeContent = useBreakpointValue({
  base: ResumeBelowMd,
  md: ResumeBetweenMdAndLg,
  lg: ResumeAboveLg,
  _print: ResumePrint,
});
```

## Enforcement

### Automated

- Linter rule: `none`: not expressible as an ESLint rule

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/features/**/*.tsx`,
check for:

- [ ] Whole layouts duplicated in one component and toggled with responsive `display` props
- [ ] Breakpoint folders whose variants export different names
- [ ] Breakpoint folders named other than `aboveLg`, `belowMd`, `betweenMdAndLg`, `print` (or the
      same `aboveX` / `belowX` / `betweenXAndY` pattern)
- [ ] Do not flag small responsive style props (`direction={{ base: 'column', lg: 'row' }}`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
