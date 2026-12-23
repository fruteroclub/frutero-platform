import { Health } from "@frutero/contracts";
import { createRoute, OpenAPIHono } from "@hono/zod-openapi";
import { sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";

const route = createRoute({
  method: "get",
  path: "/health",
  responses: {
    200: {
      description: "The API and its database answer.",
      content: { "application/json": { schema: Health } },
    },
    503: {
      description: "The API runs, but the database does not answer.",
      content: { "application/json": { schema: Health } },
    },
  },
});

export const healthRoutes = (db: Db) =>
  new OpenAPIHono().openapi(route, async (c) => {
    try {
      await db.execute(sql`select 1`);
      return c.json({ status: "ok" as const }, 200);
    } catch (error) {
      console.error("[api] health: database does not answer", error);
      return c.json({ status: "unavailable" as const }, 503);
    }
  });
