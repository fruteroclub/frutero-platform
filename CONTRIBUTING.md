# Contributing

Thank you for helping build the Frutero platform.

## Branches

- `main` is production. `staging` is the integration branch.
- Start your work from `staging` on a branch with a conventional prefix: `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `test/` or `perf/`.
- Open your pull request against `staging`. Never push to `main` or `staging` directly.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/): `feat: ...`, `fix: ...`, `docs: ...`.

## Before you open a pull request

```sh
pnpm run build
pnpm run typecheck
pnpm --filter @frutero/docs lint:ste
```

## Docs

- Spanish first. Each page also has an English version under `/en/`, with the same Spanish path.
- English text follows ASD-STE100 (Simplified Technical English). `lint:ste` checks it.
- Keep pages short and give a source for each claim.

## Architecture

Read [`GLOSSARY.md`](GLOSSARY.md) and the decisions in [`docs/adr/`](docs/adr/) before you change the repo layout, the API contract or the design system. Use the glossary terms in code and docs. If your change needs a new decision, add the next numbered ADR in the same pull request.

## Tests

- Vitest for all packages. API tests run against a real Postgres database (Docker locally, a service container in CI). Do not mock the database.
