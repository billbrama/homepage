// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
	site: 'https://lukefrom.com',
	integrations: [sitemap()],
	// No images on the site, so no need for sharp
	image: { service: passthroughImageService() },
	// Plain <pre><code> blocks, no inline highlighting styles
	markdown: { syntaxHighlight: false },
});
