<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';
    import { type CashflowDay, cashflowFor } from './cashflow-history.js';
    import { getLedger } from './ledger-state.svelte.js';

    const series: ChartSeries<CashflowDay>[] = [
        { key: 'received', label: 'Received' },
        { key: 'spent', label: 'Spent' }
    ];
    const currency: ChartFormat = {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
        maximumFractionDigits: 1
    };
    const dayFormat: Intl.DateTimeFormatOptions = {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
    };

    const ledger = getLedger();
    const rows = $derived(cashflowFor(ledger.dashboardRange));
</script>

<Card.Root>
    <Card.Content>
        <Chart.Root
            label="Cash flow"
            data={rows}
            x="date"
            {series}
            type="area"
            format={currency}
            formatX={dayFormat}
        >
            <Chart.Header>
                <Chart.Title>Cash flow</Chart.Title>
                <Chart.Value series="received" />
            </Chart.Header>
            <Chart.Legend />
            <Chart.Canvas domain="zero">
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
    </Card.Content>
</Card.Root>
