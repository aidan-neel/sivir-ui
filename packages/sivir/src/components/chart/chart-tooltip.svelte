<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import ChartTooltipItem from './chart-tooltip-item.svelte';
    import ChartTooltipLabel from './chart-tooltip-label.svelte';
    import { getCanvasContext, setTooltipContext } from './context.svelte';
    import type { ChartTooltipProps } from './types';

    let { limit = 8, children, class: className, ...rest }: ChartTooltipProps = $props();

    const canvas = getCanvasContext();
    canvas.registerInteraction();
    const { chart } = canvas;
    const liveReadout = $derived(
        canvas.isPie ? chart.readoutFor(chart.effectiveIndex, canvas.pieSeriesKey) : chart.readout
    );
    let frozenReadout = $state<typeof liveReadout | null>(null);

    $effect(() => {
        if (liveReadout.index != null) {
            frozenReadout = liveReadout;
        }
    });

    const readout = $derived(
        liveReadout.index != null ? liveReadout : (frozenReadout ?? liveReadout)
    );
    const rows = $derived.by(() => {
        const items = readout.items;
        const count = Math.max(1, Math.floor(limit));
        const active = items.findIndex((item) => {
            return item.active;
        });
        const visible = items.slice(0, count);

        if (active >= count) {
            visible[count - 1] = items[active];
        }

        return visible;
    });

    setTooltipContext({
        get readout() {
            return readout;
        },
        getItem(name) {
            return readout.items.find((item) => {
                return item.key === name;
            });
        }
    });
</script>

<div
    bind:this={canvas.tooltipEl}
    data-ui="chart-tooltip"
    popover="manual"
    aria-hidden="true"
    class={cn(className, 'pointer-events-none absolute inset-auto left-0 top-0 z-40 m-0 w-max max-w-[calc(100vw-var(--spacing)*4)] rounded-lg border border-border bg-panel px-3 py-2 text-xs text-foreground opacity-0 shadow-[var(--elevation-float)] transition-opacity duration-100 will-change-transform data-[visible=true]:opacity-100 data-[visible=true]:duration-80 motion-reduce:transition-none')}
    {...rest}
>
    {#if children}
        {@render children(readout)}
    {:else}
        <ChartTooltipLabel />
        <div class="grid gap-1">
            {#each rows as item (item.key)}
                <ChartTooltipItem name={item.key} />
            {/each}
            {#if readout.items.length > rows.length}
                <div class="text-foreground-muted">+{readout.items.length - rows.length} more</div>
            {/if}
            {#if canvas.hasStacks && readout.total}
                <div
                    class="mt-1 flex justify-between gap-4 border-t border-border pt-1.5 font-medium tabular-nums"
                >
                    <span>Total</span>
                    <span>{readout.total.formatted}</span>
                </div>
            {/if}
        </div>
    {/if}
</div>
