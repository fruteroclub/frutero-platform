import { es } from "./es";

export type Messages = typeof es;
const all: Record<string, Messages> = { es };

/** Spanish is the default, and the fallback for a language without messages. */
export const messages = (locale = "es"): Messages => all[locale] ?? es;
