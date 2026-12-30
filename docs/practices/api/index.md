# API & shared models

Applies to: `apps/api/**`, `apps/website/server/**`, `packages/models/**`.

Read the practices relevant to your change.

| Practice                                                                        | Rule                                                                                                               |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [express-server-factory](express-server-factory.md)                             | Build the Express app in an exported `createServer()` factory; call `listen` in a separate `index.ts`              |
| [express-middleware-order](express-middleware-order.md)                         | `disable('x-powered-by')`, `morgan('dev')`, `urlencoded({ extended: true })`, `json()`, `cors()`, then `GET /test` |
| [port-default-with-nullish-coalescing](port-default-with-nullish-coalescing.md) | Read the port with `process.env.PORT ?? 5001` (`??`, not `\|\|`)                                                   |
| [register-routes-in-server](register-routes-in-server.md)                       | Register every route in `server.ts`; import handlers from the feature folder's `index.ts`                          |
| [one-file-per-api-operation](one-file-per-api-operation.md)                     | One file per operation: a private data function plus an exported `APIHandler`                                      |
| [api-response-by-operation-kind](api-response-by-operation-kind.md)             | Writes respond with `res.sendStatus(code)`, reads with `res.status(200).json(data)`                                |
| [explicit-return-after-response](explicit-return-after-response.md)             | Add `return;` after every response in a handler                                                                    |
| [handler-error-to-status](handler-error-to-status.md)                           | `catch (error: unknown)`, narrow with `instanceof Error`, known messages → 400, default 500                        |
| [data-function-error-handling](data-function-error-handling.md)                 | Data functions: writes log and rethrow a generic `Error`; reads log and return `[]`                                |
| [tagged-console-logging](tagged-console-logging.md)                             | Log with a `[TAG]` prefix and a context object, before and after an action, with quoted ids                        |
| [browser-tracking-via-logger](browser-tracking-via-logger.md)                   | Browser tracking goes through `useLogger` → `POST /logger` (Datastore kind `Tracking`)                             |
| [datastore-entity-versioning](datastore-entity-versioning.md)                   | Entities have `id`, `timestamp`, `version: process.env.VERSION_NAME`; queries filter by `version`                  |
| [validate-with-shared-zod-models](validate-with-shared-zod-models.md)           | Validate untrusted data with `asX(data: unknown)` helpers from `@repo/models`; no local schemas or `in` checks     |
| [infer-types-from-zod-schemas](infer-types-from-zod-schemas.md)                 | Derive types with `z.infer<typeof xSchema>`; never duplicate a schema by hand                                      |
| [models-barrel-reexport](models-barrel-reexport.md)                             | Re-export from `packages/models/src/index.ts` what consumers use; `export type *` when they need only types        |
