<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        date: Date;
        requests: number;
        errorRate: number;
    };

    const rows: Row[] = [
        { date: new Date(Date.UTC(2026, 10, 1)), requests: 18_240, errorRate: 1.8 },
        { date: new Date(Date.UTC(2026, 10, 2)), requests: 19_110, errorRate: 1.6 },
        { date: new Date(Date.UTC(2026, 10, 3)), requests: 18_760, errorRate: 2.1 },
        { date: new Date(Date.UTC(2026, 10, 4)), requests: 20_480, errorRate: 1.9 },
        { date: new Date(Date.UTC(2026, 10, 5)), requests: 21_320, errorRate: 1.7 },
        { date: new Date(Date.UTC(2026, 10, 6)), requests: 20_910, errorRate: 2.4 },
        { date: new Date(Date.UTC(2026, 10, 7)), requests: 22_460, errorRate: 2.2 },
        { date: new Date(Date.UTC(2026, 10, 8)), requests: 23_180, errorRate: 1.8 },
        { date: new Date(Date.UTC(2026, 10, 9)), requests: 22_840, errorRate: 2.0 },
        { date: new Date(Date.UTC(2026, 10, 10)), requests: 24_010, errorRate: 1.9 },
        { date: new Date(Date.UTC(2026, 10, 11)), requests: 23_670, errorRate: 2.6 },
        { date: new Date(Date.UTC(2026, 10, 12)), requests: 24_920, errorRate: 2.3 },
        { date: new Date(Date.UTC(2026, 10, 13)), requests: 25_480, errorRate: 1.7 },
        { date: new Date(Date.UTC(2026, 10, 14)), requests: 26_310, errorRate: 1.5 }
    ];
    const requestSeries: ChartSeries<Row>[] = [
        { key: 'requests', label: 'Requests', type: 'area', curve: 'smooth' }
    ];
    const errorSeries: ChartSeries<Row>[] = [
        { key: 'errorRate', label: 'Error rate', type: 'line', curve: 'smooth' }
    ];
    const requestFormat: ChartFormat = {
        notation: 'compact',
        maximumFractionDigits: 1
    };
    const rateFormat: ChartFormat = (value) => {
        return `${value.toFixed(1)}%`;
    };
    const dayFormat: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };

    let activeIndex = $state<number | null>(null);
</script>

<div class="grid gap-6 md:grid-cols-2">
    <Chart.Root
        label="Daily requests"
        data={rows}
        x="date"
        series={requestSeries}
        format={requestFormat}
        formatX={dayFormat}
        bind:activeIndex
    >
        <Chart.Header>
            <Chart.Title>Requests</Chart.Title>
            <Chart.Value series="requests" />
        </Chart.Header>
        <Chart.Canvas>
            <Chart.Grid />
            <Chart.YAxis />
            <Chart.XAxis />
            <Chart.Area />
            <Chart.Line />
            <Chart.Crosshair />
            <Chart.Marker />
            <Chart.Tooltip />
            <Chart.Table />
        </Chart.Canvas>
    </Chart.Root>

    <Chart.Root
        label="Daily error rate"
        data={rows}
        x="date"
        series={errorSeries}
        format={rateFormat}
        formatX={dayFormat}
        bind:activeIndex
    >
        <Chart.Header>
            <Chart.Title>Error rate</Chart.Title>
            <Chart.Value series="errorRate" />
        </Chart.Header>
        <Chart.Canvas>
            <Chart.Grid />
            <Chart.YAxis />
            <Chart.XAxis />
            <Chart.Line />
            <Chart.Crosshair />
            <Chart.Marker />
            <Chart.Tooltip />
            <Chart.Table />
        </Chart.Canvas>
    </Chart.Root>
</div>
