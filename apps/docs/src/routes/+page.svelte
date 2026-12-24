<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import ComponentIndex from '#lib/components/home/component-index.svelte';
    import HomeNav from '#lib/components/home/home-nav.svelte';
    import NextSteps from '#lib/components/home/next-steps.svelte';
    import SiteFooter from '#lib/components/home/site-footer.svelte';
    import SourceOwnership from '#lib/components/home/source-ownership.svelte';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { components } from '#lib/components.js';
    import { resolve } from '$app/paths';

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
        <div
            class="flex flex-col gap-6 pt-8 pb-10 sm:pt-11 sm:pb-[60px] lg:flex-row lg:items-start lg:justify-between"
        >
            <h1
                class="m-0 max-w-[620px] text-[20px] leading-[1.5] [font-weight:400] tracking-[-0.01em] text-foreground"
            >
                Sivir UI is a set of {description} Take one, or take them all.
            </h1>
            <div class="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
                <InstallCommand
                    command="bunx @sivir-ui/svelte init"
                    source="home"
                    class="h-[40px] bg-secondary sm:w-[300px]"
                />
                <Button href={resolve('/docs/installation')} size="lg" class="h-[40px]">
                    Get started
                </Button>
            </div>
        </div>

        <ComponentIndex />

        <div class="pt-24 sm:pt-[136px]">
            <SourceOwnership />
        </div>
        <div class="pt-20 pb-14 sm:pt-[104px] sm:pb-[88px]">
            <NextSteps />
        </div>
    </div>

    <SiteFooter class={frameClass} />
</div>
