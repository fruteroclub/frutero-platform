# A separate platform API with its own database

The shared platform (accounts, members, editions, the builder directory, later reputation) is a new API service with its own Postgres database, deployed as a new service in Budi's Railway project. Budi's existing API is not extended.

## Considered Options

- **Extend Budi's API.** Rejected: Budi is one product of several; making its API the platform would tie every product to Budi's release cycle and data model.
- **Cloudflare Workers with D1** (the stack of an earlier sibling project). Rejected in favour of one Postgres-backed service next to Budi, which the team already runs.

## Consequences

Sign-in follows Budi's Privy pattern (the same Privy app, so one person has one account across products), but the platform owns its own tables rather than copying Budi's `users` table.
