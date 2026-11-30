<script lang="ts">
    import ArrowRight from '@lucide/svelte/icons/arrow-right';
    import { Button } from '@sivir-ui/svelte/components/button';
    import HomeNav from '#lib/components/home/home-nav.svelte';
    import HomeStage from '#lib/components/home/home-stage.svelte';
    import { components } from '#lib/components.js';
    import { resolve } from '$app/paths';

    import type { PageData } from './$types';

    const { data }: { data: PageData } = $props();

    const description = `${components.length} Svelte components for apps and AI interfaces.`;
</script>

<svelte:head>
    <title>Sivir UI · Themed Svelte components</title>
    <meta name="description" content={description} />
</svelte:head>

<div class="flex h-dvh flex-col overflow-hidden bg-background">
    <HomeNav starCount={data.starCount ?? null} />

    <section
        aria-labelledby="home-title"
        class="mx-auto flex w-full max-w-[70rem] shrink-0 flex-col gap-4 px-6 pt-6 pb-2.5 sm:px-8 sm:pt-8 sm:pb-3.5 min-[52rem]:flex-row min-[52rem]:items-end min-[52rem]:justify-between min-[52rem]:gap-6"
    >
        <div class="min-w-0">
            <h1
                id="home-title"
                class="m-0 [font-size:clamp(0.9375rem,4.7vw,1.5rem)] [font-weight:600] leading-[1.2] tracking-[-0.025em] text-foreground"
            >
                Theme it once. Every component follows.
            </h1>
            <p class="m-0 mt-1 text-label text-foreground-muted">{description}</p>
        </div>
        <div class="flex shrink-0 items-center gap-2">
            <Button href={resolve('/docs/components')} size="sm" class="group">
                Browse components
                <ArrowRight
                    aria-hidden="true"
                    class="size-3.5 transition-[translate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
            </Button>
            <Button href={resolve('/docs/skill')} variant="ghost" size="sm">For AI agents</Button>
        </div>
    </section>

    <HomeStage class="flex-1" />
</div>
