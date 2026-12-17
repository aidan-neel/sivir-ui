<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext } from './context.svelte';
    import { formatNumber } from './engine/format';
    import type { ChartValueProps } from './types';

    let { series, summary, children, class: className, ...rest }: ChartValueProps = $props();

    const chart = getChartContext();
    const readout = $derived(chart.getSummaryReadout(series, summary));
    const displayed = $derived.by(() => {
        if (series != null) {
            return (
                readout.items.find((item) => {
                    return item.key === series;
                }) ?? null
            );
        }

        if (chart.isPie && chart.effectiveIndex == null) {
            return null;
        }

        return readout.items[0] ?? null;
    });
    const value = $derived(displayed?.formatted ?? readout.total?.formatted ?? '—');
    const subtitle = $derived.by(() => {
        if (chart.isPie) {
            if (displayed) {
                if (displayed.share != null) {
                    const share = formatNumber(displayed.share, { style: 'percent' }, chart.locale);

                    return `${displayed.label} · ${share}`;
                }

                return displayed.label;
            }

            return 'Total';
        }

        if (!displayed) {
            return null;
        }

        return displayed.label;
    });
</script>

<div data-ui="chart-value" class={cn(className, 'tabular-nums')} {...rest}>
    {#if children}
        {@render children(readout)}
    {:else}
        <div
            class="text-2xl leading-none font-semibold tracking-tight text-foreground tabular-nums"
        >
            {value}
        </div>
        {#if subtitle}
            <div class="mt-1 text-xs text-foreground-muted">{subtitle}</div>
        {/if}
    {/if}
</div>
