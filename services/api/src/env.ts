import { z } from "zod";

const Env = z.object({
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  PORT: z.coerce.number().int().positive().default(4440),
});

/** Stops the process at boot when a setting is missing or wrong. */
export const loadEnv = () => Env.parse(process.env);
