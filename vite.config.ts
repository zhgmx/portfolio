import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { site } from './src/lib/seo.ts';

export default defineConfig({
	optimizeDeps: {
		noDiscovery: true
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			prerender: { origin: site.url },
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
});
