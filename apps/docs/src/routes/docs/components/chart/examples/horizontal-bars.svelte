<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        endpoint: string;
        latency: number;
    };

    const rows: Row[] = [
        { endpoint: 'GET /v1/projects', latency: 142 },
        { endpoint: 'POST /v1/deploys', latency: 218 },
        { endpoint: 'GET /v1/logs', latency: 96 },
        { endpoint: 'GET /v1/analytics', latency: 264 },
        { endpoint: 'POST /v1/tokens', latency: 118 },
        { endpoint: 'GET /v1/usage', latency: 172 }
    ];
    const series: ChartSeries<Row>[] = [{ key: 'latency', label: 'p95 latency', type: 'bar' }];
    const format: ChartFormat = (value) => {
        return `${Math.round(value)} ms`;
    };
</script>

<Chart.Root label="API p95 latency by endpoint" data={rows} x="endpoint" {series} {format}>
    <Chart.Header>
        <Chart.Title>p95 latency by endpoint</Chart.Title>
        <Chart.Value series="latency" summary="mean" />
    </Chart.Header>
    <Chart.Legend />
    <Chart.Canvas orientation="horizontal">
        <Chart.Grid />
        <Chart.YAxis />
        <Chart.XAxis />
        <Chart.Bar />
        <Chart.Crosshair />
        <Chart.Tooltip />
        <Chart.Table />
    </Chart.Canvas>
</Chart.Root>
