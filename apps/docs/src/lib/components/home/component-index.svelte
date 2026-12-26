<script lang="ts">
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
    import type { ComponentSlug } from '#lib/component-anatomy.js';
    import { components, sanitizeComponent } from '#lib/components.js';
    import { resolve } from '$app/paths';
    import IndexPreview from './index-preview.svelte';
    import { loadIndexPreview } from './index-previews';
    import InlineComponent, { isInlineSlug } from './inline-component.svelte';

    function preload(slug: ComponentSlug) {
        void loadIndexPreview(slug);
    }
</script>

<ul
    class="m-0 flex min-h-0 flex-1 list-none flex-wrap content-between gap-x-[0.8em] gap-y-[0.2em] overflow-x-hidden overflow-y-auto px-4 pt-2 pb-5 [--index-scale:0.0295] [font-size:max(1rem,calc((0.385*100vw+0.65*(100svh-5.75rem))*var(--index-scale)))] sm:[--index-scale:0.035] lg:[--index-scale:0.0425] sm:px-6 sm:pt-3 sm:pb-6"
>
    {#each components as slug (slug)}
        <li
            onpointerenter={() => {
                preload(slug);
            }}
            onfocusin={() => {
                preload(slug);
            }}
            class="flex max-w-full items-center gap-[0.34em]"
        >
            <HoverCard.Root openDelay={150} closeDelay={100}>
                <HoverCard.Trigger
                    href={resolve(`/docs/components/${slug}` as '/docs/components/accordion')}
                    class="rounded-[var(--radius-md)] text-[1em] leading-[1.15] [font-weight:500] tracking-[-0.035em] whitespace-nowrap text-foreground no-underline outline-none transition-colors [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] hover:text-primary focus-visible:text-primary focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none"
                >
                    {sanitizeComponent(slug)}
                </HoverCard.Trigger>
                <HoverCard.Content side="bottom" align="start" class="w-[424px] [--radius-xl:20px]">
                    <HoverCard.Title class="sr-only"
                        >{sanitizeComponent(slug)}
                        preview</HoverCard.Title
                    >
                    <IndexPreview {slug} />
                </HoverCard.Content>
            </HoverCard.Root>
            {#if isInlineSlug(slug)}
                <span
                    class="flex shrink-0 items-center text-base leading-none min-[1800px]:[zoom:1.3] min-[2400px]:[zoom:1.6]"
                >
                    <InlineComponent {slug} />
                </span>
            {/if}
        </li>
    {/each}
</ul>
