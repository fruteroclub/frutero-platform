# frutero-platform

The open-source platform behind the Frutero ecosystem. Budi, Frutero Club and AgentCamp are separate products that share one account per person and one platform API. Frutero Club, the member magazine at fruteroclub.com, is the first app built on it.

Documentation (Spanish first, English under `/en/`): https://docs.fruteroclub.com

## Layout

| Path | What it is | Status |
|---|---|---|
| `apps/docs` | The docs site (Astro Starlight on Cloudflare) | Live |
| `apps/club-web` | The Frutero Club magazine at fruteroclub.com | In progress, on sample data |
| `services/api` | The shared platform API (Hono, Drizzle, Postgres) | Planned |
| `packages/contracts` | Zod schemas: one source for API validation, client types and the OpenAPI reference | Planned |
| `packages/ui` | The design system (tokens, atoms, molecules, organisms) | v0.1 |

## Run it

Requirements: pnpm 12.30 or newer. pnpm downloads the pinned Node version for you (Node 26 LTS, see `.node-version`). The diagrams need [uv](https://docs.astral.sh/uv/) (Python 3.14 with Manim).

```sh
pnpm install
pnpm run docs        # docs site at http://127.0.0.1:4431
pnpm run build
pnpm run typecheck
pnpm run boundaries  # which package may import which (ADR 0003)
pnpm --filter @frutero/docs lint:ste
pnpm --filter @frutero/docs diagrams   # re-render the Manim diagrams
```

Deploy the docs (maintainers only, needs Cloudflare access): `pnpm run deploy:docs`.

Use `pnpm run docs`, not `pnpm docs`: pnpm 12 has a built-in command with that name.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
