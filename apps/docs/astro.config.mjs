import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// Static output. Port 4431 is strict, so it never drifts onto a Budi server.
export default defineConfig({
  site: "https://docs.fruteroclub.com",
  server: { port: 4431, host: "127.0.0.1" },
  vite: { server: { strictPort: true } },
  integrations: [
    starlight({
      title: "Frutero Club docs",
      description: "What Frutero Club builds, why, and how the parts connect.",
      customCss: ["./src/styles/frutero.css"],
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
          label: "Project scope",
          items: ["scope/purpose", "scope/shared-platform", "scope/system", "scope/first-release"],
        },
        "glossary",
      ],
    }),
  ],
});
