---
id: members-accept-undefined
title: Add | undefined to members that receive a possibly-undefined value
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-31
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Add | undefined to members that receive a possibly-undefined value

## Rule

With `exactOptionalPropertyTypes`, `x?: T` can be left out but not set to `undefined`. When a
caller passes a value that may be `undefined` (an optional data field, a `useParams()` value),
add `| undefined` to the member and keep the call site as it is:

- `x: T | undefined` when every caller passes it;
- `x?: T | undefined` when some caller or data literal leaves it out (`Period.to`, `TimeText`'s
  `hours`).

Every other optional member stays `x?: T`. A story that would pass an optional arg back to the
component (`render: ({ value }) => <X value={value} />`) spreads the args instead
(`<X {...args} />`).

## Rationale

- TS2375 suggests `| undefined`, and React's DefinitelyTyped props and zod's inferred types
  (`z.string().optional()`) use the same shape.
- Dropping `?` when every caller passes the member says exactly what callers do, and a new caller
  that forgets it gets an error.
- Guarding each call site (`{...(links !== undefined && { links })}`) makes the JSX noisier and
  changes nothing that renders.

## Examples

### Bad

```tsx
// apps/website/src/components/features/talks/conventionDetails/parts/TalkLink.tsx
interface TalkLinkProps {
  type: keyof Links;
  links?: Links;
}
```

### Good

```tsx
// apps/website/src/components/features/talks/conventionDetails/parts/TalkLink.tsx
interface TalkLinkProps {
  type: keyof Links;
  links: Links | undefined;
}
```

```tsx
// apps/website/src/data/models.ts
export interface Period {
  from: string;
  to?: string | undefined;
}
```

## Enforcement

### Automated

- Linter rule: `none`. `tsc` reports TS2375 but doesn't choose the fix

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.{ts,tsx}`, check for:

- [ ] A conditional spread or a narrowing added only to satisfy TS2375
- [ ] `| undefined` on a member that no caller passes `undefined` to
- [ ] `x?: T | undefined` on a member that every caller passes
- [ ] `| undefined` added to a prop only because a story passes an optional arg back

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                  |
| -------- | ---------- | ------------------------------------------------------ |
| Standard | 2026-12-31 | Adopted with `exactOptionalPropertyTypes` (design #10) |
