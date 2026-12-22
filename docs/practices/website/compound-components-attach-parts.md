---
id: compound-components-attach-parts
title: Build compound components by spreading the Chakra namespace
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/core/**/index.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/core/**/index.ts"
---

# Build compound components by spreading the Chakra namespace

## Rule

Compound components spread the Chakra namespace, cast to an `XParts` type, and attach the custom
parts: `export const Link = { ...ChakraLink } as LinkParts; Link.External = ExternalLink;`

## Rationale

Spreading keeps every Chakra part available (`Link.Root`…) next to the house parts, without mutating
Chakra's own object.

## Examples

### Bad

```typescript
import { Link as ChakraLink } from '@chakra-ui/react';

(ChakraLink as LinkParts).External = ExternalLink; // mutates Chakra's export
export const Link = ChakraLink as LinkParts;
```

### Good

```typescript
// apps/website/src/components/core/navigation/link/index.ts
export type LinkParts = typeof ChakraLink & {
  External: typeof ExternalLink;
  Internal: typeof InternalLink;
};

export const Link = { ...ChakraLink } as LinkParts;

Link.External = ExternalLink;
Link.Internal = InternalLink;
```

## Enforcement

### Automated

- Linter rule: `none`: not expressible as an ESLint rule

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/core/**/index.ts`, check
for:

- [ ] Parts attached directly to the imported Chakra object instead of a spread copy
- [ ] A compound component without an `XParts` type describing the attached parts
- [ ] Custom parts exported as separate top-level components (`LinkExternal`) instead of attached

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
