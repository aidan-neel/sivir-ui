<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext } from './context.svelte';
    import { formatNumber } from './engine/format';
    import type { ChartTableProps } from './types';

    let { class: className, ...rest }: ChartTableProps = $props();

    const chart = getChartContext();
    const rows = $derived(
        chart.xLabels.flatMap((label, index) => {
            if (chart.isPie && chart.hiddenKeys.includes(chart.pieSliceKey(index))) {
                return [];
            }

            return [{ label, index }];
        })
    );
</script>

<table
    data-ui="chart-table"
    class={cn(className, 'sr-only col-span-full row-start-3 w-full text-left text-sm tabular-nums')}
    {...rest}
>
    <caption class="sr-only">
        {chart.label}
    </caption>
    <thead>
        <tr class="border-b border-border text-foreground-muted">
            <th class="py-2 font-medium" scope="col">Category</th>
            {#each chart.visibleSeries as entry (entry.key)}
                <th class="py-2 text-right font-medium" scope="col">{entry.label}</th>
            {/each}
        </tr>
    </thead>
    <tbody>
        {#each rows as { label, index }}
            <tr class="border-b border-border last:border-0">
                <th class="py-2 font-normal" scope="row">{label}</th>
                {#each chart.visibleSeries as entry (entry.key)}
                    <td class="py-2 text-right">
                        {formatNumber(entry.values[index], entry.format, chart.locale)}
                    </td>
                {/each}
            </tr>
        {/each}
    </tbody>
</table>
