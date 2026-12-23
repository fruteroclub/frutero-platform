/** A real Postgres: "pnpm run db:up" locally, a service container in CI. */
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? "postgres://frutero:frutero@localhost:5441/frutero_test";
