<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import { formatXValue } from './engine/format';
    import { planXLabels } from './engine/labels';
    import type { ChartXAxisProps } from './types';

    let { ticks, format, class: className, ...rest }: ChartXAxisProps = $props();

    const canvas = getCanvasContext();
    const { chart } = canvas;
    const labels = $derived(
        format
            ? chart.xValues.map((value, index) => {
                  return formatXValue(value, index, format, chart.locale);
              })
            : chart.xLabels
    );
    const positions = $derived(canvas.xPositions.positions);
    const plan = $derived(
        planXLabels({
            positions,
            labels,
            requestedTicks: ticks,
            kind:
                chart.xValues[0] instanceof Date
                    ? 'date'
                    : typeof chart.xValues[0] === 'number'
                      ? 'number'
                      : 'category'
        })
    );
</script>

{#snippet tick(index: number, visibility: string)}
    {@const clampEnds = canvas.xMode === 'point' && labels.length > 1}
    {@const first = clampEnds && index === 0}
    {@const last = clampEnds && index === labels.length - 1}
    <span
        class={cn(visibility, first && 'left-0', last && 'right-0', !first && !last && '-translate-x-1/2', plan.truncateAll && 'max-w-12', 'absolute bottom-0 max-w-1/2')}
        style:left={!first && !last ? `${positions[index] * 100}%` : undefined}
        ><span class="block truncate">{labels[index]}</span></span
    >
{/snippet}

<div
    data-ui="chart-x-axis"
    aria-hidden="true"
    class={cn(className, canvas.horizontal ? 'col-start-1 row-start-1 min-h-0 pr-3' : 'col-start-2 row-start-2 h-6', 'relative whitespace-nowrap text-xs leading-none text-foreground-muted tabular-nums')}
    {...rest}
>
    {#if canvas.horizontal}
        {#each labels as label, index}
            <span class="invisible block h-0 max-w-32 truncate">{label}</span>
            <span
                class="absolute right-3 max-w-32 -translate-y-1/2 truncate"
                style:top={`${positions[index] * 100}%`}
                >{label}</span
            >
        {/each}
    {:else}
        {#each plan.ends as index}
            {@render tick(index, plan.fallbackClass)}
        {/each}
        {#each plan.classes as visibility, index}
            {#if visibility != null}
                {@render tick(index, visibility)}
            {/if}
        {/each}
    {/if}
</div>
