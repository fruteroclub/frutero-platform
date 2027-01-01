import { readFileSync } from "node:fs";
import { afterAll, beforeAll, beforeEach, expect, test } from "vitest";
import { getPlatformProxy } from "wrangler";
import { messages } from "../src/i18n";
import worker, { type Env } from "../worker";

// A real local D1 database, in memory, with the real migration.
type Statement = ReturnType<Env["REGISTRATIONS"]["prepare"]> & { run(): Promise<unknown>; all(): Promise<{ results: Record<string, unknown>[] }> };
type Db = { prepare(sql: string): Statement };
let db: Db;
let stop: () => Promise<void>;
let allowed = true;

beforeAll(async () => {
  const proxy = await getPlatformProxy<{ REGISTRATIONS: Db }>({ environment: "staging", persist: false });
  db = proxy.env.REGISTRATIONS;
  stop = proxy.dispose;
  await db.prepare(readFileSync("migrations/0001_registrations.sql", "utf8").replace(/^--.*$/gm, "")).run();
}, 30_000);
afterAll(() => stop?.());
beforeEach(async () => {
  allowed = true;
  await db.prepare("DELETE FROM registrations").run();
});

const good = { name: " Nombre Apellido ", email: "nombre@ejemplo.com", project: "Una app para talleres", link: "ejemplo.com", country: "México" };
const send = (fields: Record<string, string>, init: RequestInit = {}) =>
  worker.fetch(new Request("https://fruteroclub.com/api/registro", { method: "POST", body: new URLSearchParams(fields), ...init }), {
    ASSETS: { fetch: async () => new Response("page") },
    REGISTRATIONS: db,
    REGISTER_LIMIT: { limit: async () => ({ success: allowed }) },
  });
const saved = async () => (await db.prepare("SELECT * FROM registrations").all()).results;

test("a good registration is saved and leads to the thanks page", async () => {
  const response = await send(good);
  expect(response.status).toBe(303);
  expect(response.headers.get("location")).toBe("/registro/gracias");
  expect(await saved()).toMatchObject([{ ...good, name: "Nombre Apellido", link: "https://ejemplo.com/" }]);
});

test("the link can be empty", async () => {
  expect((await send({ ...good, link: "" })).status).toBe(303);
  expect(await saved()).toMatchObject([{ link: null }]);
});

test.each([
  ["name", "  "],
  ["email", "nombre@ejemplo"],
  ["project", "x".repeat(501)],
  ["link", "javascript:alert(1)"],
  ["country", ""],
] as const)("a wrong %s is explained and not saved", async (field, value) => {
  const response = await send({ ...good, [field]: value });
  expect(response.status).toBe(400);
  expect(await response.text()).toBe(messages().register.errors[field]);
  expect(await saved()).toEqual([]);
});

test("a bot that fills the hidden field is thanked but not saved", async () => {
  expect((await send({ ...good, website: "spam" })).status).toBe(303);
  expect(await saved()).toEqual([]);
});

test("too many registrations, and forms on other sites, are refused", async () => {
  expect((await send(good, { headers: { origin: "https://otro.com" } })).status).toBe(403);
  allowed = false;
  expect((await send(good)).status).toBe(429);
  expect(await saved()).toEqual([]);
});
