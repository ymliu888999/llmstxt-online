import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://llmstxt.online",
  output: "server",
  devToolbar: {
    enabled: false
  },
  adapter: cloudflare({
    imageService: "compile"
  }),
  session: {
    driver: "memory"
  },
  integrations: [
    tailwind({
      applyBaseStyles: false
    })
  ]
});
