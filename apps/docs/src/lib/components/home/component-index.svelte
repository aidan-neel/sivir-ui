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
    class="m-0 flex list-none flex-wrap gap-x-[22px] gap-y-[14px] p-0 sm:gap-x-[34px] sm:gap-y-[22px]"
>
    {#each components as slug (slug)}
        <li
            onpointerenter={() => {
                preload(slug);
            }}
            onfocusin={() => {
                preload(slug);
            }}
            class="flex h-[40px] max-w-full items-center gap-[12px] sm:h-[44px] sm:gap-[14px]"
        >
            <HoverCard.Root openDelay={150} closeDelay={100}>
                <HoverCard.Trigger
                    href={resolve(`/docs/components/${slug}` as '/docs/components/accordion')}
                    class="rounded-[var(--radius-md)] text-[28px] leading-[40px] [font-weight:500] tracking-[-0.035em] whitespace-nowrap text-foreground no-underline outline-none transition-colors [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] hover:text-primary focus-visible:text-primary focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none sm:text-[38px] sm:leading-[44px]"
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
                <InlineComponent {slug} />
            {/if}
        </li>
    {/each}
</ul>
