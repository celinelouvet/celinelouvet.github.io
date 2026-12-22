---
id: express-middleware-order
title: Register Express middleware in the standard order
stage: standard
applies_to: [typescript]
file_patterns: ["apps/api/src/server.ts", "apps/website/server/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/api/src/server.ts"
  - "apps/website/server/**/*.ts"
---

# Register Express middleware in the standard order

## Rule

In `createServer()`: `app.disable('x-powered-by')`, `morgan('dev')`,
`express.urlencoded({ extended: true })`, `express.json()`, `cors()`, then a `GET /test` health route.

## Rationale

Both servers (`apps/api` and `apps/website/server`) use this exact sequence; keeping it identical
makes them easy to compare and ensures bodies are parsed before any route runs.

## Examples

### Bad

```typescript
app.use(cors());
app.use(express.json());
app.post('/survey', createSurveyResult); // route before body parsers and health route
app.use(morgan('dev'));
```

### Good

```typescript
// apps/api/src/server.ts
app.disable('x-powered-by');
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.get('/test', (_req: Request, res: Response) => {
  res.send('Server started');
});
```

## Enforcement

### Automated

- Linter rule: `none`: call order is not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/api/src/server.ts` or `apps/website/server/**/*.ts`, check for:

- [ ] Middleware missing from, or out of, the order `disable('x-powered-by')` → `morgan('dev')` → `urlencoded({ extended: true })` → `json()` → `cors()`
- [ ] Routes registered before the middleware, or a missing `GET /test` health route
- [ ] Do not flag additional middleware added after `cors()` and before the routes

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
