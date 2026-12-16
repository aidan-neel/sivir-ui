<script lang="ts" generics="Datum">
    import { cn } from '@sivir-ui/svelte/utils';
    import ChartCanvas from './chart-canvas.svelte';
    import ChartLegend from './chart-legend.svelte';
    import { ChartState } from './chart-state.svelte';
    import { setChartContext } from './context.svelte';
    import type { ChartRootProps } from './types';

    let {
        label,
        data,
        x,
        series,
        type,
        curve,
        stack,
        format,
        formatX,
        locale,
        activeIndex = $bindable(null),
        activeSeries = $bindable(null),
        selectedIndex = $bindable(null),
        hiddenKeys = $bindable([]),
        selectable,
        interactive,
        onActiveIndexChange,
        onSelectedIndexChange,
        children,
        class: className,
        ...rest
    }: ChartRootProps<Datum> = $props();

    const chart = setChartContext(
        new ChartState<Datum>(() => {
            return {
                label,
                data,
                x,
                series,
                type,
                curve,
                stack,
                format,
                formatX,
                locale,
                interactive,
                selectable,
                activeIndex,
                activeSeries,
                selectedIndex,
                hiddenKeys,
                onActiveIndexChange,
                onSelectedIndexChange,
                setActiveIndex(index) {
                    activeIndex = index;
                },
                setActiveSeries(key) {
                    activeSeries = key;
                },
                setSelectedIndex(index) {
                    selectedIndex = index;
                },
                setHiddenKeys(keys) {
                    hiddenKeys = keys;
                }
            };
        })
    );
</script>

<div
    data-ui="chart"
    role="figure"
    aria-label={label}
    class={cn(className, 'flex w-full flex-col gap-3')}
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        {#if chart.legendEntries.length > 1}
            <ChartLegend />
        {/if}
        <ChartCanvas />
    {/if}
</div>
