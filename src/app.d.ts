import type { PageSeo } from '#lib/seo.ts';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			seo?: PageSeo;
		}
		interface PageState {
			returnToHome?: boolean;
		}
	}
}

export {};
