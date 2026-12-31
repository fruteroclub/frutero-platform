import { expect, test } from "vitest";
import { messages } from "../src/i18n";
import { registerHref } from "../src/lib/register";

test("the registration email keeps its accents, spaces and lines", () => {
  const { register } = messages();
  const [address, query] = registerHref(register).split("?") as [string, string];
  expect(address).toBe("mailto:hola@frutero.club");
  expect(query).not.toContain("+");
  const fields = Object.fromEntries(query.split("&").map((field) => field.split("=").map(decodeURIComponent)));
  expect(fields).toEqual({ subject: register.subject, body: register.body.join("\r\n") });
});
