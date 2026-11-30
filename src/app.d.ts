/// <reference types="@cloudflare/workers-types" />

import type { PageSeo } from '$lib/seo';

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
		interface Platform {
			env: { RESUME: R2Bucket };
		}
	}
}

export {};
