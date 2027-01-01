import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// Static until the platform API serves Issues. Port 4432 is strict: the docs site uses 4431.
export default defineConfig({
  site: "https://fruteroclub.com",
  // One address per page: /edicion/2026-12-19, never with a slash at the end.
  trailingSlash: "never",
  build: { format: "file" },
  i18n: { defaultLocale: "es", locales: ["es"] },
  devToolbar: { enabled: false },
  server: { port: 4432, host: "127.0.0.1" },
  vite: { server: { strictPort: true } },
  integrations: [react()],
});
