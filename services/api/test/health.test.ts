import { Health } from "@frutero/contracts";
import { afterAll, describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app.ts";
import { createDb } from "../src/db/client.ts";
import { TEST_DATABASE_URL } from "./database.ts";

const real = createDb(TEST_DATABASE_URL);
// Nothing listens on port 1, so every query fails.
const unreachable = createDb("postgres://nobody:nothing@127.0.0.1:1/none");

afterAll(() => Promise.all([real.close(), unreachable.close()]));

describe("GET /health", () => {
  it("answers ok when the database answers", async () => {
    const res = await createApp({ db: real.db }).request("/health");
    expect(res.status).toBe(200);
    expect(Health.parse(await res.json())).toEqual({ status: "ok" });
  });

  it("answers 503 and no internal detail when the database does not answer", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await createApp({ db: unreachable.db }).request("/health");
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ status: "unavailable" });
    expect(log).toHaveBeenCalledOnce();
  });
});
