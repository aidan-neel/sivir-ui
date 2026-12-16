<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Scenario = 'line' | 'selectable' | 'donut' | 'synced' | 'reduced';
    type LineRow = {
        month: string;
        revenue: number;
        costs: number;
    };
    type SelectRow = {
        month: string;
        value: number;
    };
    type DonutRow = {
        channel: string;
        sessions: number;
    };
    type SyncRow = {
        day: string;
        requests: number;
        errorRate: number;
    };

    let {
        scenario = 'line'
    }: {
        scenario?: Scenario;
    } = $props();

    const lineRows: LineRow[] = [
        { month: 'Jan', revenue: 62_000, costs: 41_000 },
        { month: 'Feb', revenue: 68_000, costs: 43_200 },
        { month: 'Mar', revenue: 71_500, costs: 44_800 },
        { month: 'Apr', revenue: 74_200, costs: 46_100 },
        { month: 'May', revenue: 78_900, costs: 47_900 },
        { month: 'Jun', revenue: 82_400, costs: 50_200 }
    ];
    const lineSeries: ChartSeries<LineRow>[] = [
        { key: 'revenue', label: 'Revenue', type: 'area', curve: 'smooth' },
        { key: 'costs', label: 'Costs', type: 'line', curve: 'smooth' }
    ];
    const lineFormat: ChartFormat = {
        style: 'currency',
        currency: 'USD',
        notation: 'compact'
    };

    const selectRows: SelectRow[] = [
        { month: 'Jan', value: 18 },
        { month: 'Feb', value: 24 },
        { month: 'Mar', value: 21 },
        { month: 'Apr', value: 30 },
        { month: 'May', value: 27 }
    ];
    const selectSeries: ChartSeries<SelectRow>[] = [
        { key: 'value', label: 'Orders', type: 'line', curve: 'linear' }
    ];

    const donutRows: DonutRow[] = [
        { channel: 'Direct', sessions: 8_400 },
        { channel: 'Organic', sessions: 7_600 },
        { channel: 'Referral', sessions: 6_200 },
        { channel: 'Social', sessions: 5_800 }
    ];
    const donutSeries: ChartSeries<DonutRow>[] = [
        { key: 'sessions', label: 'Sessions', type: 'pie' }
    ];

    const syncRows: SyncRow[] = [
        { day: 'Nov 1', requests: 18_240, errorRate: 1.8 },
        { day: 'Nov 2', requests: 19_110, errorRate: 1.6 },
        { day: 'Nov 3', requests: 18_760, errorRate: 2.1 },
        { day: 'Nov 4', requests: 20_480, errorRate: 1.9 },
        { day: 'Nov 5', requests: 21_320, errorRate: 1.7 },
        { day: 'Nov 6', requests: 20_910, errorRate: 2.4 },
        { day: 'Nov 7', requests: 22_460, errorRate: 2.2 },
        { day: 'Nov 8', requests: 23_180, errorRate: 1.8 }
    ];
    const requestSeries: ChartSeries<SyncRow>[] = [
        { key: 'requests', label: 'Requests', type: 'area', curve: 'smooth' }
    ];
    const errorSeries: ChartSeries<SyncRow>[] = [
        { key: 'errorRate', label: 'Error rate', type: 'line', curve: 'smooth' }
    ];
    const requestFormat: ChartFormat = { notation: 'compact', maximumFractionDigits: 1 };
    const rateFormat: ChartFormat = (value) => {
        return `${value.toFixed(1)}%`;
    };

    let selectedIndex = $state<number | null>(null);
    let activeIndex = $state<number | null>(null);
    let sharedIndex = $state<number | null>(null);
    let reducedVersion = $state(0);

    const selectedMonth = $derived(selectedIndex == null ? null : selectRows[selectedIndex].month);
    const activeMonth = $derived(activeIndex == null ? null : selectRows[activeIndex].month);
    const reducedRows = $derived.by<LineRow[]>(() => {
        if (reducedVersion === 0) {
            return lineRows;
        }

        return lineRows.map((row) => {
            return {
                ...row,
                revenue: row.revenue * 1.15,
                costs: row.costs * 1.05
            };
        });
    });

    function updateReduced() {
        reducedVersion = reducedVersion === 0 ? 1 : 0;
    }
</script>

{#if scenario === 'line'}
    <Chart.Root
        label="Monthly revenue and costs"
        data={lineRows}
        x="month"
        series={lineSeries}
        format={lineFormat}
        data-testid="line-chart"
    >
        <Chart.Header>
            <Chart.Title>Revenue and costs</Chart.Title>
            <Chart.Value series="revenue" data-testid="line-readout" />
        </Chart.Header>
        <Chart.Legend />
        <Chart.Canvas data-testid="line-canvas">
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
{:else if scenario === 'selectable'}
    <Chart.Root
        label="Monthly orders"
        data={selectRows}
        x="month"
        series={selectSeries}
        selectable
        bind:selectedIndex
        bind:activeIndex
        data-testid="select-chart"
    >
        <Chart.Header>
            <Chart.Title>Orders</Chart.Title>
            <Chart.Value series="value" data-testid="select-readout" />
        </Chart.Header>
        <Chart.Canvas data-testid="select-canvas">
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
    <div
        data-testid="selection-status"
        data-selected={selectedMonth ?? ''}
        data-active={activeMonth ?? ''}
    >
        {selectedMonth == null ? 'No month pinned' : `Pinned ${selectedMonth}`}
    </div>
{:else if scenario === 'donut'}
    <Chart.Root
        label="Sessions by channel"
        data={donutRows}
        x="channel"
        series={donutSeries}
        interactive
        data-testid="donut-chart"
    >
        <Chart.Legend />
        <Chart.Canvas data-testid="donut-canvas">
            <Chart.Pie inner={0.72}>
                <Chart.Value data-testid="donut-readout" />
            </Chart.Pie>
            <Chart.Table />
        </Chart.Canvas>
    </Chart.Root>
{:else if scenario === 'synced'}
    <Chart.Root
        label="Daily requests"
        data={syncRows}
        x="day"
        series={requestSeries}
        format={requestFormat}
        bind:activeIndex={sharedIndex}
        data-testid="sync-chart-a"
    >
        <Chart.Header>
            <Chart.Title>Requests</Chart.Title>
            <Chart.Value series="requests" data-testid="sync-readout-a" />
        </Chart.Header>
        <Chart.Canvas data-testid="sync-canvas-a">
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
        data={syncRows}
        x="day"
        series={errorSeries}
        format={rateFormat}
        bind:activeIndex={sharedIndex}
        data-testid="sync-chart-b"
    >
        <Chart.Header>
            <Chart.Title>Error rate</Chart.Title>
            <Chart.Value series="errorRate" data-testid="sync-readout-b" />
        </Chart.Header>
        <Chart.Canvas data-testid="sync-canvas-b">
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
{:else}
    <Chart.Root
        label="Reduced motion revenue and costs"
        data={reducedRows}
        x="month"
        series={lineSeries}
        format={lineFormat}
        data-testid="reduced-chart"
    >
        <Chart.Header>
            <Chart.Title>Revenue and costs</Chart.Title>
            <Chart.Value series="revenue" />
        </Chart.Header>
        <Chart.Canvas data-testid="reduced-canvas">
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
    <button type="button" data-testid="reduced-update" onclick={updateReduced}>Change data</button>
{/if}
