<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { fade } from 'svelte/transition';
    import { getCanvasContext } from './context.svelte';
    import type { ChartBarProps } from './types';

    let { series, class: className, ...rest }: ChartBarProps = $props();

    const canvas = getCanvasContext();
    const bars = $derived(
        canvas.marks('bar', series).map((entry) => {
            const segments = canvas.displayStacks.byKey.get(entry.key) ?? [];
            const indices = segments.flatMap((segment, index) => {
                return segment.value ? [index] : [];
            });

            return { entry, segments, indices };
        })
    );
    const groups = $derived(canvas.barGroups.count);
    const slot = $derived((canvas.xPositions.bandWidth * 80) / groups);
    const barGap = $derived(groups > 1 ? `min(2px, ${slot * 0.2}%)` : '0px');
    const thickness = $derived(`min(24px, ${slot}% - ${barGap})`);

    function position(index: number, group: number) {
        const center = canvas.xPositions.positions[index] * 100;
        const offset = group - (groups - 1) / 2;

        return `calc(${center}% + ${offset} * (${thickness} + ${barGap}) - ${thickness} / 2)`;
    }

    function corners(positive: boolean, negative: boolean) {
        if (positive) {
            return canvas.horizontal
                ? 'rounded-r-[calc(var(--radius-sm)*2/3)]'
                : 'rounded-t-[calc(var(--radius-sm)*2/3)]';
        }

        if (negative) {
            return canvas.horizontal
                ? 'rounded-l-[calc(var(--radius-sm)*2/3)]'
                : 'rounded-b-[calc(var(--radius-sm)*2/3)]';
        }
    }
</script>

{#key canvas.fadeKey}
    <div
        data-ui="chart-bar"
        aria-hidden="true"
        class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-10 overflow-clip')}
        transition:fade={{ duration: canvas.reduced ? 0 : 120 }}
        {...rest}
    >
        {#each bars as { entry, segments, indices } (entry.key)}
            {@const group = canvas.barGroups.indices.get(entry.key) ?? 0}
            {#each indices as index (index)}
                {@const segment = segments[index]}
                {@const base = canvas.fraction(segment.base)}
                {@const top = canvas.fraction(segment.top)}
                {@const at = position(index, group)}
                {@const gap = segment.base !== 0 ? 1 : 0}
                {@const origin = `calc(${Math.min(base, top) * 100}% + ${top > base ? gap : 0}px)`}
                {@const length = `max(0px, ${Math.abs(top - base) * 100}% - ${gap}px)`}
                <div
                    data-series={entry.key}
                    data-index={index}
                    class={cn(corners(segment.isOuterTop, segment.isOuterBottom), canvas.chart.isDimmed(entry.key) && 'opacity-30', 'absolute forced-color-adjust-none transition-opacity duration-(--motion-duration-hover) [print-color-adjust:exact] motion-reduce:transition-none')}
                    style:background-color={entry.colors[index]}
                    style:left={canvas.horizontal ? origin : at}
                    style:top={canvas.horizontal ? at : undefined}
                    style:bottom={canvas.horizontal ? undefined : origin}
                    style:width={canvas.horizontal ? length : thickness}
                    style:height={canvas.horizontal ? thickness : length}
                ></div>
            {/each}
        {/each}
    </div>
{/key}
