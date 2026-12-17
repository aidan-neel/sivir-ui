<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import ChartKey from './chart-key.svelte';
    import { getChartContext } from './context.svelte';
    import { getLegendContext } from './legend-context.svelte';
    import type { ChartLegendItemProps } from './types';

    let { name, children, class: className, ...rest }: ChartLegendItemProps = $props();

    const chart = getChartContext();
    const legend = getLegendContext();
    const entry = $derived(
        chart.legendEntries.find((item) => {
            return item.key === name;
        })
    );
    const hidden = $derived(entry?.hidden ?? false);
    const dimmed = $derived(entry?.dimmed ?? false);
    const label = $derived(entry?.label ?? name);

    function enter() {
        chart.hoveredLegendKey = name;
    }

    function leave() {
        if (chart.hoveredLegendKey === name) {
            chart.hoveredLegendKey = null;
        }
    }

    function toggle() {
        chart.toggleKey(name);
    }
</script>

{#snippet content()}
    {#if children}
        {@render children()}
    {:else}
        <ChartKey {name} />
        <span>{label}</span>
    {/if}
{/snippet}

{#if legend.interactive}
    <button
        type="button"
        data-ui="chart-legend-item"
        data-series={name}
        data-hidden={hidden ? 'true' : undefined}
        aria-pressed={!hidden}
        onclick={toggle}
        onpointerenter={enter}
        onpointerleave={leave}
        onfocus={enter}
        onblur={leave}
        class={cn(
            className,
            hidden && 'line-through opacity-40',
            dimmed && !hidden && 'opacity-40',
            'inline-flex items-center gap-1.5 rounded-sm text-xs text-foreground-muted transition-opacity duration-(--motion-duration-hover) hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none'
        )}
        {...rest}
    >
        {@render content()}
    </button>
{:else}
    <span
        data-ui="chart-legend-item"
        data-series={name}
        data-hidden={hidden ? 'true' : undefined}
        onpointerenter={enter}
        onpointerleave={leave}
        class={cn(
            className,
            hidden && 'line-through opacity-40',
            dimmed && !hidden && 'opacity-40',
            'inline-flex items-center gap-1.5 rounded-sm text-xs text-foreground-muted transition-opacity duration-(--motion-duration-hover)'
        )}
        {...rest}
    >
        {@render content()}
    </span>
{/if}
