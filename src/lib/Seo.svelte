<script lang="ts">
	import { page } from '$app/state';
	import { absoluteUrl, homepageSchema, jsonLdScript, person, site } from './seo';
	import type { PageSeo } from './seo';

	let { metadata }: { metadata: PageSeo } = $props();
	const shareTitle = $derived(metadata.title ?? site.name);
	const title = $derived(metadata.title ? `${metadata.title} | ${site.name}` : site.name);
	const canonical = $derived(absoluteUrl(page.url.pathname));
	const image = $derived(absoluteUrl(metadata.socialImage ?? site.socialImage));
	const imageAlt = $derived(
		metadata.socialImage ? `${shareTitle} preview` : `${site.name}'s portfolio`
	);

	const structuredData = $derived.by(() => {
		if (page.url.pathname === '/') return homepageSchema;
		if (!metadata.article) return;
		return {
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: shareTitle,
			description: metadata.description,
			url: canonical,
			mainEntityOfPage: canonical,
			inLanguage: site.language,
			author: person,
			image: metadata.article.image ? absoluteUrl(metadata.article.image) : undefined,
			datePublished: metadata.article.date
		};
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={metadata.description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:title" content={shareTitle} />
	<meta property="og:description" content={metadata.description} />
	<meta property="og:type" content={metadata.article ? 'article' : 'website'} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={site.language.replace('-', '_')} />
	<meta property="og:image" content={image} />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={shareTitle} />
	<meta name="twitter:description" content={metadata.description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
	{#if structuredData}
		{@html jsonLdScript(structuredData)}
	{/if}
</svelte:head>
