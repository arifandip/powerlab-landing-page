// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://powerlab.id",
	integrations: [
		mdx(),
		sitemap({
			// English at /, Bahasa Indonesia under /id/
			i18n: { defaultLocale: "en", locales: { en: "en", id: "id-ID" } },
		}),
	],
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
