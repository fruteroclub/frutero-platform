import { OpenAPIHono } from "@hono/zod-openapi";
import type { Db } from "./db/client.ts";
import { healthRoutes } from "./routes/health.ts";

/** Everything the app needs comes in here, so tests run the real app with their own database. */
export type AppDeps = { db: Db };

export function createApp({ db }: AppDeps) {
  const app = new OpenAPIHono();
  app.route("/", healthRoutes(db));
  return app;
}
