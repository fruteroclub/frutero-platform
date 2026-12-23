# Contracts

The shape of each request and response, written once as a Zod schema ([ADR 0004](../../docs/adr/0004-zod-contracts-openapi-client.md)). The API validates with these schemas and generates the OpenAPI document from them.

- One file per domain term, exported from `src/index.ts`. The schema and its type share a name: `Health`.
- `.meta({ id: "Health" })` names the schema in the OpenAPI document.
- This package depends on `zod` and on nothing else in the repository ([ADR 0003](../../docs/adr/0003-module-boundaries.md)).
