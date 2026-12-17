<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext } from './context.svelte';
    import type { ChartTitleProps } from './types';

    let { children, class: className, ...rest }: ChartTitleProps = $props();

    const chart = getChartContext();
</script>

<div
    data-ui="chart-title"
    class={cn(className, 'text-sm font-medium tracking-tight text-foreground')}
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        {chart.label}
    {/if}
</div>
