export type ChartSettings = {
    type: 'area' | 'line' | 'bar';
    curve: 'linear' | 'smooth' | 'step';
    stacked: boolean;
    referenceLine: boolean;
};

export const chartDefaults: ChartSettings = {
    type: 'area',
    curve: 'smooth',
    stacked: false,
    referenceLine: false
};

function rootProps(settings: ChartSettings) {
    const props = [
        'label="Revenue and costs"',
        'data={rows}',
        'x="month"',
        '{series}',
        `type="${settings.type}"`,
        `curve="${settings.curve}"`,
        'format={currency}'
    ];

    if (settings.stacked) {
        props.push('stack');
    }

    return props.join(' ');
}

function marks(settings: ChartSettings) {
    if (settings.type === 'bar') {
        return '        <Chart.Bar />';
    }

    if (settings.type === 'line') {
        return '        <Chart.Line />';
    }

    return '        <Chart.Area />\n        <Chart.Line />';
}

export function chartCode(settings: ChartSettings) {
    const reference = settings.referenceLine
        ? '\n        <Chart.ReferenceLine y={80_000} label="Goal" />'
        : '';
    const marker = settings.type === 'bar' ? '' : '\n        <Chart.Marker />';

    return `<script lang="ts">
    import * as Chart from '@sivir-ui/svelte/components/chart';

    const rows = [
        { month: 'Jan', revenue: 62_000, costs: 41_000 },
        { month: 'Feb', revenue: 68_000, costs: 43_200 },
        { month: 'Mar', revenue: 74_200, costs: 46_100 },
        { month: 'Apr', revenue: 78_900, costs: 47_900 }
    ];
    const series = [
        { key: 'revenue', label: 'Revenue' },
        { key: 'costs', label: 'Costs' }
    ] as const;
    const currency = { style: 'currency', currency: 'USD', notation: 'compact' } as const;
</script>

<Chart.Root ${rootProps(settings)}>
    <Chart.Header>
        <Chart.Title />
        <Chart.Value series="revenue" />
    </Chart.Header>
    <Chart.Legend />
    <Chart.Canvas>
        <Chart.Grid />
        <Chart.YAxis />
        <Chart.XAxis />${reference}
${marks(settings)}${marker}
        <Chart.Crosshair />
        <Chart.Tooltip />
        <Chart.Table />
    </Chart.Canvas>
</Chart.Root>
`;
}

export function changedChartProps(settings: ChartSettings) {
    const keys = Object.keys(chartDefaults) as (keyof ChartSettings)[];

    return keys.filter((key) => {
        return settings[key] !== chartDefaults[key];
    }).length;
}
