<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        channel: string;
        sessions: number;
    };

    const rows: Row[] = [
        { channel: 'Search', sessions: 18_420 },
        { channel: 'Direct', sessions: 11_260 },
        { channel: 'Referral', sessions: 6_840 },
        { channel: 'Email', sessions: 3_480 }
    ];
    const series: ChartSeries<Row>[] = [{ key: 'sessions', label: 'Sessions', type: 'pie' }];
</script>

<Card.Root>
    <Card.Content>
        <Chart.Root label="Sessions by channel" data={rows} x="channel" {series} interactive>
            <Chart.Header>
                <Chart.Title>Sessions by channel</Chart.Title>
            </Chart.Header>
            <Chart.Legend />
            <Chart.Canvas>
                <Chart.Pie inner={0.72}>
                    <Chart.Value />
                </Chart.Pie>
                <Chart.Table />
            </Chart.Canvas>
        </Chart.Root>
    </Card.Content>
</Card.Root>
