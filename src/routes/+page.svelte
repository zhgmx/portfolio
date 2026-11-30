<script lang="ts">
	import IconBriefcaseRegular from 'phosphor-icons-svelte/IconBriefcaseRegular.svelte';
	import IconGithubLogoRegular from 'phosphor-icons-svelte/IconGithubLogoRegular.svelte';
	import IconLinkedinLogoRegular from 'phosphor-icons-svelte/IconLinkedinLogoRegular.svelte';
	import IconReadCvLogoRegular from 'phosphor-icons-svelte/IconReadCvLogoRegular.svelte';
	import CopyEmail from '#lib/CopyEmail.svelte';
	import InlineLink from '#lib/InlineLink.svelte';
	import ProjectThumb from '#lib/ProjectThumb.svelte';
	import SoundToggle from '#lib/SoundToggle.svelte';
	import ThemeToggle from '#lib/ThemeToggle.svelte';
	import Tooltip from '#lib/Tooltip.svelte';
	import { site } from '#lib/seo.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const resume = new URL('/resume.pdf', site.url);

	const socials = [
		{ label: 'GitHub', href: site.profiles.github, icon: IconGithubLogoRegular },
		{
			label: 'LinkedIn',
			href: site.profiles.linkedin,
			icon: IconLinkedinLogoRegular
		}
	];

	const experience = [
		{
			role: 'Project Student Assistant',
			company: 'Stony Brook University',
			companyHref: 'https://www.stonybrook.edu/',
			logo: 'stony-brook.png',
			location: 'Stony Brook, NY',
			dates: 'Oct 2026 – Present',
			details: [
				'Launched a Technolutions Slate portal for incoming students to access orientation, register for events, and find schedules and forms.',
				'Built a TypeScript CLI to audit 500+ pages after a site migration and shared reports on broken links and other issues with the affected departments.',
				'Build student-facing websites in Modern Campus CMS with Enrollment Management and departments across the university.'
			]
		},
		{
			role: 'Software Development Intern',
			company: 'Virtuos Games',
			companyHref: 'https://www.virtuosgames.com/',
			logo: 'virtuos.png',
			location: 'Shanghai, China',
			dates: 'Jul – Aug 2026',
			details: [
				'Built a full-stack app with Next.js and SQL Server for the ERP department to manage business requirements.',
				'Wrote automated tests and used code-quality checks and LLM-assisted reviews to find issues.'
			]
		},
		{
			role: 'Software Developer',
			company: 'Freelance',
			location: 'New York, NY',
			dates: 'Jan 2025 – May 2026',
			details: [
				'Built backend services that tracked game statistics for 6M+ players and handled 100M+ lifetime requests.',
				'Launched and maintained a website for an education research and evaluation consultancy serving 30+ partner organizations.'
			]
		}
	];
</script>

