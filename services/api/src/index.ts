import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { createDb } from "./db/client.ts";
import { loadEnv } from "./env.ts";

const env = loadEnv();
const { db } = createDb(env.DATABASE_URL);

serve({ fetch: createApp({ db }).fetch, port: env.PORT }, ({ port }) => {
  console.log(`[api] listening on :${port}`);
});
