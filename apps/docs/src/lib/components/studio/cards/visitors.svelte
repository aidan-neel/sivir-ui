<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        day: string;
        desktop: number;
        mobile: number;
    };

    const rows: Row[] = [
        { day: 'Mon', desktop: 1840, mobile: 920 },
        { day: 'Tue', desktop: 2120, mobile: 1080 },
        { day: 'Wed', desktop: 1960, mobile: 1240 },
        { day: 'Thu', desktop: 2380, mobile: 1310 },
        { day: 'Fri', desktop: 2210, mobile: 1460 },
        { day: 'Sat', desktop: 1180, mobile: 1720 },
        { day: 'Sun', desktop: 1060, mobile: 1590 }
    ];
    const series: ChartSeries<Row>[] = [
        { key: 'desktop', label: 'Desktop' },
        { key: 'mobile', label: 'Mobile' }
    ];
</script>

<Card.Root>
    <Card.Content>
        <Chart.Root label="Visitors this week" data={rows} x="day" {series} type="bar" stack>
            <Chart.Header>
                <Chart.Title>Visitors this week</Chart.Title>
                <Chart.Value series="desktop" summary="sum" />
            </Chart.Header>
            <Chart.Legend />
            <Chart.Canvas>
                <Chart.Grid />
                <Chart.XAxis />
                <Chart.Bar />
                <Chart.Crosshair />
                <Chart.Tooltip />
                <Chart.Table />
            </Chart.Canvas>
        </Chart.Root>
    </Card.Content>
</Card.Root>
