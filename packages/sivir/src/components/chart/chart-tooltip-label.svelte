<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getTooltipContext } from './context.svelte';
    import type { ChartTooltipLabelProps } from './types';

    let { children, class: className, ...rest }: ChartTooltipLabelProps = $props();

    const tooltip = getTooltipContext();
</script>

<div
    data-ui="chart-tooltip-label"
    class={cn(className, 'mb-1.5 font-medium text-foreground')}
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        {tooltip.readout.label ?? ''}
    {/if}
</div>
