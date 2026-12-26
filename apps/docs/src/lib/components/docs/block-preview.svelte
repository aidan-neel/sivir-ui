<script lang="ts">
    import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { Block } from '#lib/blocks.js';
    import { resolve } from '$app/paths';
    import PropSegmented from './prop-segmented.svelte';

    type Width = 'desktop' | 'mobile';

    let { block }: { block: Block } = $props();

    const widths: { value: Width; label: string }[] = [
        { value: 'desktop', label: 'Desktop' },
        { value: 'mobile', label: 'Mobile' }
    ];

    let width = $state<Width>('desktop');
    let run = $state(0);

    const src = $derived(resolve('/blocks/[block]', { block: block.slug }));
</script>

<div class="flex flex-col gap-2">
    <div class="flex items-center justify-between gap-2">
        <PropSegmented
            label="Preview width"
            options={widths}
            bind:value={width}
            class="max-md:hidden"
        />
        <div class="flex items-center gap-1 max-md:-ml-2">
            <Button
                variant="ghost"
                size="sm"
                onclick={() => {
                    run += 1;
                }}
            >
                Restart
            </Button>
            <Button variant="ghost" size="sm" href={src} target="_blank">
                Open in new tab
                <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
        </div>
    </div>

    <div
        class="flex h-[44rem] justify-center overflow-hidden rounded-[var(--radius-xl)] border-[length:var(--border-size)] border-border bg-secondary/50"
    >
        {#key run}
            <iframe
                {src}
                title={`${block.title} block preview`}
                loading="lazy"
                class={cn('block h-full w-full border-0 bg-background', width === 'mobile' && 'md:w-[390px]')}
            ></iframe>
        {/key}
    </div>
</div>
