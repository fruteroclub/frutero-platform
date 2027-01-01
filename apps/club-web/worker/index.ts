import { messages } from "../src/i18n";
import { paths } from "../src/lib/paths";
import { readRegistration, trap } from "../src/lib/registration";

/** Only the parts of the Cloudflare bindings this Worker uses. */
export type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  REGISTRATIONS: { prepare(sql: string): { bind(...values: unknown[]): { run(): Promise<unknown> } } };
  REGISTER_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
};

const t = messages().register;
const say = (text: string, status: number, headers?: HeadersInit) =>
  new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", ...headers } });

async function register(request: Request, env: Env) {
  if (request.method !== "POST") return say(t.failed, 405, { allow: "POST" });
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return say(t.failed, 403);
  if (Number(request.headers.get("content-length")) > 20_000) return say(t.failed, 413);

  const { success } = await env.REGISTER_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
  if (!success) return say(t.tooMany, 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return say(t.failed, 400);
  }
  const thanks = new Response(null, { status: 303, headers: { location: paths.registered } });
  // A bot gets the same answer as a person, so it does not learn that it was caught.
  if (form.get(trap)) return thanks;

  const result = readRegistration(form);
  if ("wrong" in result) return say(result.wrong.map((field) => t.errors[field]).join("\n"), 400);
  const { name, email, project, link, country } = result.value;
  await env.REGISTRATIONS
    .prepare("INSERT INTO registrations (id, created_at, name, email, project, link, country) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(crypto.randomUUID(), new Date().toISOString(), name, email, project, link, country)
    .run();
  return thanks;
}

/** The magazine is static files. The Worker only receives the registration form. */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== paths.registerAction) return env.ASSETS.fetch(request);
    try {
      return await register(request, env);
    } catch (error) {
      // The message only: a log must not hold what the person wrote.
      console.error("registration failed:", error instanceof Error ? error.message : "unknown error");
      return say(t.failed, 500);
    }
  },
};
