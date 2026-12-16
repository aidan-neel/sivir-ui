<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        month: string;
        subscriptions: number;
        services: number;
        refunded: number;
        target: number;
    };

    const rows: Row[] = [
        { month: 'Jan', subscriptions: 42_000, services: 18_500, refunded: 3_200, target: 72_000 },
        { month: 'Feb', subscriptions: 44_500, services: 19_200, refunded: 2_900, target: 74_000 },
        { month: 'Mar', subscriptions: 43_800, services: 20_100, refunded: 4_100, target: 76_000 },
        { month: 'Apr', subscriptions: 47_200, services: 21_400, refunded: 3_600, target: 78_000 },
        { month: 'May', subscriptions: 48_600, services: 22_800, refunded: 4_500, target: 80_000 },
        { month: 'Jun', subscriptions: 50_100, services: 23_500, refunded: 3_900, target: 82_000 },
        { month: 'Jul', subscriptions: 49_300, services: 24_200, refunded: 5_200, target: 84_000 },
        { month: 'Aug', subscriptions: 52_100, services: 25_100, refunded: 4_700, target: 86_000 }
    ];
    const series: ChartSeries<Row>[] = [
        { key: 'subscriptions', label: 'Subscriptions', type: 'bar', stack: true },
        { key: 'services', label: 'Services', type: 'bar', stack: true },
        {
            key: 'refunds',
            label: 'Refunds',
            type: 'bar',
            stack: true,
            color: 'error',
            value: (row) => -row.refunded
        },
        {
            key: 'target',
            label: 'Target',
            type: 'line',
            dashed: true,
            color: 'muted',
            value: (row) => row.target
        }
    ];
    const currency: ChartFormat = {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
        maximumFractionDigits: 1
    };

    let selectedIndex = $state<number | null>(null);
    const pinned = $derived(selectedIndex == null ? null : rows[selectedIndex]);
</script>

<div class="flex flex-col gap-2">
    <Chart.Root
        label="Monthly net revenue against target"
        data={rows}
        x="month"
        {series}
        format={currency}
        selectable
        bind:selectedIndex
    >
        <Chart.Header>
            <Chart.Title>Net revenue and target</Chart.Title>
            <Chart.Value series="subscriptions" />
        </Chart.Header>
        <Chart.Legend />
        <Chart.Canvas>
            <Chart.Grid />
            <Chart.YAxis />
            <Chart.XAxis />
            <Chart.Bar />
            <Chart.Line />
            <Chart.Crosshair />
            <Chart.Marker />
            <Chart.Tooltip>
                {#snippet children({ label, items, total })}
                    <Chart.TooltipLabel>{label}</Chart.TooltipLabel>
                    <div class="grid gap-1">
                        {#each items as item (item.key)}
                            <Chart.TooltipItem name={item.key} />
                        {/each}
                        {#if total}
                            <div
                                class="mt-1 flex justify-between gap-4 border-t border-border pt-1.5 font-medium tabular-nums"
                            >
                                <span>Net</span>
                                <span>{total.formatted}</span>
                            </div>
                        {/if}
                    </div>
                {/snippet}
            </Chart.Tooltip>
            <Chart.Table />
        </Chart.Canvas>
    </Chart.Root>

    <div
        class="flex min-h-7 items-center justify-between gap-3 text-xs text-foreground-muted"
        aria-live="polite"
    >
        {#if pinned}
            <span>Pinned to {pinned.month}. Hover to preview another month, Esc to clear.</span>
            <Button
                size="sm"
                variant="outline"
                onclick={() => {
                    selectedIndex = null;
                }}
            >
                Clear
            </Button>
        {:else}
            <span>Click a month to pin its readout.</span>
        {/if}
    </div>
</div>
