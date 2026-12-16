<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';
    import type { ChartSettings } from '../playground/playground';

    type Row = {
        date: Date;
        revenue: number;
        costs: number;
    };

    let {
        settings
    }: {
        settings: ChartSettings;
    } = $props();

    const rows: Row[] = [
        { date: new Date(Date.UTC(2026, 0, 1)), revenue: 62_000, costs: 41_000 },
        { date: new Date(Date.UTC(2026, 1, 1)), revenue: 68_000, costs: 43_200 },
        { date: new Date(Date.UTC(2026, 2, 1)), revenue: 71_500, costs: 44_800 },
        { date: new Date(Date.UTC(2026, 3, 1)), revenue: 74_200, costs: 46_100 },
        { date: new Date(Date.UTC(2026, 4, 1)), revenue: 78_900, costs: 47_900 },
        { date: new Date(Date.UTC(2026, 5, 1)), revenue: 82_400, costs: 50_200 },
        { date: new Date(Date.UTC(2026, 6, 1)), revenue: 80_100, costs: 49_600 },
        { date: new Date(Date.UTC(2026, 7, 1)), revenue: 83_600, costs: 51_400 },
        { date: new Date(Date.UTC(2026, 8, 1)), revenue: 87_900, costs: 53_800 },
        { date: new Date(Date.UTC(2026, 9, 1)), revenue: 91_200, costs: 55_400 },
        { date: new Date(Date.UTC(2026, 10, 1)), revenue: 93_800, costs: 57_100 },
        { date: new Date(Date.UTC(2026, 11, 1)), revenue: 97_600, costs: 59_200 }
    ];
    const series: ChartSeries<Row>[] = [
        { key: 'revenue', label: 'Revenue' },
        { key: 'costs', label: 'Costs' }
    ];
    const currency: ChartFormat = {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
        maximumFractionDigits: 1
    };
    const monthFormat: Intl.DateTimeFormatOptions = { month: 'short' };
</script>

<Chart.Root
    label="Revenue and costs"
    data={rows}
    x="date"
    {series}
    type={settings.type}
    curve={settings.curve}
    stack={settings.stacked}
    format={currency}
    formatX={monthFormat}
>
    <Chart.Header>
        <Chart.Title>Revenue and costs</Chart.Title>
        <Chart.Value series="revenue" />
    </Chart.Header>
    <Chart.Legend />
    <Chart.Canvas>
        <Chart.Grid />
        <Chart.YAxis />
        <Chart.XAxis />
        {#if settings.referenceLine}
            <Chart.ReferenceLine y={80_000} label="Goal" />
        {/if}
        {#if settings.type === 'bar'}
            <Chart.Bar />
        {:else if settings.type === 'line'}
            <Chart.Line />
        {:else}
            <Chart.Area />
            <Chart.Line />
        {/if}
        <Chart.Crosshair />
        {#if settings.type !== 'bar'}
            <Chart.Marker />
        {/if}
        <Chart.Tooltip />
        <Chart.Table />
    </Chart.Canvas>
</Chart.Root>
