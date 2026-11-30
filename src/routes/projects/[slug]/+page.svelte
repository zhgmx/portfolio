<script lang="ts">
	import Entry from '#lib/Entry.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Entry entry={data.entry} />
