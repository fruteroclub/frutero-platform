import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import react from "@astrojs/react";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// Markdown always writes the footnotes heading in English. This translates it in the built
// Spanish pages. It runs before Starlight indexes them for search. `astro dev` shows English.
const spanishFootnotes = {
  name: "spanish-footnotes",
  hooks: {
    "astro:build:done": ({ dir }) => {
      for (const f of readdirSync(dir, { recursive: true })) {
        if (!f.endsWith(".html") || f.startsWith("en/")) continue;
        const url = new URL(f, dir);
        const html = readFileSync(url, "utf8");
        writeFileSync(url, html.replaceAll("Footnotes", "Notas").replaceAll("Back to reference", "Volver a la referencia"));
      }
    },
  },
};

// Static output. Port 4431 is strict, so it never drifts onto a Budi server.
export default defineConfig({
  site: "https://docs.fruteroclub.com",
  server: { port: 4431, host: "127.0.0.1" },
  vite: { server: { strictPort: true } },
  integrations: [
    spanishFootnotes,
    react(),
    starlight({
      title: { es: "Docs Frutero Club", en: "Frutero Club docs" },
      // Spanish is the default, at the root. English is second, under /en/. Both use the same
      // Spanish paths, because Starlight pairs translations by path.
      defaultLocale: "root",
      locales: { root: { label: "Español", lang: "es" }, en: { label: "English", lang: "en" } },
      description: "Qué construye Frutero Club, por qué y cómo se conectan las partes.",
      customCss: ["@frutero/ui/fonts.css", "@frutero/ui/tokens.css", "@frutero/ui/surfaces.css", "@frutero/ui/components.css", "./src/styles/frutero.css"],
      components: {
        PageSidebar: "./src/components/PageSidebar.astro",
        PageTitle: "./src/components/PageTitle.astro",
      },
      head: [
        {
          tag: "script",
          content: `try{const s=localStorage.getItem("frutero-text-size");if(/^(small|standard|large)$/.test(s))document.documentElement.dataset.textSize=s}catch{}`,
        },
      ],
      lastUpdated: false,
      sidebar: [
        {
          label: "Alcance del proyecto",
          translations: { en: "Project scope" },
          items: ["alcance/proposito", "alcance/revista", "alcance/plataforma-compartida", "alcance/sistema", "alcance/primer-lanzamiento"],
        },
        {
          label: "Cómo construimos",
          translations: { en: "How we build" },
          items: ["como-construimos/contratos"],
        },
        {
          label: "Componentes",
          translations: { en: "Components" },
          items: ["componentes/tokens", "componentes/basicos", "componentes/tarjetas", "componentes/notas", "componentes/perfil", "componentes/sitio"],
        },
        "glosario",
      ],
    }),
  ],
});
