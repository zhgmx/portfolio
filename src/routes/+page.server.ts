import { getProjects, getWriting } from '#lib/server/content.ts';
import { site } from '#lib/seo.ts';
import type { Entry } from '#lib/content.ts';
import type { PageServerLoad } from './$types';

function summary({ slug, title, description, image }: Entry) {
	return { slug, title, description, image };
}

export const load: PageServerLoad = () => {
	return {
		seo: {
			description: `I'm ${site.name}, an undergraduate at Stony Brook University. I build web apps, developer tools, and Linux software.`
		},
		projects: getProjects().map(summary),
		writing: getWriting().map(summary)
	};
};
