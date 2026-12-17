<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext, getTooltipContext } from './context.svelte';
    import { formatNumber } from './engine/format';
    import type { ChartTooltipItemProps } from './types';

    let { name, children, class: className, ...rest }: ChartTooltipItemProps = $props();

    const tooltip = getTooltipContext();
    const chart = getChartContext();
    const item = $derived(tooltip.getItem(name));
</script>

{#if item}
    <div
        data-ui="chart-tooltip-item"
        data-active={item.active}
        class={cn(className, 'flex items-center gap-2')}
        {...rest}
    >
        {#if children}
            {@render children(item)}
        {:else}
            <span
                class="size-2 shrink-0 rounded-full forced-color-adjust-none [print-color-adjust:exact]"
                style:background-color={item.color}
            ></span>
            <span class={item.active ? 'font-medium text-foreground' : 'text-foreground-muted'}
                >{item.label}</span
            >
            <span class="ml-auto pl-3 text-right font-medium tabular-nums">
                {item.formatted}
                {#if chart.isPie && item.share != null}
                    <span class="text-foreground-muted"
                        >{formatNumber(item.share, { style: 'percent' }, chart.locale)}</span
                    >
                {/if}
            </span>
        {/if}
    </div>
{/if}
