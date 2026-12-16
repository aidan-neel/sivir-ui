<script lang="ts">
    import type { ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    const metrics = [
        {
            label: 'Checkout p95',
            detail: '208 ms',
            data: [182, 176, 190, 168, 174, 205, 198, 188, 214, 202, 196, 208]
        },
        {
            label: 'Build time',
            detail: '58 s',
            data: [74, 71, 69, 73, 68, 64, 67, 63, 61, 65, 60, 58]
        },
        {
            label: 'Active sessions',
            detail: '5,290',
            data: [4120, 4280, 4190, 4460, 4580, 4490, 4710, 4860, 4790, 5020, 5140, 5290]
        }
    ];
    const gapRows: { lag: number | null }[] = [
        { lag: 14 },
        { lag: 18 },
        { lag: null },
        { lag: null },
        { lag: 22 },
        { lag: 19 },
        { lag: null },
        { lag: 27 },
        { lag: null },
        { lag: null },
        { lag: 16 },
        { lag: null }
    ];
    const gapSeries: ChartSeries<{ lag: number | null }>[] = [
        { key: 'lag', label: 'Ingest lag', value: (row) => row.lag }
    ];
</script>

<div class="flex flex-col">
    <dl class="m-0 flex flex-col divide-y divide-border">
        {#each metrics as metric (metric.label)}
            <div class="flex items-center justify-between gap-4 py-2.5">
                <div class="min-w-0">
                    <dt class="text-sm text-foreground">{metric.label}</dt>
                    <dd class="m-0 text-xs text-foreground-muted tabular-nums">
                        {metric.detail}
                    </dd>
                </div>
                <Chart.Root label={metric.label} data={metric.data} class="w-auto gap-0">
                    <Chart.Canvas domain="fit" class="h-8 w-28">
                        <Chart.Line />
                    </Chart.Canvas>
                </Chart.Root>
            </div>
        {/each}
        <div class="flex items-center justify-between gap-4 py-2.5">
            <div class="min-w-0">
                <dt class="text-sm text-foreground">Ingest lag</dt>
                <dd class="m-0 text-xs text-foreground-muted">Gaps skip missing samples</dd>
            </div>
            <Chart.Root
                label="Ingest lag samples with gaps"
                data={gapRows}
                series={gapSeries}
                class="w-auto gap-0"
            >
                <Chart.Canvas domain="fit" class="h-8 w-28">
                    <Chart.Line />
                </Chart.Canvas>
            </Chart.Root>
        </div>
    </dl>
</div>