<div class="shell">
	<main>
		<section class="hero">
			<div class="hero-top">
				<div class="identity">
					<img class="avatar" src="/favicon.svg" alt="" width="64" height="64" />
					<h1>{site.name}</h1>
				</div>
				<div class="top-links">
					<a
						class="link icon-link"
						href={resume.pathname}
						aria-label="Resume"
						target="_blank"
						rel="noreferrer"
						data-sveltekit-reload
						data-sveltekit-preload-data="off"
						data-cuelume-press="press"
						data-cuelume-release="release"
					>
						<IconReadCvLogoRegular />
						<Tooltip>
							<span class="tip-row">
								<IconReadCvLogoRegular class="tip-favicon" />
								<span class="tip-host">{resume.hostname}</span>
								<svg class="tip-arrow" viewBox="0 0 16 16">
									<path d="M4 12 12 4M6 4h6v6" />
								</svg>
							</span>
							<span class="tip-path">{resume.pathname}</span>
						</Tooltip>
					</a>
					{#each socials as link}
						{@const Icon = link.icon}
						<InlineLink class="icon-link" href={link.href} ariaLabel={link.label}>
							<Icon />
						</InlineLink>
					{/each}
					<CopyEmail />
					<ThemeToggle />
					<SoundToggle />
				</div>
			</div>
		</section>

		<section class="section about">
			<h2>About</h2>
			<p>
				你好! I'm Max, an undergraduate at
				<InlineLink href="https://www.stonybrook.edu/" label="Stony Brook University" />
				pursuing a degree in computer science. I work with the
				<InlineLink href="https://www.stonybrook.edu/erm/" label="Enrollment Management" />
				team, where I build websites and manage web content.
			</p>
			<p>
				Before that, I did a lot of freelance work, mostly with gaming communities and startups. In
				the summer of 2026, I interned at
				<InlineLink href="https://www.virtuosgames.com/" label="Virtuos Games" />
				in Shanghai. I'm always open to new opportunities, so feel free to reach out!
			</p>
		</section>

		<section class="section">
			<h2>Experience</h2>
			<div class="jobs">
				{#each experience as job}
					<div class="job">
						<div class="job-logo" aria-hidden="true">
							{#if job.logo}
								<span class="job-mark" style:--job-mark={`url('/experience/${job.logo}')`}></span>
							{:else}
								<IconBriefcaseRegular />
							{/if}
						</div>
						<div>
							<h3 class="job-role">{job.role}</h3>
							{#if job.companyHref}
								<InlineLink href={job.companyHref} label={job.company} />
							{:else}
								{job.company}
							{/if}
						</div>
						<div class="job-meta">
							<span>{job.dates}</span>
							<span>{job.location}</span>
						</div>
						<ul class="job-details" role="list">
							{#each job.details as detail}
								<li>{detail}</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</section>

		<section class="section">
			<h2>Projects</h2>
			<div class="items">
				{#each data.projects as project}
					<a
						class="project"
						href={`/projects/${project.slug}`}
						data-cuelume-press="press"
						data-cuelume-release="release"
					>
						<ProjectThumb src={project.image} />
						<span class="project-main">
							<span class="project-title">{project.title}</span>
							<span class="project-description">{project.description}</span>
						</span>
					</a>
				{/each}
			</div>
		</section>

		{#if data.writing.length}
			<section class="section">
				<h2>Writing</h2>
				<div class="items">
					{#each data.writing as post}
						<a
							class="item"
							href={`/writing/${post.slug}`}
							data-cuelume-press="press"
							data-cuelume-release="release"
						>
							<span class="item-title">{post.title}</span>
							<span class="item-description">{post.description}</span>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<section class="section">
			<h2>Contact</h2>
			<p>
				You can contact me at
				<CopyEmail label="mx@zhgmx.com" /> or on <InlineLink href={site.profiles.linkedin}>
					LinkedIn
				</InlineLink>.
			</p>
			<p class="subtext">
				Please read this before messaging:
				<InlineLink href="https://nohello.net/" label="nohello.net" />
			</p>
		</section>
	</main>
</div>

<style>
	.shell {
		max-width: 40rem;
		margin: 0 auto;
		padding: 0 1.5rem;
	}

	.hero {
		padding: 3.5rem 0 2.25rem;
	}

	.hero-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.identity {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-shrink: 0;
	}

	.avatar {
		display: block;
		width: 4rem;
		height: 4rem;
		object-fit: contain;
	}

	h1 {
		font-weight: 600;
		line-height: 1.25;
		margin: 0;
	}

	.top-links {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		flex-wrap: wrap;
		gap: 0.25rem;
	}

	:global(.link.icon-link) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: 999px;
		color: var(--muted);
		text-decoration: none;
		transition:
			color 150ms var(--ease-out),
			background-color 150ms var(--ease-out),
			transform 120ms var(--ease-out);
	}

	:global(.link.icon-link:active) {
		transform: scale(0.96);
	}

	:global(.link.icon-link) :global(svg) {
		width: 1.125em;
		height: 1.125em;
	}

	.section {
		padding: 2.25rem 0;
	}

	h2 {
		font-weight: 600;
		margin: 0 0 1.25rem;
	}

	.section p {
		margin: 0 0 0.875rem;
	}

	.section p:last-child {
		margin-bottom: 0;
	}

	.about p {
		color: var(--muted);
	}

	.about :global(.link) {
		color: var(--ink);
	}

	.subtext {
		color: var(--muted);
	}

	.jobs {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.job {
		--job-columns: 2.5rem minmax(0, 1fr);
		--job-column-gap: 0.75rem;

		display: grid;
		grid-template-columns: var(--job-columns) auto;
		column-gap: var(--job-column-gap);
		align-items: start;
	}

	.job-logo {
		display: grid;
		align-self: center;
		place-items: center;
		aspect-ratio: 1;
		border: 1px solid var(--hairline);
		border-radius: 0.5rem;
		background: var(--soft);
	}

	.job-mark {
		width: 1.875rem;
		height: 1.875rem;
		background: currentColor;
		mask: var(--job-mark) center / contain no-repeat;
	}

	.job-logo :global(svg) {
		width: 1.25rem;
		height: 1.25rem;
	}

	.job-role {
		font-weight: 600;
	}

	.job-meta {
		display: flex;
		flex-direction: column;
		color: var(--muted);
		text-align: right;
	}

	.job-details {
		grid-column: 1 / -1;
		list-style: none;
		margin: 0.625rem 0 0;
		padding: 0;
		color: var(--muted);
	}

	.job-details li {
		display: grid;
		grid-template-columns: var(--job-columns);
		column-gap: var(--job-column-gap);
	}

	.job-details li::before {
		content: '';
		justify-self: center;
		width: 0.25rem;
		height: 0.25rem;
		margin-block-start: calc(0.5lh - 0.125rem);
		border-radius: 50%;
		background: currentColor;
	}

	.job-details li + li {
		margin-top: 0.25rem;
	}

	.items {
		display: flex;
		flex-direction: column;
	}

	.item {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 0.875rem 0;
		transition: transform 120ms var(--ease-out);
	}

	.item + .item {
		border-top: 1px solid var(--hairline);
	}

	.item-title,
	.project-title {
		font-weight: 600;
		transition: color 150ms var(--ease-out);
	}

	.item-description,
	.project-description {
		color: var(--muted);
	}

	.item:active {
		transform: scale(0.98);
	}

	.project {
		display: grid;
		grid-template-columns: 9rem minmax(0, 1fr);
		gap: 0 1.25rem;
		align-items: center;
		padding: 0.75rem 0;
		transition: transform 120ms var(--ease-out);
	}

	.project + .project {
		border-top: 1px solid var(--hairline);
	}

	.project-main {
		overflow-wrap: anywhere;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.project:active {
		transform: scale(0.98);
	}

	@media (hover: hover) and (pointer: fine) {
		:global(.link.icon-link:hover) {
			color: var(--ink);
			background: var(--soft);
		}

		.about :global(.link:hover) {
			color: var(--muted);
		}

		.item:hover .item-title,
		.project:hover .project-title {
			color: var(--muted);
		}

		:global(.project:hover .project-thumb img) {
			transform: scale(1.03);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.item,
		.item-title,
		.project,
		.project-title,
		:global(.link.icon-link) {
			transition: none;
		}
	}

	@media (max-width: 30rem) {
		.hero-top {
			align-items: flex-start;
			flex-direction: column;
		}

		.top-links {
			justify-content: flex-start;
		}

		.job {
			grid-template-columns: var(--job-columns);
		}

		.job-meta {
			grid-column: 2;
			flex-flow: row wrap;
			column-gap: 0.75rem;
			text-align: left;
		}

		.project {
			grid-template-columns: 1fr;
			grid-template-rows: auto;
			gap: 0.75rem 0;
		}
	}
</style>
