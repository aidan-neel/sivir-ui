<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import ChartLegendItem from './chart-legend-item.svelte';
    import { getChartContext } from './context.svelte';
    import { setLegendContext } from './legend-context.svelte';
    import type { ChartLegendProps } from './types';

    let { interactive = true, children, class: className, ...rest }: ChartLegendProps = $props();

    const chart = getChartContext();

    setLegendContext({
        get interactive() {
            return interactive;
        }
    });
</script>

<div
    data-ui="chart-legend"
    role="list"
    class={cn(className, 'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs')}
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        {#each chart.legendEntries as entry (entry.key)}
            <ChartLegendItem name={entry.key} />
        {/each}
    {/if}
</div>
