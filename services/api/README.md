# Platform API

The one API behind every Frutero product, and the only owner of the database ([ADR 0003](../../docs/adr/0003-module-boundaries.md), [ADR 0005](../../docs/adr/0005-separate-platform-api.md)). Built with Hono, Drizzle and Postgres. Request and response shapes come from [`packages/contracts`](../../packages/contracts) ([ADR 0004](../../docs/adr/0004-zod-contracts-openapi-client.md)).

## Run it

From the repo root:

```sh
pnpm install
pnpm run db:up                                  # Postgres on port 5441 (needs Docker)
cp services/api/.env.example services/api/.env
pnpm run api                                    # http://localhost:4440/health
```

## Test it

```sh
pnpm run db:up
pnpm --filter @frutero/api test
```

The tests run the real app against a real Postgres, in a database of its own (`frutero_test`). Set `TEST_DATABASE_URL` to use another server.

## Layout

| Path | What it holds |
|---|---|
| `src/index.ts` | Starts the server: reads settings, opens the database, listens |
| `src/app.ts` | `createApp(deps)`: builds the app from what it receives, so tests use the real app |
| `src/env.ts` | Settings, checked at boot |
| `src/db/` | Database client |
| `src/routes/` | One file per group of routes |
| `test/` | Tests, through HTTP requests to the app |

There is no build step: Node runs the TypeScript files directly by removing the types. Imports therefore end in `.ts`, and syntax that needs compiling (`enum`, constructor parameter properties) is off in `tsconfig.base.json`.
