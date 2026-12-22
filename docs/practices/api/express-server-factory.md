---
id: express-server-factory
title: Build the Express app in a createServer() factory
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/**/*.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/**/*.ts"
  - "apps/website/server/**/*.ts"
---

# Build the Express app in a createServer() factory

## Rule

Build the Express app in an exported `createServer(): Express` factory in `server.ts`; call
`listen` in a separate `index.ts`.

## Rationale

The factory can be tested without opening a port.

## Examples

### Bad

```typescript
// apps/website/server/index.ts (older variant: factory and listen in one file)
export const createServer = (): Express => {
  const app = express();
  // …
  return app;
};

const port = process.env.PORT ?? 5001;
const server = createServer();

server.listen(port, () => { /* … */ });
```

### Good

```typescript
// apps/api/src/server.ts
export const createServer = (): Express => {
  const app = express();
  // …
  return app;
};

// apps/api/src/index.ts
import { createServer } from './server';

// … port
const server = createServer();
server.listen(port, () => {
  console.log(`api running on ${port}`);
});
```

## Enforcement

### Automated

- Linter rule: `none`: file layout is not something ESLint checks

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/**/*.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] An Express app created inline (`const app = express()`) outside an exported `createServer()` factory
- [ ] `listen` called in the same file as `createServer()`
- [ ] Do not flag the existing `apps/website/server/index.ts` unless the PR changes its structure

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
