<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext } from './context.svelte';
    import type { ChartEmptyProps } from './types';

    let { children, class: className, ...rest }: ChartEmptyProps = $props();

    const chart = getChartContext();
</script>

{#if chart.count === 0}
    <div
        data-ui="chart-empty"
        class={cn(className, 'col-start-2 row-start-1 grid place-items-center text-sm text-foreground-muted')}
        {...rest}
    >
        {#if children}
            {@render children()}
        {:else}
            No data
        {/if}
    </div>
{/if}
