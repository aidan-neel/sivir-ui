<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { fade } from 'svelte/transition';
    import { getCanvasContext } from './context.svelte';
    import { buildLinePath } from './engine/curve';
    import type { ChartLineProps } from './types';

    let { series, class: className, ...rest }: ChartLineProps = $props();

    const canvas = getCanvasContext();
    const lines = $derived.by(() => {
        const entries = canvas.curves('line', series);

        if (series == null) {
            entries.push(...canvas.curves('area'));
        }

        return entries.map((entry) => {
            return {
                ...entry,
                ...buildLinePath(canvas.xPositions.positions, entry.tops, entry.curve)
            };
        });
    });
</script>

{#key canvas.fadeKey}
    <svg
        data-ui="chart-line"
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-20 size-full min-h-0 min-w-0 overflow-visible forced-color-adjust-none [print-color-adjust:exact]')}
        transition:fade={{ duration: canvas.reduced ? 0 : 120 }}
        {...rest}
    >
        {#each lines as entry (entry.key)}
            <path
                data-series={entry.key}
                d={entry.path}
                stroke={entry.color}
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-dasharray={entry.dashed ? '4 4' : undefined}
                vector-effect="non-scaling-stroke"
                fill="none"
                class="transition-opacity duration-(--motion-duration-hover) motion-reduce:transition-none"
                class:opacity-30={canvas.chart.isDimmed(entry.key)}
            />
        {/each}
    </svg>
    {#each lines as entry (entry.key)}
        {#each entry.lonePoints as point (point.index)}
            <span
                aria-hidden="true"
                data-series={entry.key}
                class="pointer-events-none absolute col-start-2 row-start-1 z-20 size-1.5 -translate-1/2 rounded-full forced-color-adjust-none transition-opacity duration-(--motion-duration-hover) [print-color-adjust:exact] motion-reduce:transition-none"
                class:opacity-30={canvas.chart.isDimmed(entry.key)}
                style:background-color={entry.colors[point.index]}
                style:left={`${point.x / 10}%`}
                style:top={`${point.y / 10}%`}
            ></span>
        {/each}
    {/each}
{/key}
