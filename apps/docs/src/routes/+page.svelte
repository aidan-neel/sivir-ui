<script lang="ts">
    import ComponentIndex from '#lib/components/home/component-index.svelte';
    import HomeNav from '#lib/components/home/home-nav.svelte';
    import { components } from '#lib/components.js';

    import type { PageData } from './$types';

    const { data }: { data: PageData } = $props();

    const description = `${components.length} Svelte components for apps and AI interfaces.`;
</script>

<svelte:head>
    <title>Sivir UI · Themed Svelte components</title>
    <meta name="description" content={description} />
</svelte:head>

<div class="flex h-svh flex-col overflow-hidden bg-background">
    <HomeNav starCount={data.starCount ?? null} />
    <h1 class="sr-only">Sivir UI: {description}</h1>
    <ComponentIndex />
</div>
