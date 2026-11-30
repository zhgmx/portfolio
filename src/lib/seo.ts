export const site = {
	name: 'Max Zhang',
	url: 'https://zhgmx.com',
	language: 'en-US',
	socialImage: '/og/home.png',
	profiles: {
		github: 'https://github.com/zhgmx',
		linkedin: 'https://www.linkedin.com/in/zhgmx'
	}
};

export interface PageSeo {
	title?: string;
	description: string;
	socialImage?: string;
	article?: { date?: string; image?: string };
}

export function absoluteUrl(path: string): string {
	return new URL(path, site.url).toString();
}

export const person = {
	'@type': 'Person',
	'@id': absoluteUrl('/#person'),
	image: absoluteUrl('/icon-512.png'),
	name: site.name,
	url: absoluteUrl('/'),
	jobTitle: 'Undergraduate Student',
	affiliation: {
		'@type': 'CollegeOrUniversity',
		name: 'Stony Brook University'
	},
	sameAs: Object.values(site.profiles)
};

export const homepageSchema = {
	'@context': 'https://schema.org',
	'@graph': [
		person,
		{
			'@type': 'WebSite',
			'@id': absoluteUrl('/#website'),
			name: site.name,
			url: absoluteUrl('/'),
			inLanguage: site.language,
			publisher: { '@id': person['@id'] }
		}
	]
};

export function jsonLdScript(value: unknown): string {
	const json = JSON.stringify(value).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}</script>`;
}
