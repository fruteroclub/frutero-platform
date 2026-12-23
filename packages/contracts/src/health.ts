import { z } from "zod";

/** The API and its database answer (`ok`), or the database does not (`unavailable`). */
export const Health = z
  .object({ status: z.enum(["ok", "unavailable"]) })
  .meta({ id: "Health" });
export type Health = z.infer<typeof Health>;
