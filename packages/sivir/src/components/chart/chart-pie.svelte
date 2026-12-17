<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { fade } from 'svelte/transition';
    import { getCanvasContext } from './context.svelte';
    import type { ChartPieProps } from './types';

    let { series, inner = 0, children, class: className, ...rest }: ChartPieProps = $props();

    const canvas = getCanvasContext();
    const { chart } = canvas;
    const ratio = $derived(Math.min(0.95, Math.max(0, inner)));
    const entry = $derived(canvas.marks('pie', series)[0]);
    const slices = $derived(
        canvas.slices(series, ratio).filter((slice) => {
            return slice.path;
        })
    );

    $effect(() => {
        canvas.pieInner = ratio;
        canvas.pieKey = series;
    });
</script>

<div
    data-ui="chart-pie"
    aria-hidden="true"
    class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-10 grid min-h-0 min-w-0 place-items-center')}
    {...rest}
>
    {#key canvas.fadeKey}
        <svg
            class="absolute inset-0 size-full forced-color-adjust-none [print-color-adjust:exact]"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="xMidYMid meet"
            transition:fade={{ duration: canvas.reduced ? 0 : 120 }}
        >
            {#each slices as slice}
                {@const key = chart.pieSliceKey(slice.index)}
                {@const active = chart.effectiveIndex === slice.index}
                <path
                    data-index={slice.index}
                    data-active={active}
                    d={slice.path}
                    fill={entry.colors[slice.index]}
                    class={cn(chart.isDimmed(key) && 'opacity-30', chart.hoveredLegendKey == null && chart.effectiveIndex != null && !active && 'opacity-40', 'origin-center transition-[scale,opacity] duration-(--motion-duration-hover) ease-out data-[active=true]:scale-104 motion-reduce:transition-none')}
                />
            {/each}
        </svg>
    {/key}
    {#if children}
        <div class="pointer-events-none relative grid place-items-center text-center">
            {@render children()}
        </div>
    {/if}
</div>
