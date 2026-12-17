<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { fade } from 'svelte/transition';
    import { getCanvasContext } from './context.svelte';
    import { buildAreaPath } from './engine/curve';
    import type { ChartAreaProps } from './types';

    let { series, class: className, ...rest }: ChartAreaProps = $props();

    const canvas = getCanvasContext();
    const areas = $derived(canvas.curves('area', series));
</script>

{#key canvas.fadeKey}
    <svg
        data-ui="chart-area"
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-10 size-full min-h-0 min-w-0 forced-color-adjust-none [print-color-adjust:exact]')}
        transition:fade={{ duration: canvas.reduced ? 0 : 120 }}
        {...rest}
    >
        {#each areas as entry (entry.key)}
            <path
                data-series={entry.key}
                d={buildAreaPath(canvas.xPositions.positions, entry.tops, entry.bases, entry.curve)}
                fill={entry.color}
                fill-opacity={entry.stack ? 0.24 : 0.12}
                class="transition-opacity duration-(--motion-duration-hover) motion-reduce:transition-none"
                class:opacity-30={canvas.chart.isDimmed(entry.key)}
            />
        {/each}
    </svg>
{/key}
