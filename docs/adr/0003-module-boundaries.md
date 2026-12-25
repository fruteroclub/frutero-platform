# Module boundaries and dependency direction

The repository has four kinds of module, and dependencies only point one way:

- `packages/contracts` holds the shared schemas. It depends on nothing else in the repository.
- `packages/ui` is the design system, organised by Atomic Design (tokens, atoms, molecules, organisms). It knows nothing about the API: components get data through props only.
- `services/api` is the platform API and the only owner of the database. It depends on `packages/contracts`, never on `packages/ui`.
- `apps/*` (the docs site, the Frutero Club app in `apps/club-web`) compose templates and pages from `packages/ui` and talk to the platform only through the API client. An app never imports `services/api` code or touches the database.

The rules are enforced by a dependency lint in CI (`scripts/check-boundaries.mjs`), not by convention.

## Considered Options

- **Apps reading the database directly** (for speed on the first release). Rejected: every other product would then depend on the database shape, and the API stops being the one place where access rules live.
