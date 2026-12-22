# Zod contracts as the one source; OpenAPI generated; OpenAPI-based client

Each request and response shape is written once, as a Zod schema in `packages/contracts`. The API validates with those schemas through `@hono/zod-openapi`, which also generates the OpenAPI document. Clients call the API through a typed client built from that OpenAPI document (`openapi-fetch`).

## Considered Options

- **Hono RPC client.** Rejected: it gives types only to TypeScript code that imports the server package, which couples every client to the API's internals and does nothing for products in other languages.
- **Hand-written OpenAPI as the source.** Rejected: validation and types would drift from the document.
