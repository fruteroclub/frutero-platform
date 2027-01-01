/** The fields of the registration form. The page and the Worker share these limits. */
export const limits = { name: 100, email: 254, project: 500, link: 500, country: 80 } as const;
export type Field = keyof typeof limits;
export type Registration = Record<Exclude<Field, "link">, string> & { link: string | null };

/** A field people never see. Only a bot fills it in. */
export const trap = "website";

const webAddress = (text: string) => {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : undefined;
  } catch {
    return undefined;
  }
};

/** Returns the clean registration, or the fields that are missing or wrong. Only `link` can be empty. */
export function readRegistration(form: FormData): { value: Registration } | { wrong: Field[] } {
  const text = (field: Field) => {
    const value = form.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  const fields = Object.keys(limits) as Field[];
  const wrong = fields.filter((field) => text(field).length > limits[field] || (field !== "link" && !text(field)));
  if (!wrong.includes("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email"))) wrong.push("email");
  const link = text("link") ? webAddress(text("link")) : null;
  if (link === undefined && !wrong.includes("link")) wrong.push("link");
  if (wrong.length > 0 || link === undefined) return { wrong };
  return { value: { name: text("name"), email: text("email"), project: text("project"), country: text("country"), link } };
}
