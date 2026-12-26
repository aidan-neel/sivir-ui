<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComponentSlug } from '#lib/component-anatomy.js';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { loadIndexPreview } from './index-previews';

    let {
        slug,
        source = 'home',
        copyTabindex = -1
    }: {
        slug: ComponentSlug;
        source?: 'home' | 'docs';
        copyTabindex?: number;
    } = $props();

    /** Examples built for a wider column, laid out at that width and scaled down. */
    const NATURAL_WIDTHS: Partial<Record<ComponentSlug, number>> = {
        'file-diff': 460,
        sidebar: 620
    };

    let stageWidth = $state(0);
    let stageHeight = $state(0);
    let content = $state<HTMLDivElement>();
    let contentWidth = $state(0);
    let contentHeight = $state(0);

    const naturalWidth = $derived(NATURAL_WIDTHS[slug]);
    const scale = $derived(contentWidth > stageWidth ? stageWidth / contentWidth : 1);
    const overflows = $derived(contentHeight * scale > stageHeight);

    $effect(() => {
        if (!content) {
            return;
        }

        const element = content;
        const observer = new ResizeObserver(() => {
            contentWidth = element.scrollWidth;
            contentHeight = element.offsetHeight;
        });
        observer.observe(element);

        for (const child of element.children) {
            observer.observe(child);
        }

        return () => {
            observer.disconnect();
        };
    });
</script>

<div inert aria-hidden="true" class="h-[208px] overflow-hidden rounded-[7px] bg-background p-4">
    <div
        bind:clientWidth={stageWidth}
        bind:clientHeight={stageHeight}
        class={cn(
            'flex size-full justify-center',
            overflows ? 'items-start mask-b-from-70%' : 'items-center'
        )}
    >
        {#await loadIndexPreview(slug) then preview}
            {#if preview}
                {@const Preview = preview.component}
                <div
                    bind:this={content}
                    class={cn(
                        'flex shrink-0 flex-col items-center transition-opacity [transition-duration:var(--motion-duration-panel)] starting:opacity-0 motion-reduce:transition-none',
                        overflows ? 'origin-top' : 'origin-center'
                    )}
                    style:width={naturalWidth ? `${naturalWidth}px` : '100%'}
                    style:scale={scale}
                >
                    <Preview {...preview.props} />
                </div>
            {/if}
        {/await}
    </div>
</div>
<InstallCommand
    command={`bunx @sivir-ui/svelte add ${slug}`}
    {source}
    {copyTabindex}
    class={cn('mt-1.5 rounded-[7px] ps-2', source === 'docs' && '[&_code]:text-[12px]')}
/>
