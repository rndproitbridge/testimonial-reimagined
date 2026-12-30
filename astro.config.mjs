import { defineConfig } from "astro/config";
import node from "@astrojs/node";

// Set SITE_URL and, when the page sits under a path such as /success-stories, BASE_PATH before building.
export default defineConfig({
  site: process.env.SITE_URL || "https://www.proitbridge.com",
  base: process.env.BASE_PATH || "/",
  output: "static",
  adapter: node({ mode: "standalone" }),
  compressHTML: false,
  devToolbar: { enabled: false },
  // Bundle dependencies into dist, so the server needs only Node and the dist folder.
  vite: { ssr: { noExternal: true } },
});
