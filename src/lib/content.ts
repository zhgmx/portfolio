import type { Technology } from './tech';

export interface Entry {
	slug: string;
	title: string;
	date?: string;
	year?: string;
	url?: string;
	source?: string;
	image?: string;
	socialImage?: string;
	order?: number;
	tech?: Technology[];
	description: string;
	body: string;
	draft: boolean;
}
