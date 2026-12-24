<script lang="ts">
    import ComponentIndex from '#lib/components/home/component-index.svelte';
    import HomeNav from '#lib/components/home/home-nav.svelte';
    import NextSteps from '#lib/components/home/next-steps.svelte';
    import SiteFooter from '#lib/components/home/site-footer.svelte';
    import SourceOwnership from '#lib/components/home/source-ownership.svelte';
    import { components } from '#lib/components.js';

    import type { PageData } from './$types';

    const { data }: { data: PageData } = $props();

    const description = `${components.length} Svelte components for apps and AI interfaces.`;
    const frameClass = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10';
</script>

<svelte:head>
    <title>Sivir UI · Themed Svelte components</title>
    <meta name="description" content={description} />
</svelte:head>

<div class="bg-background">
    <HomeNav starCount={data.starCount ?? null} class={frameClass} />

    <div class={frameClass}>
        <h1 class="sr-only">Sivir UI: {description}</h1>

        <div class="pt-6 sm:pt-9">
            <ComponentIndex />
        </div>

        <div class="pt-24 sm:pt-[136px]">
            <SourceOwnership />
        </div>
        <div class="pt-20 pb-14 sm:pt-[104px] sm:pb-[88px]">
            <NextSteps />
        </div>
    </div>

    <SiteFooter class={frameClass} />
</div>
